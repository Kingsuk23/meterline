import { PROVIDERS } from '@/constants/provider';
import { QUALITY } from '@/constants/quality';
import { TASKS } from '@/constants/task';
import { z } from 'zod';

const count = z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().int().nonnegative(),
);
const percentage = z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().min(0).max(100),
);
const text = z.string().max(80).min(1);
const enumValue = (values: string[]) => z.enum(values);

export const userWorkloadValidator = z.object({
    lines: z
        .array(
            z.object({
                label: text.default('untitled'),
                provider: enumValue([...PROVIDERS]).default('openai'),
                model: text,
                task: enumValue([...TASKS]).default('chat'),
                quality: enumValue([...QUALITY]).default('cheapest'),
                requestPerMonths: count,
                inputToken: count,

                outputToken: count,

                repeatedPrefixPct: percentage,

                batchablePct: percentage,
            }),
        )
        .min(0)
        .max(6),
});

export type userWorkloadInput = z.infer<typeof userWorkloadValidator>;
