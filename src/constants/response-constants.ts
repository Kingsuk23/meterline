import { errorCode } from '@/types/result-types';

export const STATUS: Record<errorCode, number> = {
    BAD_REQUEST: 400,
    FORBIDDEN: 403,
    INTERNAL_ERROR: 500,
    NOT_FOUNT: 404,
    RATE_LIMITED: 429,
    VALIDATION_ERROR: 422,
    BAD_OUTPUT: 502,
    AI_BUSY: 503,
};
