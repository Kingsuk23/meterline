import { Task, Tier } from '@/types/models-types';

export const uniform = (t: Tier): Record<Task, Tier> => ({
    chat: t,
    classification: t,
    summarisation: t,
    code: t,
    rag: t,
    agentic: t,
});
