import { useWorkload } from '@/store/user-workload-store';
import { useSyncExternalStore } from 'react';

export const useStoreHydration = () => {
    return useSyncExternalStore(
        (onChange) => useWorkload.persist.onFinishHydration(onChange),
        () => useWorkload.persist.hasHydrated(),
        () => false,
    );
};
