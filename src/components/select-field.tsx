import { Status, UserWorkloadInput } from '@/schemas/user-workload-validator';

import { Controller, useFormContext, useWatch } from 'react-hook-form';
import ReusedTooltip from './reused-tooltips';
import SelectInput from './select-input';
import { ComponentProps } from 'react';
import { statusStyles } from '@/lib/status-styles';

interface SelectFieldProps {
    index: number;
    field: 'provider' | 'task' | 'quality' | 'model';
    labelText: string;
    hint?: string;
    placeholder?: string;
    options: ComponentProps<typeof SelectInput>['options'];
}

const SelectField = ({
    index,
    field,
    labelText,
    hint,
    placeholder,
    options,
}: SelectFieldProps) => {
    const {
        control,
        setValue,
        formState: { errors },
    } = useFormContext<UserWorkloadInput>();

    const id = `${field}-${index}`;
    const base = `lines.${index}.${field}` as const;

    const currentStatus =
        (useWatch({ control, name: `${base}.status` }) as Status | undefined) ??
        'missing';
    const error = errors.lines?.[index]?.[field]?.value;

    return (
        <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
            <label htmlFor={id} className="text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                    <span>{labelText}</span>
                    {hint && <ReusedTooltip tooltipText={hint} />}
                </div>
            </label>

            <div
                data-status={currentStatus}
                className={`w-full rounded-md border ${statusStyles[currentStatus]}`}
            >
                <Controller
                    control={control}
                    name={`${base}.value`}
                    render={({ field: f }) => (
                        <SelectInput
                            options={options}
                            value={f.value as string}
                            onChange={(v: string) => {
                                f.onChange(v);
                                setValue(
                                    `${base}.status`,
                                    v ? 'stated' : 'missing',
                                    { shouldDirty: true },
                                );

                                if (field === 'provider') {
                                    setValue(
                                        `lines.${index}.model.value`,
                                        '' as never,
                                    );
                                    setValue(
                                        `lines.${index}.model.status`,
                                        'missing',
                                    );
                                }
                            }}
                            placeholder={placeholder ?? ''}
                            selectId={id}
                            ariaInvalid={!!error}
                        />
                    )}
                />
            </div>
            {error && (
                <p className="text-xs text-red-600">
                    {error.message as string}
                </p>
            )}
        </div>
    );
};

export default SelectField;
