import { fetchApi } from '@/lib/api/client';
import { genaiSchemaType } from '@/schemas/ai-output-zod-validator';
import { UserWorkloadOutput } from '@/schemas/user-workload-validator';
import { apiResponse } from '@/types/result-types';

export const callIntake = async ({
    task,
    signal,
}: {
    task: string;
    signal?: AbortSignal;
}): Promise<apiResponse<genaiSchemaType[]>> => {
    const res = await fetchApi<genaiSchemaType[]>('/api/intake', {
        method: 'POST',
        body: JSON.stringify({ task }),
        signal,
        headers: { 'Content-Type': 'application/json' },
    });

    return res;
};

export const callCalculator = async ({
    lines,
    signal,
}: {
    lines: UserWorkloadOutput;
    signal?: AbortSignal;
}): Promise<apiResponse<string>> => {
    const res = await fetchApi<string>('/api/calculate', {
        method: 'POST',
        body: JSON.stringify(lines),
        signal,
        headers: { 'Content-Type': 'application/json' },
    });

    return res;
};
