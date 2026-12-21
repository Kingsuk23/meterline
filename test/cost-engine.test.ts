import { describe, it, expect } from 'vitest';
import { LineSchemaOutput } from '@/schemas/user-workload-validator';
import { analyzeWorkload } from '@/lib/analyze-workload';
import { MODEL_BY_ID } from '@/constants/all-models';

const baseLine: LineSchemaOutput = {
    label: { value: 'Support bot', status: 'stated' },
    model: { value: 'openai/gpt-4o', status: 'stated' },
    provider: { value: 'openai', status: 'stated' },
    task: { value: 'chat', status: 'stated' },
    quality: { value: 'cheapest', status: 'stated' },
    requestPerMonths: { value: 40000, status: 'stated' },
    inputToken: { value: 3000, status: 'stated' },
    outputToken: { value: 1500, status: 'stated' },
    repeatedPrefixPct: { value: 70, status: 'stated' },
    batchablePct: { value: 0, status: 'stated' },
};

const run = (overrides: Partial<LineSchemaOutput> = {}) =>
    analyzeWorkload([{ ...baseLine, ...overrides }]);

describe('cost engine', () => {
    it('1. calculates current monthly cost from per-token prices', () => {
        const m = MODEL_BY_ID['openai/gpt-4o'];
        const expected =
            (40000 * 3000 * m.inputPer1M + 40000 * 1500 * m.outputPer1M) /
            1_000_000;

        const report = run();
        expect(report.lines[0].current).toBeCloseTo(expected, 2);
    });

    it('2. caching savings are zero with no repeated prefix and grow with prefix share', () => {
        const none = run({ repeatedPrefixPct: { value: 0, status: 'stated' } });
        const some = run({
            repeatedPrefixPct: { value: 40, status: 'stated' },
        });
        const more = run({
            repeatedPrefixPct: { value: 80, status: 'stated' },
        });

        expect(none.lines[0].levers.caching).toBe(0);
        expect(more.lines[0].levers.caching).toBeGreaterThan(
            some.lines[0].levers.caching,
        );
    });

    it('3. batch savings only apply to the share of traffic that can wait', () => {
        const none = run({ batchablePct: { value: 0, status: 'stated' } });
        const half = run({ batchablePct: { value: 50, status: 'stated' } });
        const all = run({ batchablePct: { value: 100, status: 'stated' } });

        expect(none.lines[0].levers.batch).toBe(0);
        expect(all.lines[0].levers.batch).toBeGreaterThan(
            half.lines[0].levers.batch,
        );
    });

    it('4. does NOT double-count levers (savings add up to current minus optimized)', () => {
        const report = run({
            repeatedPrefixPct: { value: 60, status: 'stated' },
            batchablePct: { value: 50, status: 'stated' },
            quality: { status: 'stated', value: 'cheapest' },
        });
        const line = report.lines[0];
        const { downgrade, caching, batch, meterline } = line.levers;

        const summed = downgrade + caching + batch + meterline;
        expect(summed).toBeCloseTo(line.current - line.optimised, 2);

        expect(line.optimised).toBeGreaterThanOrEqual(0);
        expect(summed).toBeLessThanOrEqual(line.current);
    });

    it('5. an already-efficient setup gets near-zero savings, never invented savings', () => {
        const report = run({
            model: { value: 'openai/gpt-4o', status: 'stated' },
            quality: { value: 'cheapest', status: 'stated' },
            repeatedPrefixPct: { value: 0, status: 'stated' },
            batchablePct: { value: 0, status: 'stated' },
            requestPerMonths: { value: 1_000, status: 'stated' },
        });

        expect(report.lines[0].optimised).toBeLessThanOrEqual(
            report.lines[0].current,
        );
        expect(report.monthlySaving).toBeLessThan(50);
    });

    it('6b. (bonus) a line with an unknown model is dropped, not crashing', () => {
        const r = run({
            model: { value: 'does-not-exist', status: 'stated' },
        });
        expect(r.lines).toHaveLength(0);
        expect(r.current).toBe(0);
    });
});
