import { describe, it, expect } from 'vitest';
import { genaiOutputValidation } from '@/schemas/ai-output-zod-validator';
import { intakeResponseSchema } from '@/lib/ai-response';
import { PROVIDERS } from '@/constants/provider';
import { QUALITY } from '@/constants/quality';
import { TASKS } from '@/constants/task';

const f = <T>(value: T, status = 'stated') => ({ value, status });

const validLine = () => ({
    label: f('Support bot'),
    model: f('GPT-5.1'),
    provider: f(PROVIDERS[0]),
    task: f(TASKS[0]),
    quality: f(QUALITY[0]),
    requestPerMonths: f(40_000),
    inputToken: f(2_000, 'inferred'),
    outputToken: f(400, 'inferred'),
    repeatedPrefixPct: f(50, 'inferred'),
    batchablePct: f(0, 'missing'),
});

const parse = (line: unknown) =>
    genaiOutputValidation.safeParse({ lines: [line] });

describe('LLM output validation', () => {
    it('6. accepts a well-formed intake response', () => {
        const result = genaiOutputValidation.safeParse({
            lines: [validLine()],
        });
        expect(result.success).toBe(true);
    });

    it('7. accepts null values with status "missing" (model could not infer)', () => {
        const line = {
            ...validLine(),
            inputToken: f(null, 'missing'),
            model: f(null, 'missing'),
        };
        expect(parse(line).success).toBe(true);
    });

    it('8. rejects out-of-range or wrongly typed numbers', () => {
        const bad = [
            { ...validLine(), requestPerMonths: f(-5) },
            { ...validLine(), inputToken: f(1.5) },
            { ...validLine(), inputToken: f('lots') },
            { ...validLine(), repeatedPrefixPct: f(150) },
            { ...validLine(), batchablePct: f(-1) },
        ];
        for (const line of bad) {
            expect(parse(line).success).toBe(false);
        }
    });

    it('9. rejects values outside the allowed enums', () => {
        const bad = [
            { ...validLine(), provider: f('not-a-provider') },
            { ...validLine(), task: f('poetry') },
            { ...validLine(), quality: f('super-duper') },
            { ...validLine(), task: f(TASKS[0], 'guessed') },
        ];
        for (const line of bad) {
            expect(parse(line).success).toBe(false);
        }
    });

    it('10. rejects a missing field and over-long text', () => {
        const { inputToken: _omit, ...withoutInput } = validLine();
        expect(parse(withoutInput).success).toBe(false);
        expect(
            parse({ ...validLine(), label: f('x'.repeat(81)) }).success,
        ).toBe(false);
    });

    it('11. rejects more than 6 lines and non-object output', () => {
        const seven = { lines: Array.from({ length: 7 }, validLine) };
        expect(genaiOutputValidation.safeParse(seven).success).toBe(false);

        expect(
            genaiOutputValidation.safeParse('Sure! Here is your workload')
                .success,
        ).toBe(false);
        expect(genaiOutputValidation.safeParse(null).success).toBe(false);
        expect(genaiOutputValidation.safeParse({}).success).toBe(false);
    });

    it('12. the Gemini response schema and the Zod schema list the same fields', () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const item = (intakeResponseSchema.properties as any).lines.items;
        const geminiKeys = Object.keys(item.properties).sort();
        const zodKeys = Object.keys(validLine()).sort();
        expect(geminiKeys).toEqual(zodKeys);
    });
});
