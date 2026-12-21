import { LeverSavings } from '@/types/result-types';

export const LEVER_CONFIG = [
    { key: 'downgrade', label: 'Model downgrade', barClass: 'bg-blue-500' },
    { key: 'caching', label: 'Prompt caching', barClass: 'bg-violet-500' },
    { key: 'batch', label: 'Batch pricing', barClass: 'bg-emerald-500' },
    { key: 'routing', label: 'Routing', barClass: 'bg-orange-500' },
    { key: 'meterline', label: 'Meterline 20%', barClass: 'bg-neutral-400' },
] as const satisfies ReadonlyArray<{
    key: keyof LeverSavings;
    label: string;
    barClass: string;
}>;
