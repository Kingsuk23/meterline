import { LEVER_LABELS } from '@/constants/lever-labels';
import { ReportLine } from '@/types/result-types';

export const buildReason = (levers: ReportLine['levers']): string => {
    const used = (Object.keys(LEVER_LABELS) as (keyof typeof LEVER_LABELS)[])
        .filter((key) => levers[key] > 0)
        .sort((a, b) => levers[b] - levers[a])
        .map((key) => LEVER_LABELS[key]);

    if (used.length === 0) return 'No cheaper option meets your quality needs.';
    if (used.length === 1) return `Savings come from ${used[0]}.`;
    const last = used[used.length - 1];
    return `Savings come from ${used.slice(0, -1).join(', ')} and ${last}.`;
};
