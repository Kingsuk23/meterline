import { headers } from 'next/headers';
import { rateLimiter, rateLimiterKey } from './rate-limiter';

export const checkRateLimiter = async (key: rateLimiterKey) => {
    const header = await headers();

    const identifier =
        header.get('x-forwarded-for')?.split(',')[0]?.trim() ??
        header.get('x-real-ip') ??
        'unknown';

    const { success, reset } = await rateLimiter[key].limit(identifier);

    return { success, reset };
};
