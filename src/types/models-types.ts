export type Provider =
    | 'openai'
    | 'anthropic'
    | 'google'
    | 'mistral'
    | 'deepseek'
    | 'meta';

export type Task =
    | 'chat'
    | 'classification'
    | 'summarisation'
    | 'code'
    | 'rag'
    | 'agentic';
export type Tier = 1 | 2 | 3; // 1 = small, 2 = mid, 3 = flagship

export type ModelSpec = {
    id: string;
    provider: Provider;
    name: string;
    tiers: Record<Task, Tier>;
    inputPer1M: number;
    outputPer1M: number;
    cacheReadPer1M?: number;
    cacheWritePer1M?: number; // 30m write price
    batchDiscount?: number; // 0.5 = 50% off standard price
    recommendable: boolean; // true for the 18 core models only
    deprecated?: boolean;
};
