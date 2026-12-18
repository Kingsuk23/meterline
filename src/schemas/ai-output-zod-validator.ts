import { PROVIDERS } from '@/constants/provider';
import { QUALITY } from '@/constants/quality';
import { STATUS } from '@/constants/status';
import { TASKS } from '@/constants/task';
import { z } from 'zod';

const status = z.enum(STATUS);

const count = z.number().int().nonnegative().nullable();
const percentage = z.number().min(0).max(100).nullable();
const text = z.string().max(80).nullable();
const enumValue = (values: string[]) => z.enum(values).nullable();

export const genaiOutputValidation = z.object({
    lines: z
        .array(
            z.object({
                label: text,
                provider: z.object({
                    value: enumValue([...PROVIDERS]),
                    status,
                }),
                model: z.object({ value: text, status }),
                task: z.object({ value: enumValue([...TASKS]), status }),
                quality: z.object({
                    value: enumValue([...QUALITY]),
                    status,
                }),
                requestPerMonths: z.object({
                    value: count,
                    status,
                }),
                inputToken: z.object({
                    value: count,
                    status,
                }),
                outputToken: z.object({
                    value: count,
                    status,
                }),
                repeatedPrefixPct: z.object({
                    value: percentage,
                    status,
                }),
                batchablePct: z.object({
                    value: percentage,
                    status,
                }),
            }),
        )
        .min(0)
        .max(6),
});

export type genaiOutputValidationType = z.infer<typeof genaiOutputValidation>;
