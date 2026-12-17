import { NextRequest } from 'next/server';

import { checkRateLimiter } from '@/lib/rate-limit/check-rate-limiter';
import { taskInputValidator } from '@/schemas/task-input-zod-validator';
import { respond } from '@/lib/api/response';
import { appError, fail, ok } from '@/lib/api/result';
import { genai } from '@/lib/ai-client';
import { SYSTEM_PROMPT } from '@/constants/system-prompt';
import { intakeResponseSchema } from '@/lib/ai-response';
import { ZodError } from 'zod';

export const POST = async (req: NextRequest) => {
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

        const body = await req.json();

        const { task } = taskInputValidator.parse(body);

        const { data } = await genai.models.generateContent({
            model: process.env.GOOGLE_GEMINI_MODAL!,
            contents: task,
            config: {
                systemInstruction: SYSTEM_PROMPT,
                responseMimeType: 'application/json',
                responseSchema: intakeResponseSchema,
            },
        });
        console.log(data);
        return respond(ok([]));
    } catch (error) {
        if (error instanceof appError) {
            return respond(fail(error.code, error.message, error.details));
        }
        if (error instanceof ZodError) {
            return respond(
                fail('VALIDATION_ERROR', 'Invalid input', error.flatten()),
            );
        }
        console.error('[unhandled]', error);
        return respond(fail('INTERNAL_ERROR', `${error}`));
    }
};
