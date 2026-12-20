import { respond } from '@/lib/api/response';
import { appError, fail } from '@/lib/api/result';
import { checkRateLimiter } from '@/lib/rate-limit/check-rate-limiter';
import { userWorkloadValidator } from '@/schemas/user-workload-validator';
import { NextRequest } from 'next/server';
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

        const { lines } = userWorkloadValidator.parse(body);
    } catch (error) {
        if (error instanceof appError) {
            return respond(fail(error.code, error.message, error.details));
        }
        if (error instanceof ZodError) {
            return respond(
                fail('VALIDATION_ERROR', 'Invalid input', error.flatten()),
            );
        }

        return respond(fail('INTERNAL_ERROR', 'Something went wrong'));
    }
};
