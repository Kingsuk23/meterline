import { UserWorkloadInput } from '@/schemas/user-workload-validator';

type Line = UserWorkloadInput['lines'][number];
type Status = 'stated' | 'inferred' | 'missing';

type LooseField = {
    value?: unknown;
    status?: Status;
} | null;

type LooseLine = { [K in keyof Line]?: LooseField };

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

const toField = (f: LooseField | undefined) => {
    const v = f?.value;
    if (v == null || v === '') return missing();
    return { value: String(v), status: f?.status ?? 'stated' };
};

export const normalizeLine = (line: LooseLine): Line => {
    const base = emptyLine();
    const out: Record<string, unknown> = { ...base };

    for (const key of Object.keys(base) as (keyof Line)[]) {
        const incoming = line[key];
        if (incoming !== undefined) out[key] = toField(incoming);
    }

    if ((out.label as { value: string }).value === '') {
        out.label = base.label;
    }

    return out as unknown as Line;
};
