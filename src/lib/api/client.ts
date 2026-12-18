import { apiResponse } from '@/types/result-types';
import { fail } from './result';

export const fetchApi = async <T>(
    url: string,
    init?: RequestInit,
): Promise<apiResponse<T>> => {
    let res: Response;

    try {
        res = await fetch(url, init);
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            throw error;
        }
        console.error('[fetchApi] network error:', url, error);
        return fail('INTERNAL_ERROR', 'Network error. Check your connection.');
    }

    try {
        return (await res.json()) as apiResponse<T>;
    } catch (error) {
        console.error('[fetchApi] invalid response:', url, error);
        return fail(
            res.status >= 500 ? 'INTERNAL_ERROR' : 'BAD_REQUEST',
            'Unexpected response from the server',
        );
    }
};
