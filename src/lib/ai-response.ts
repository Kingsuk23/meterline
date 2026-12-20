import { PROVIDERS } from '@/constants/provider';
import { QUALITY } from '@/constants/quality';
import { TASKS } from '@/constants/task';
import { Type, type Schema } from '@google/genai';

export const FIELD_KEYS = [
    'model',
    'provider',
    'requestPerMonths',
    'inputToken',
    'outputToken',
    'task',
    'quality',
    'repeatedPrefixPct',
    'batchablePct',
] as const;

const status: Schema = {
    type: Type.STRING,
    enum: ['stated', 'inferred', 'missing'],
};

const stringField = (allowed?: readonly string[]): Schema => ({
    type: Type.OBJECT,
    properties: {
        value: {
            type: Type.STRING,
            nullable: true,
            ...(allowed && { enum: [...allowed] }),
        },
        status,
    },
    required: ['value', 'status'],
    propertyOrdering: ['value', 'status'],
});

const numberField = (): Schema => ({
    type: Type.OBJECT,
    properties: {
        value: { type: Type.NUMBER, nullable: true },
        status,
    },
    required: ['value', 'status'],
    propertyOrdering: ['value', 'status'],
});

const text = (): Schema => ({
    type: Type.OBJECT,
    properties: {
        value: { type: Type.STRING, nullable: true },
        status,
    },
    required: ['value', 'status'],
    propertyOrdering: ['value', 'status'],
});

export const intakeResponseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        lines: {
            type: Type.ARRAY,
            maxItems: '6',
            items: {
                type: Type.OBJECT,
                properties: {
                    label: text(),
                    provider: stringField(PROVIDERS),
                    model: stringField(),
                    requestPerMonths: numberField(),
                    inputToken: numberField(),
                    outputToken: numberField(),
                    task: stringField(TASKS),
                    quality: stringField(QUALITY),
                    repeatedPrefixPct: numberField(),
                    batchablePct: numberField(),
                },
                required: ['label', ...FIELD_KEYS],
                propertyOrdering: ['label', ...FIELD_KEYS],
            },
        },
    },
    required: ['lines'],
};
