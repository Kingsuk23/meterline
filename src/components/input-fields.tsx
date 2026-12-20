import {
    LineFieldName,
    Status,
    UserWorkloadInput,
} from '@/schemas/user-workload-validator';
import { useFormContext, useWatch } from 'react-hook-form';
import ReusedTooltip from './reused-tooltips';
import { Input } from './ui/input';
import { statusStyles } from '@/lib/status-styles';

interface InputFieldProps {
    index: number;
    field: LineFieldName;
    labelText: string;
    hint?: string;
    placeholder?: string;
    type?: 'text' | 'number';
}

const InputField = ({
    index,
    field,
    labelText,
    hint,
    placeholder,
    type = 'text',
}: InputFieldProps) => {
    const {
        control,
        register,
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

            <Input
                id={id}
                type={type}
                placeholder={placeholder}
                aria-invalid={!!error}
                data-status={currentStatus}
                className={`w-full ${statusStyles[currentStatus]}`}
                {...register(`${base}.value`, {
                    onChange: (e) =>
                        setValue(
                            `${base}.status`,
                            e.target.value === '' ? 'missing' : 'stated',
                            { shouldDirty: true },
                        ),
                })}
            />
            {error && (
                <p className="text-xs text-red-600">
                    {error.message as string}
                </p>
            )}
        </div>
    );
};

export default InputField;
