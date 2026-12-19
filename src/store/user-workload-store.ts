import { userWorkLoadType } from '@/types/user-workload-type';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface WorkloadState {
    lines: userWorkLoadType[];
    addLine: (line: userWorkLoadType) => void;
    setLine: (lines: userWorkLoadType[]) => void;
    removeLine: (index: number) => void;
    updateLine: (index: number, patch: Partial<userWorkLoadType>) => void;
    reset: () => void;
}

export const useWorkload = create<WorkloadState>()(
    persist(
        (set) => ({
            lines: [],
            addLine: (line) => set((s) => ({ lines: [...s.lines, line] })),
            setLine: (lines) => set((s) => ({ lines: [...s.lines, ...lines] })),
            removeLine: (index) =>
                set((s) => ({ lines: s.lines.filter((_, i) => i !== index) })),
            updateLine: (index, patch) =>
                set((s) => ({
                    lines: s.lines.map((line, id) =>
                        index === id
                            ? {
                                  ...line,
                                  ...patch,
                              }
                            : line,
                    ),
                })),
            reset: () =>
                set(() => ({
                    lines: [],
                })),
        }),
        {
            name: 'user-workload',
            version: 1,
            storage: createJSONStorage(() => localStorage),
            partialize: (s) => ({ lines: s.lines }),
        },
    ),
);
