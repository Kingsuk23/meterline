import { respond } from '@/lib/api/response';
import { appError, fail, ok } from '@/lib/api/result';
import { checkRateLimiter } from '@/lib/rate-limit/check-rate-limiter';
import { userWorkloadValidator } from '@/schemas/user-workload-validator';
import { NextRequest } from 'next/server';
import { ZodError } from 'zod';
import { analyzeWorkload } from '@/lib/analyze-workload';
import { saveReport } from '@/lib/save-report';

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

        const { lines } = userWorkloadValidator.parse(body);

        const report = analyzeWorkload(lines);

        const slug = await saveReport({ lines }, report);

        return respond(ok(slug));
    } catch (error) {
        console.log(error);
        if (error instanceof appError) {
            return respond(fail(error.code, error.message, error.details));
        }
        if (error instanceof ZodError) {
            return respond(
                fail(
                    'VALIDATION_ERROR',
                    'Invalid input',
                    error.issues.map((i) => ({
                        path: i.path.join('.'),
                        message: i.message,
                    })),
                ),
            );
        }
        return respond(fail('INTERNAL_ERROR', 'Something went wrong'));
    }
};
