import { fetchApi } from '@/lib/api/client';
import { genaiOutputValidationType } from '@/schemas/ai-output-zod-validator';
import { apiResponse } from '@/types/result-types';

export const callIntake = async ({
    task,
    signal,
}: {
    task: string;
    signal?: AbortSignal;
}): Promise<apiResponse<genaiOutputValidationType>> => {
    const res = await fetchApi<genaiOutputValidationType>('/api/intake', {
        method: 'POST',
        body: JSON.stringify({ task }),
        signal,
        headers: { 'Content-Type': 'application/json' },
    });

    return res;
};
