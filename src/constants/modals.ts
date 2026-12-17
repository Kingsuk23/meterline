type modalType = {
    id: string;
    provider: string;
    tier: number;
    inputPerMToken: number;
    outputPerMToken: number;
};

export const MODALS: modalType[] = [
    {
        id: 'gpt-6.3-astra',
        provider: 'openai',
        tier: 1,
        inputPerMToken: 8,
        outputPerMToken: 40,
    },
    {
        id: 'gpt-6.2-sol',
        provider: 'openai',
        tier: 2,
        inputPerMToken: 2,
        outputPerMToken: 10,
    },
    {
        id: 'gpt-6-luna',
        provider: 'openai',
        tier: 3,
        inputPerMToken: 0.1,
        outputPerMToken: 0.5,
    },
    {
        id: 'claude-fable-5.2',
        provider: 'anthropic',
        tier: 1,
        inputPerMToken: 8,
        outputPerMToken: 40,
    },
    {
        id: 'claude-opus-5.5',
        provider: 'anthropic',
        tier: 2,
        inputPerMToken: 4,
        outputPerMToken: 20,
    },
    {
        id: 'claude-haiku-5.5',
        provider: 'anthropic',
        tier: 3,
        inputPerMToken: 0.1,
        outputPerMToken: 0.5,
    },
    {
        id: 'gemini-4-carbon',
        provider: 'google',
        tier: 1,
        inputPerMToken: 4,
        outputPerMToken: 20,
    },
    {
        id: 'gemini-3.8-flash',
        provider: 'google',
        tier: 2,
        inputPerMToken: 0.75,
        outputPerMToken: 3.75,
    },
    {
        id: 'gemini-3.5-flash-lite',
        provider: 'google',
        tier: 3,
        inputPerMToken: 0.3,
        outputPerMToken: 2.5,
    },
    {
        id: 'mistral-large-4',
        provider: 'mistral',
        tier: 1,
        inputPerMToken: 0.7,
        outputPerMToken: 2.1,
    },
    {
        id: 'mistral-small-4',
        provider: 'mistral',
        tier: 2,
        inputPerMToken: 0.15,
        outputPerMToken: 0.6,
    },
    {
        id: 'mistral-7b',
        provider: 'mistral',
        tier: 3,
        inputPerMToken: 0.25,
        outputPerMToken: 0.25,
    },
    {
        id: 'deepseek-v4.1-flash',
        provider: 'deepseek',
        tier: 1,
        inputPerMToken: 0.3,
        outputPerMToken: 1.2,
    },
    {
        id: 'deepseek-v4-pro',
        provider: 'deepseek',
        tier: 3,
        inputPerMToken: 1.32,
        outputPerMToken: 3.96,
    },
    {
        id: 'grok-4.7-500k-fast',
        provider: 'spacexsi',
        tier: 1,
        inputPerMToken: 6,
        outputPerMToken: 18,
    },
    {
        id: 'grok-4.7',
        provider: 'spacexsi',
        tier: 2,
        inputPerMToken: 2,
        outputPerMToken: 6,
    },
    {
        id: 'composer-2.5',
        provider: 'spacexsi',
        tier: 2,
        inputPerMToken: 0.5,
        outputPerMToken: 2.5,
    },
];

export const SUPPORTED_MODEL_IDS = MODALS.map((modal) => modal.id);
