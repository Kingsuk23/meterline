import { SUPPORTED_MODEL_IDS } from '@/constants/modals';
import { Type, type Schema } from '@google/genai';

const status: Schema = {
    type: Type.STRING,
    enum: ['stated', 'inferred', 'missing'],
};

const stringField = (allowed?: string[]): Schema => ({
    type: Type.OBJECT,
    properties: {
        value: {
            type: Type.STRING,
            nullable: true,
            ...(allowed && { enum: allowed }),
        },
        status,
    },
    required: ['value', 'status'],
});

const numberField = (): Schema => ({
    type: Type.OBJECT,
    properties: {
        value: {
            type: Type.NUMBER,
            nullable: true,
        },
        status,
    },
    required: ['value', 'status'],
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
                    label: { type: Type.STRING },
                    provider: stringField([
                        'openai',
                        'anthropic',
                        'google',
                        'mistral',
                        'deepseek',
                        'meta-hosted',
                    ]),
                    requestPerMonth: numberField(),
                    inputToken: numberField(),
                    outputToken: numberField(),
                    model: stringField(SUPPORTED_MODEL_IDS),
                    task: stringField([
                        'chat',
                        'classification',
                        'summarisation',
                        'code',
                        'rag',
                        'agentic',
                    ]),
                    quality: stringField([
                        'frontier',
                        'good_enough',
                        'cheapest',
                    ]),
                    repeatedPrefixPct: numberField(),
                    batchablePct: numberField(),
                },
            },
        },
    },
};
