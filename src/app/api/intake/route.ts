import { NextRequest } from 'next/server';
import { ZodError } from 'zod';

import { checkRateLimiter } from '@/lib/rate-limit/check-rate-limiter';
import { taskInputValidator } from '@/schemas/task-input-zod-validator';
import { respond } from '@/lib/api/response';
import { appError, fail, ok } from '@/lib/api/result';
import { genai } from '@/lib/ai-client';
import { SYSTEM_PROMPT } from '@/constants/system-prompt';
import { intakeResponseSchema } from '@/lib/ai-response';
import { genaiOutputValidation } from '@/schemas/ai-output-zod-validator';
import { redisClient } from '@/lib/redis-client';

const DAILY_MICRO_CAP = 5_000_000;
const WORST_CASE_CAP = 5_000;

const IN_PRICE_PER_M = Number(process.env.INTAKE_IN_PRICE_PER_M);
const OUT_PRICE_PER_M = Number(process.env.INTAKE_OUT_PRICE_PER_M);

const key = `spend:${new Date().toISOString().slice(0, 10)}`;

export const POST = async (req: NextRequest) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);

    try {
        const { reset, success } = await checkRateLimiter('aiProtector');

        if (!success) {
            const sec = Math.max(1, Math.ceil((reset - Date.now()) / 1000));
            return respond(
                fail(
                    'RATE_LIMITED',
                    `Too many requests. Try again in ${sec} seconds.`,
                ),
            );
        }

        const controller = new AbortController();

        const body = await req.json();

        const { task } = taskInputValidator.parse(body);

        const reserve = await redisClient.incrby(key, WORST_CASE_CAP);

        if (reserve > DAILY_MICRO_CAP) {
            await redisClient.decrby(key, WORST_CASE_CAP);
            return respond(
                fail(
                    'RATE_LIMITED',
                    'AI intake is paused for today. Use the form below.',
                ),
            );
        }

        if (reserve === WORST_CASE_CAP)
            await redisClient.expire(key, 60 * 60 * 26);

        const { text, usageMetadata } = await genai.models.generateContent({
            model: process.env.GOOGLE_GEMINI_MODAL!,
            contents: task,
            config: {
                systemInstruction: SYSTEM_PROMPT,
                responseMimeType: 'application/json',
                responseSchema: intakeResponseSchema,
                abortSignal: controller.signal,
            },
        });

        if (!text) {
            return respond(
                fail(
                    'BAD_OUTPUT',
                    'The AI returned nothing. Use the form below.',
                ),
            );
        }

        if (usageMetadata) {
            const { promptTokenCount, candidatesTokenCount } = usageMetadata;
            const actualPrice = Math.ceil(
                IN_PRICE_PER_M * (promptTokenCount ?? 0) +
                    OUT_PRICE_PER_M * (candidatesTokenCount ?? 0),
            );
            await redisClient.incrby(key, actualPrice - WORST_CASE_CAP);
        }

        let json: unknown;

        try {
            json = JSON.parse(text);
        } catch {
            return respond(
                fail(
                    'BAD_OUTPUT',
                    'The AI reply was unreadable. Use the form below.',
                ),
            );
        }

        const parse = genaiOutputValidation.safeParse(json);

        if (!parse.success) {
            return respond(
                fail(
                    'BAD_OUTPUT',
                    'The AI reply was incomplete. Use the form below.',
                ),
            );
        }

        return respond(ok(parse.data.lines));
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        if (error instanceof appError) {
            return respond(fail(error.code, error.message, error.details));
        }
        if (error instanceof ZodError) {
            return respond(
                fail('VALIDATION_ERROR', 'Invalid input', error.flatten()),
            );
        }

        if (error?.status === 503) {
            await redisClient.decrby(key, WORST_CASE_CAP);
            return respond(
                fail(
                    'AI_BUSY',
                    'The AI is very busy right now. Please use the form below.',
                ),
            );
        }
        console.log(error);
        return respond(fail('INTERNAL_ERROR', 'Something went wrong'));
    } finally {
        clearTimeout(timer);
    }
};
