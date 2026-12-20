import { MODEL_BY_ID, RECOMMENDABLE_MODELS } from '@/constants/all-models';
import { LineSchemaOutput } from '@/schemas/user-workload-validator';
import { ModelSpec } from '@/types/models-types';
import { costCalculator } from './cost-calculator';

const MIN_TIER = {
    frontier: 3,
    good_enough: 2,
    cheapest: 1,
};

export const DowngradeModelCost = (line: LineSchemaOutput) => {
    const current = MODEL_BY_ID[line.model.value];
    if (!current) return null;

    const currentCost = costCalculator(line, current);

    const best = RECOMMENDABLE_MODELS.filter(
        (m) =>
            m.id !== line.model.value &&
            m.provider === line.provider.value &&
            m.tiers[line.task.value] >= MIN_TIER[line.quality.value],
    )
        .map((m) => ({ model: m, cost: costCalculator(line, m) }))
        .sort((a, b) => a.cost - b.cost)[0];

    if (!best || best.cost >= currentCost) return null;

    return {
        from: current,
        to: best.model,
        currentCost,
        newCost: best.cost,
        saving: currentCost - best.cost,
        savingPct: ((currentCost - best.cost) / currentCost) * 100,
    };
};
