import { PROVIDERS } from '@/constants/provider';
import { QUALITY } from '@/constants/quality';
import { TASKS } from '@/constants/task';
import { z } from 'zod';

const status = z.enum(['stated', 'inferred', 'missing']);

const toNumber = (val: unknown) =>
    val === '' || val == null ? undefined : Number(val);

const count = z.object({
    value: z.preprocess(toNumber, z.number().int().nonnegative()),
    status,
});

const percentage = z.object({
    value: z.preprocess(toNumber, z.number().min(0).max(100)),
    status,
});

const text = z.object({ value: z.string().min(1).max(80), status });

const enumValue = <T extends readonly [string, ...string[]]>(values: T) =>
    z.object({ value: z.enum(values), status });

export const lineSchema = z.object({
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
});

export const userWorkloadValidator = z.object({
    lines: z.array(lineSchema).min(0).max(6),
});

export type UserWorkloadInput = z.input<typeof userWorkloadValidator>;
export type UserWorkloadOutput = z.output<typeof userWorkloadValidator>;
export type LineFieldName = keyof z.input<typeof lineSchema>;
export type LineSchemaInput = z.input<typeof lineSchema>;
export type LineSchemaOutput = z.output<typeof lineSchema>;
export type Status = z.infer<typeof status>;
