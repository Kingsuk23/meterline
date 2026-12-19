import { PROVIDERS } from '@/constants/provider';
import { QUALITY } from '@/constants/quality';
import { TASKS } from '@/constants/task';
import { z } from 'zod';

const count = z.number().int().nonnegative().nullable();
const percentage = z.number().min(0).max(100).nullable();
const text = z.string().max(80).nullable();
const enumValue = (values: string[]) => z.enum(values).nullable();

export const genaiOutputValidation = z.object({
    lines: z
        .array(
            z.object({
                label: text,
                provider: enumValue([...PROVIDERS]),

                model: text,
                task: enumValue([...TASKS]),
                quality: enumValue([...QUALITY]),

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

export type genaiOutputValidationType = z.infer<typeof genaiOutputValidation>;
