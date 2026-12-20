import { UserWorkloadInput } from '@/schemas/user-workload-validator';

type Line = UserWorkloadInput['lines'][number];

const missing = () => ({ value: '', status: 'missing' as const });

export const emptyLine = (): Line =>
    ({
        label: { value: 'untitled', status: 'stated' },
        provider: missing(),
        model: missing(),
        task: missing(),
        quality: missing(),
        requestPerMonths: missing(),
        inputToken: missing(),
        outputToken: missing(),
        repeatedPrefixPct: missing(),
        batchablePct: missing(),
    }) as unknown as Line;

export const normalizeLine = (line: Partial<Line>): Line => ({
    ...emptyLine(),
    ...line,
});
