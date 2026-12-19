'use client';

import { useStoreHydration } from '@/hooks/use-store';
import {
    userWorkloadValidator,
    userWorkloadInput,
} from '@/schemas/user-workload-validator';
import { useWorkload } from '@/store/user-workload-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Input } from '../ui/input';
import InnerWrapper from '../inner-wrapper';
import { PenBox, Plus, Save, Trash } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Button } from '../ui/button';
import SelectInput from '../select-input';
import { PROVIDER_SELECT_OPTIONS } from '@/constants/provider-select-options';
import { TASK_SELECT_OPTIONS } from '@/constants/task-select-options';
import { QUALITY_SELECT_OPTIONS } from '@/constants/quailty-select-options';
import DynamicFormSkeleton from '../skeleton/dynamic-form-skeleton';
import ReusedTooltip from '../reused-tooltips';

const DynamicForm = () => {
    const store = useStoreHydration();

    const lines = useWorkload((s) => s.lines);
    const removeLine = useWorkload((s) => s.removeLine);
    const reset = useWorkload((s) => s.reset);

    const [edit, setEdit] = useState<string[]>([]);

    const {
        control,
        register,
        handleSubmit,
        setFocus,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(userWorkloadValidator),
        values: {
            lines:
                lines.map((line) => {
                    return {
                        label: line.label ?? 'untitled',
                        provider: line.provider ?? '',
                        model: line.model ?? '',
                        task: line.task ?? '',
                        quality: line.quality ?? '',
                        requestPerMonths: line.requestPerMonths ?? '',
                        inputToken: line.inputToken ?? '',
                        outputToken: line.outputToken ?? '',
                        repeatedPrefixPct: line.repeatedPrefixPct ?? '',
                        batchablePct: line.batchablePct ?? '',
                    };
                }) ?? [],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'lines',
    });

    const handleRemoveLine = useCallback(
        (index: number) => {
            remove(index);
            removeLine(index);
        },
        [remove, removeLine],
    );

    const handleNewLine = useCallback(() => {
        append({
            batchablePct: '',
            inputToken: '',
            model: '',
            outputToken: '',
            provider: '',
            quality: '',
            repeatedPrefixPct: '',
            requestPerMonths: '',
            task: '',
            label: 'untitled',
        });
    }, [append]);

    const onSubmit = (value: userWorkloadInput) => {
        console.log(value);
    };

    const handleRemoveAll = () => {
        reset();
        remove();
    };

    if (!store) return <DynamicFormSkeleton />;

    return (
        <>
            {fields.length > 0 && (
                <form
                    className="flex flex-col space-y-2"
                    onSubmit={handleSubmit(onSubmit)}
                    id="task-multi-input"
                >
                    {fields.map((field, index) => {
                        const isEditing = edit.includes(`label-${index}`);
                        return (
                            <InnerWrapper
                                key={field.id}
                                className="flex flex-col space-y-2"
                            >
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center space-x-1">
                                        <label
                                            htmlFor={`label-${index}`}
                                            className="text-base font-medium"
                                        >
                                            Line:
                                        </label>
                                        <Input
                                            {...register(
                                                `lines.${index}.label` as const,
                                            )}
                                            id={`label-${index}`}
                                            readOnly={!isEditing}
                                            className="field-sizing-content w-auto min-w-24 max-w-64 h-auto border-none p-0 m-0 focus-visible:ring-0 md:text-base font-medium"
                                            placeholder="Name this line"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    setEdit((p) =>
                                                        p.filter(
                                                            (id) =>
                                                                id !==
                                                                `label-${index}`,
                                                        ),
                                                    );
                                                }
                                            }}
                                        />
                                        <button
                                            type="button"
                                            aria-label={
                                                isEditing
                                                    ? 'Save line name'
                                                    : 'Edit line name'
                                            }
                                            className="text-muted-foreground cursor-pointer hover:bg-muted rounded-md mx-2"
                                            onClick={() => {
                                                if (isEditing) {
                                                    setEdit((p) =>
                                                        p.filter(
                                                            (id) =>
                                                                id !==
                                                                `label-${index}`,
                                                        ),
                                                    );
                                                } else {
                                                    setEdit((p) => [
                                                        ...p,
                                                        `label-${index}`,
                                                    ]);
                                                    setFocus(
                                                        `lines.${index}.label`,
                                                    );
                                                }
                                            }}
                                        >
                                            {isEditing ? (
                                                <Save className="size-4" />
                                            ) : (
                                                <PenBox className="size-4" />
                                            )}
                                        </button>
                                    </div>
                                    <button
                                        className="text-muted-foreground md:size-9 size-12 flex items-center justify-center cursor-pointer hover:bg-muted rounded-md"
                                        onClick={() => handleRemoveLine(index)}
                                    >
                                        <Trash className="size-4" />
                                    </button>
                                </div>
                                <div className="flex flex-col md:flex-wrap md:flex-row space-x-2 space-y-3">
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`provider-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Provider</span>
                                                <ReusedTooltip tooltipText="The company whose API you call today." />
                                            </div>
                                        </label>
                                        <Controller
                                            control={control}
                                            name={
                                                `lines.${index}.provider` as const
                                            }
                                            render={({ field }) => (
                                                <SelectInput
                                                    options={
                                                        PROVIDER_SELECT_OPTIONS
                                                    }
                                                    onChange={field.onChange}
                                                    value={field.value}
                                                    placeholder="Select provider"
                                                    selectId={`provider-${index}`}
                                                    ariaInvalid={
                                                        errors.lines?.[index]
                                                            ?.provider
                                                            ? true
                                                            : false
                                                    }
                                                />
                                            )}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`modal-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Model</span>
                                                <ReusedTooltip tooltipText="The exact model you send requests to now. The list depends on your provider." />
                                            </div>
                                        </label>
                                        <Input
                                            {...register(
                                                `lines.${index}.model` as const,
                                            )}
                                            className="w-full"
                                            placeholder="Select model"
                                            id={`modal-${index}`}
                                            aria-invalid={
                                                errors.lines?.[index]?.model
                                                    ? true
                                                    : false
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`task-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Task type</span>
                                                <ReusedTooltip tooltipText="What this workload does. We use it to decide which cheaper models are good enough." />
                                            </div>
                                        </label>
                                        <Controller
                                            control={control}
                                            name={
                                                `lines.${index}.task` as const
                                            }
                                            render={({ field }) => (
                                                <SelectInput
                                                    options={
                                                        TASK_SELECT_OPTIONS
                                                    }
                                                    onChange={field.onChange}
                                                    value={field.value}
                                                    placeholder="Select task"
                                                    selectId={`task-${index}`}
                                                    ariaInvalid={
                                                        errors.lines?.[index]
                                                            ?.task
                                                            ? true
                                                            : false
                                                    }
                                                />
                                            )}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`quality-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Quality needed</span>
                                                <ReusedTooltip
                                                    tooltipText={`How much quality you can give up. "Must stay frontier" only compares top-tier models.`}
                                                />
                                            </div>
                                        </label>
                                        <Controller
                                            control={control}
                                            name={
                                                `lines.${index}.quality` as const
                                            }
                                            render={({ field }) => (
                                                <SelectInput
                                                    options={
                                                        QUALITY_SELECT_OPTIONS
                                                    }
                                                    onChange={field.onChange}
                                                    value={field.value}
                                                    placeholder="Select quality"
                                                    selectId={`quality-${index}`}
                                                    ariaInvalid={
                                                        errors.lines?.[index]
                                                            ?.quality
                                                            ? true
                                                            : false
                                                    }
                                                />
                                            )}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`repeatedPrefixPct-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Requests / month</span>
                                                <ReusedTooltip tooltipText="Total API calls this workload makes in a month." />
                                            </div>
                                        </label>
                                        <Input
                                            {...register(
                                                `lines.${index}.requestPerMonths` as const,
                                            )}
                                            className="w-full"
                                            placeholder="e.g. 40,000"
                                            id={`requestPerMonth-${index}`}
                                            aria-invalid={
                                                errors.lines?.[index]
                                                    ?.requestPerMonths
                                                    ? true
                                                    : false
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`inputToken-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Input tokens</span>
                                                <ReusedTooltip tooltipText="Average input tokens in one request, including the system prompt and any documents." />
                                            </div>
                                        </label>
                                        <Input
                                            {...register(
                                                `lines.${index}.inputToken` as const,
                                            )}
                                            className="w-full"
                                            placeholder="e.g. 3,000"
                                            id={`inputToken-${index}`}
                                            aria-invalid={
                                                errors.lines?.[index]
                                                    ?.inputToken
                                                    ? true
                                                    : false
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`outputToken-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Output tokens</span>
                                                <ReusedTooltip tooltipText="	Average tokens in one response. Roughly 4 characters is 1 token." />
                                            </div>
                                        </label>
                                        <Input
                                            {...register(
                                                `lines.${index}.outputToken` as const,
                                            )}
                                            className="w-full"
                                            placeholder="e.g. 400"
                                            id={`outputToken-${index}`}
                                            aria-invalid={
                                                errors.lines?.[index]
                                                    ?.outputToken
                                                    ? true
                                                    : false
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`repeatedPrefixPct-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Reused input %</span>
                                                <ReusedTooltip tooltipText="Share of your input that's identical every request, like a system prompt. Providers charge much less for cached text. Not sure? Try 50." />
                                            </div>
                                        </label>
                                        <Input
                                            {...register(
                                                `lines.${index}.repeatedPrefixPct` as const,
                                            )}
                                            className="w-full"
                                            placeholder="e.g. 60"
                                            id={`repeatedPrefixPct-${index}`}
                                            aria-invalid={
                                                errors.lines?.[index]
                                                    ?.repeatedPrefixPct
                                                    ? true
                                                    : false
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full">
                                        <label
                                            htmlFor={`batchablePct-${index}`}
                                            className="text-sm text-muted-foreground"
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span> Can wait 24h %</span>
                                                <ReusedTooltip tooltipText="Share of requests that aren't user-facing and can wait up to 24 hours, like nightly jobs. Providers give batch discounts on these." />
                                            </div>
                                        </label>
                                        <Input
                                            {...register(
                                                `lines.${index}.batchablePct` as const,
                                            )}
                                            className="md:w-40 w-full"
                                            placeholder="e.g. 25"
                                            id={`batchablePct-${index}`}
                                            aria-invalid={
                                                errors.lines?.[index]
                                                    ?.batchablePct
                                                    ? true
                                                    : false
                                            }
                                        />
                                    </div>
                                </div>
                            </InnerWrapper>
                        );
                    })}
                </form>
            )}
            <div className="flex space-x-2 items-center">
                {fields.length > 0 && (
                    <>
                        <Button type="submit" form="task-multi-input">
                            Calculate savings
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
                            form="task-multi-input"
                            onClick={handleRemoveAll}
                        >
                            <Trash /> Remove all
                        </Button>
                    </>
                )}
                <Button
                    variant="secondary"
                    type="button"
                    onClick={handleNewLine}
                >
                    <Plus /> Add a line
                </Button>
            </div>
        </>
    );
};

export default DynamicForm;
