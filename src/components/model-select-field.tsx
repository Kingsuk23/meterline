import { UserWorkloadInput } from '@/schemas/user-workload-validator';
import { useMemo } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { getModelByProviders } from '@/lib/get-model-by-providers';
import SelectField from './select-field';

const ModelSelectField = ({ index }: { index: number }) => {
    const { control } = useFormContext<UserWorkloadInput>();

    const provider = useWatch({
        control,
        name: `lines.${index}.provider.value`,
    });

    const options = useMemo(() => getModelByProviders(provider), [provider]);

    return (
        <SelectField
            index={index}
            field="model"
            labelText="Model"
            hint="The exact model you send requests to now. The list depends on your provider."
            placeholder={provider ? 'Select model' : 'Pick a provider first'}
            options={options}
        />
    );
};

export default ModelSelectField;
