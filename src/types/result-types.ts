export type errorCode =
    | 'BAD_REQUEST'
    | 'VALIDATION_ERROR'
    | 'FORBIDDEN'
    | 'NOT_FOUNT'
    | 'RATE_LIMITED'
    | 'INTERNAL_ERROR'
    | 'BAD_OUTPUT'
    | 'AI_BUSY';

export type apiSuccess<T> = { success: true; data: T };

export type apiFailure = {
    success: false;
    error: { code: errorCode; message: string; details?: unknown };
};

export type apiResponse<T> = apiSuccess<T> | apiFailure;
