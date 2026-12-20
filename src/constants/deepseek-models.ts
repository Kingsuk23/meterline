import { uniform } from '@/lib/uniform';
import { ModelSpec } from '@/types/models-types';

export const DEEPSEEK_MODELS: ModelSpec[] = [
    {
        id: 'deepseek/deepseek-v4-pro',
        provider: 'deepseek',
        name: 'DeepSeek V4 Pro',
        tiers: uniform(3),
        inputPer1M: 1.32,
        outputPer1M: 3.96,
        cacheReadPer1M: 0.044,
        recommendable: true,
    },
    {
        id: 'deepseek/deepseek-flash',
        provider: 'deepseek',
        name: 'DeepSeek V4.1 Flash',
        tiers: uniform(1),
        inputPer1M: 0.3,
        outputPer1M: 1.2,
        cacheReadPer1M: 0.006,
        recommendable: true,
    },
];
