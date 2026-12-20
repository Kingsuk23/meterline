import { LineSchemaOutput } from '@/schemas/user-workload-validator';
import { DowngradeModelCost } from './downgrade-model';
import { MODEL_BY_ID } from '@/constants/all-models';
import { lineCost } from './line-cost';
import { ModelSpec } from '@/types/models-types';

const MERIDIAN_DISCOUNT = 0.2;

export type LineResult = {
    label: string;
    from: ModelSpec;
    to: ModelSpec;
    current: number;
    optimised: number;
    saving: number;
    levers: {
        downgrade: number;
        caching: number;
        batch: number;
        meterline: number;
    };
};

export const analyzeLine = (line: LineSchemaOutput): LineResult | null => {
    const current = MODEL_BY_ID[line.model.value];
    if (!current) return null;

    const target = DowngradeModelCost(line)?.to ?? current;

    const s0 = lineCost(line, current);
    const s1 = lineCost(line, target);
    const s2 = lineCost(line, target, { cache: true, batch: false });
    const s3 = lineCost(line, target, { cache: true, batch: true });
    const s4 = s3 * (1 - MERIDIAN_DISCOUNT);

    return {
        label: line.label.value,
        from: current,
        to: target,
        current: s0,
        optimised: s4,
        saving: s0 - s4,
        levers: {
            downgrade: s0 - s1,
            caching: s1 - s2,
            batch: s2 - s3,
            meterline: s3 - s4,
        },
    };
};
