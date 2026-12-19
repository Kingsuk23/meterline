import { OptionType } from '@/types/option-type';

export const PROVIDER_SELECT_OPTIONS: OptionType[] = [
    { label: 'Open Ai', value: 'openai' },
    { label: 'Anthropic', value: 'anthropic' },
    {
        label: 'Google',
        value: 'google',
    },
    { label: 'Mistral', value: 'mistral' },
    { label: 'Deepseek', value: 'deepseek' },
    { label: 'Groq', value: 'groq' },
];
