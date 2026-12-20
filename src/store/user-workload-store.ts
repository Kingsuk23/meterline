import {
    LineFieldName,
    LineSchemaInput,
} from '@/schemas/user-workload-validator';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface WorkloadState {
    lines: LineSchemaInput[];
    addLine: (line: LineSchemaInput) => void;
    setLines: (lines: LineSchemaInput[]) => void;
    removeLine: (index: number) => void;
    updateLine: (index: number, patch: Partial<LineSchemaInput>) => void;
    updateField: <K extends LineFieldName>(
        index: number,
        field: K,
        patch: Partial<LineSchemaInput[K]>,
    ) => void;
    reset: () => void;
}

export const useWorkload = create<WorkloadState>()(
    persist(
        (set) => ({
            lines: [],

            addLine: (line) => set((s) => ({ lines: [...s.lines, line] })),

            setLines: (incoming) =>
                set((s) => ({ lines: [...incoming, ...s.lines] })),

            removeLine: (index) =>
                set((s) => ({ lines: s.lines.filter((_, i) => i !== index) })),

            updateLine: (index, patch) =>
                set((s) => ({
                    lines: s.lines.map((line, i) =>
                        i === index ? { ...line, ...patch } : line,
                    ),
                })),

            updateField: (index, field, patch) =>
                set((s) => ({
                    lines: s.lines.map((line, i) =>
                        i === index
                            ? { ...line, [field]: { ...line[field], ...patch } }
                            : line,
                    ),
                })),

            reset: () => set({ lines: [] }),
        }),
        {
            name: 'user-workload',
            version: 2,
            migrate: (persisted: unknown, version) => {
                if (version < 2) return { lines: [] };
                return persisted;
            },
            storage: createJSONStorage(() => localStorage),
            partialize: (s) => ({ lines: s.lines }),
        },
    ),
);
