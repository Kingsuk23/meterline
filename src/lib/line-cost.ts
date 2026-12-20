import { LineSchemaOutput } from '@/schemas/user-workload-validator';
import { ModelSpec } from '@/types/models-types';

const PER_MILLION = 1_000_000;

export type Levers = { cache: boolean; batch: boolean };
const NO_LEVERS: Levers = { cache: false, batch: false };

export const lineCost = (
    line: LineSchemaOutput,
    model: ModelSpec,
    levers: Levers = NO_LEVERS,
): number => {
    const requests = line.requestPerMonths.value;
    const inputTokens = line.inputToken.value;
    const outputTokens = line.outputToken.value;

    const cachePct = levers.cache ? line.repeatedPrefixPct.value / 100 : 0;
    const batchPct = levers.batch ? line.batchablePct.value / 100 : 0;

    const cacheRead = model.cacheReadPer1M ?? model.inputPer1M;

    const cachedInput = (inputTokens * cachePct * cacheRead) / PER_MILLION;
    const freshInput =
        (inputTokens * (1 - cachePct) * model.inputPer1M) / PER_MILLION;
    const output = (outputTokens * model.outputPer1M) / PER_MILLION;

    const perRequest = cachedInput + freshInput + output;
    const batchMultiplier = model.batchDiscount ?? 1;

    return requests * perRequest * (1 - batchPct + batchPct * batchMultiplier);
};
