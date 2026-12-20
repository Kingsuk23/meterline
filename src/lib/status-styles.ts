import { Status } from '@/schemas/user-workload-validator';

export const statusStyles: Record<Status, string> = {
    stated: 'border-green-500 focus-visible:ring-green-500 bg-green-50',
    inferred: 'border-amber-500 focus-visible:ring-amber-500 bg-amber-50',
    missing: 'border-red-500 focus-visible:ring-red-500 bg-red-50',
};
