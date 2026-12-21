import { Ratelimit } from '@upstash/ratelimit';
import { redisClient } from '../redis-client';

export const rateLimiter = {
    aiProtector: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(5, '1 m'),
        prefix: 'rl:ai_protector',
    }),
    calculatorEndPoint: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(5, '1 m'),
        prefix: 'rl:calculator_end_point',
    }),

    emailLimiter: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(3, '1 d'),
        prefix: 'rl:lead:email',
    }),
};

export type rateLimiterKey = keyof typeof rateLimiter;
