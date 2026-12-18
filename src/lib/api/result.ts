import type { errorCode, apiSuccess, apiFailure } from '@/types/result-types';

export class appError extends Error {
    constructor(
        public code: errorCode,
        message: string,
        public details?: unknown,
    ) {
        super(message);
    }
}

export const ok = <T>(data: T): apiSuccess<T> => ({
    success: true,
    data,
});

export const fail = (
    code: errorCode,
    message: string,
    details?: unknown,
): apiFailure => ({
    success: false,
    error: { code, message, details },
});
