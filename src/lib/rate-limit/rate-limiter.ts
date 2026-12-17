import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

export const rateLimiter = {
    aiProtector: new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(5, '1 m'),
        prefix: 'rl:',
    }),
};

export type rateLimiterKey = keyof typeof rateLimiter;
