import { ANTHROPIC_MODELS } from './antropic-models';
import { DEEPSEEK_MODELS } from './deepseek-models';
import { GOOGLE_MODELS } from './google-models';
import { META_MODELS } from './meta-models';
import { MISTRAL_MODELS } from './mistral-models';
import { OPENAI_MODELS } from './open-ai-models';

export const ALL_MODELS = [
    ...OPENAI_MODELS,
    ...ANTHROPIC_MODELS,
    ...GOOGLE_MODELS,
    ...DEEPSEEK_MODELS,
    ...MISTRAL_MODELS,
    ...META_MODELS,
];

export const RECOMMENDABLE_MODELS = ALL_MODELS.filter(
    (model) => model.recommendable === true,
);

export const SUPPORTED_MODEL_IDS = ALL_MODELS.map((m) => m.id);

export const MODEL_CATALOG_TEXT = ALL_MODELS.map(
    (m) => `${m.id} = ${m.name}`,
).join('\n');

export const MODEL_CATALOG_BY_PROVIDER_TEXT = Object.entries(
    Object.groupBy(ALL_MODELS, (m) => m.provider),
)
    .map(
        ([provider, models]) =>
            `${provider}:\n` +
            (models ?? []).map((m) => `  ${m.id} = ${m.name}`).join('\n'),
    )
    .join('\n');

export const MODEL_BY_ID = Object.fromEntries(ALL_MODELS.map((m) => [m.id, m]));
