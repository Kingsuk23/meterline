import { LineSchemaOutput } from '@/schemas/user-workload-validator';
import { analyzeLine, LineResult } from './analyze-line';

export const analyzeWorkload = (lines: LineSchemaOutput[]) => {
    const results = lines
        .map(analyzeLine)
        .filter((r): r is LineResult => r !== null);

    const sum = (pick: (r: LineResult) => number) =>
        results.reduce((total, r) => total + pick(r), 0);

    const current = sum((r) => r.current);
    const optimised = sum((r) => r.optimised);

    return {
        lines: results,
        current,
        optimised,
        monthlySaving: current - optimised,
        annualSaving: (current - optimised) * 12,
        levers: {
            downgrade: sum((r) => r.levers.downgrade),
            caching: sum((r) => r.levers.caching),
            batch: sum((r) => r.levers.batch),
            meterline: sum((r) => r.levers.meterline),
        },
    };
};
