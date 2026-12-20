import { ALL_MODELS } from './all-models';

export type SelectOption = { label: string; value: string };

export const MODEL_OPTIONS_BY_PROVIDER: Record<string, SelectOption[]> = {};

for (const model of ALL_MODELS) {
    (MODEL_OPTIONS_BY_PROVIDER[model.provider] ??= []).push({
        label: model.deprecated ? `${model.name} (deprecated)` : model.name,
        value: model.id,
    });
}
