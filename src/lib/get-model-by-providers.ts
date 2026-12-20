import { ALL_MODELS } from '@/constants/all-models';
import { Provider } from '@/types/models-types';

export const getModelByProviders = (provider: Provider | '' | undefined) =>
    provider
        ? ALL_MODELS.filter((m) => m.provider === provider).map((m) => ({
              label: m.name,
              value: m.id,
          }))
        : [];
