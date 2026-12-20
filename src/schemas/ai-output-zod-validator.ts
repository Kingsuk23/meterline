import { PROVIDERS } from '@/constants/provider';
import { QUALITY } from '@/constants/quality';
import { TASKS } from '@/constants/task';
import { z } from 'zod';

const status = z.enum(['stated', 'inferred', 'missing']);

const count = z.object({
    value: z.number().int().nonnegative().nullable(),
    status,
});

const percentage = z.object({
    value: z.number().min(0).max(100).nullable(),
    status,
});

const text = z.object({
    value: z.string().max(80).nullable(),
    status,
});

const enumValue = (values: readonly [string, ...string[]]) =>
    z.object({
        value: z.enum(values).nullable(),
        status,
    });

export const genaiOutputValidation = z.object({
    lines: z
        .array(
            z.object({
                label: text,
                model: text,
                provider: enumValue(PROVIDERS),
                task: enumValue(TASKS),
                quality: enumValue(QUALITY),
                requestPerMonths: count,
                inputToken: count,
                outputToken: count,
                repeatedPrefixPct: percentage,
                batchablePct: percentage,
            }),
        )
        .max(6),
});
