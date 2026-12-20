import { LineSchemaOutput } from '@/schemas/user-workload-validator';
import { ModelSpec } from '@/types/models-types';

export const costCalculator = (line: LineSchemaOutput, model: ModelSpec) => {
    const requestPerMonths = line.requestPerMonths.value;
    const inputToken = line.inputToken.value;
    const outputToken = line.inputToken.value;

    const perMOutputInputTokenCost =
        inputToken * model.inputPer1M + outputToken * model.outputPer1M;

    const perMonthCost = perMOutputInputTokenCost * requestPerMonths;

    return perMonthCost / 1_000_000;
};
