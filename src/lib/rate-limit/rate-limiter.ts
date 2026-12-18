import { Ratelimit } from '@upstash/ratelimit';
import { redisClient } from '../redis-client';

export const rateLimiter = {
    aiProtector: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(5, '1 m'),
        prefix: 'rl:',
    }),
};

export type rateLimiterKey = keyof typeof rateLimiter;
