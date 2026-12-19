import { PROVIDERS } from '@/constants/provider';
import { TASKS } from '@/constants/task';
import { Type, type Schema } from '@google/genai';

const stringField = (allowed?: string[]): Schema => ({
    type: Type.STRING,
    nullable: true,
    ...(allowed && { enum: allowed }),
});

const numberField = (): Schema => ({
    type: Type.NUMBER,
    nullable: true,
});

const FIELD_KEYS = [
    'provider',
    'model',
    'requestPerMonths',
    'inputToken',
    'outputToken',
    'task',
    'quality',
    'repeatedPrefixPct',
    'batchablePct',
] as const;

export const intakeResponseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        lines: {
            type: Type.ARRAY,
            maxItems: '6',
            items: {
                type: Type.OBJECT,
                properties: {
                    label: { type: Type.STRING },
                    provider: stringField([...PROVIDERS]),
                    requestPerMonths: numberField(),
                    inputToken: numberField(),
                    outputToken: numberField(),
                    model: stringField(),
                    task: stringField([...TASKS]),
                    quality: stringField([
                        'frontier',
                        'good_enough',
                        'cheapest',
                    ]),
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
