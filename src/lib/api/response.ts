import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

import { apiFailure, apiResponse } from '@/types/result-types';
import { appError, fail } from './result';
import { STATUS } from '@/constants/response-constants';

export const handleError = (error: unknown): apiFailure => {
    if (error instanceof appError) {
        return fail(error.code, error.message, error.details);
    }
    if (error instanceof ZodError) {
        return fail('VALIDATION_ERROR', 'Invalid input', error.flatten());
    }
    console.error('[unhandled]', error);
    return fail('INTERNAL_ERROR', 'Something went wrong');
};

export const respond = <T>(body: apiResponse<T>) => {
    const status = body.success ? 200 : STATUS[body.error.code];
    return NextResponse.json(body, { status });
};
