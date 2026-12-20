export type StoredReport = {
    lines: {
        label: string;
        fromModelId: string;
        toModelId: string;
        currentCents: number;
        optimisedCents: number;
        levers: {
            downgrade: number;
            caching: number;
            batch: number;
            meterline: number;
        };
    }[];
    levers: {
        downgrade: number;
        caching: number;
        batch: number;
        meterline: number;
    };
};
