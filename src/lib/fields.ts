type Status = 'stated' | 'inferred' | 'missing';

export const field = <T extends string | number>(
    value: T | null | undefined,
    status?: Status,
) => {
    const isEmpty = value === null || value === undefined || value === '';
    return {
        value: isEmpty ? '' : value,
        status: isEmpty ? ('missing' as Status) : (status ?? 'stated'),
    };
};
