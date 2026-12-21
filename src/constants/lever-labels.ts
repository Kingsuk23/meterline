import { ReportLine } from '@/types/result-types';

export const LEVER_LABELS: Record<keyof ReportLine['levers'], string> = {
    downgrade: 'a cheaper model',
    caching: 'prompt caching',
    batch: 'batch pricing',
    meterline: "Meterline's committed discount",
};
