'use client';

import { useStoreHydration } from '@/hooks/use-store';
import {
    UserWorkloadInput,
    UserWorkloadOutput,
    userWorkloadValidator,
} from '@/schemas/user-workload-validator';
import { useWorkload } from '@/store/user-workload-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { Loader, Plus, Trash } from 'lucide-react';
import { useCallback, useMemo } from 'react';
import { Button } from '../ui/button';
import InnerWrapper from '../inner-wrapper';
import DynamicFormSkeleton from '../skeleton/dynamic-form-skeleton';
import SelectField from '../select-field';
import { PROVIDER_SELECT_OPTIONS } from '@/constants/provider-select-options';
import { TASK_SELECT_OPTIONS } from '@/constants/task-select-options';
import { QUALITY_SELECT_OPTIONS } from '@/constants/quailty-select-options';
import { emptyLine, normalizeLine } from '@/lib/empty-line';
import InputField from '../input-fields';
import LineHeading from '../line-heading';
import ModelSelectField from '../model-select-field';
import { callCalculator } from '@/services/call-intake';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const DynamicForm = () => {
    const store = useStoreHydration();
    const router = useRouter();

    const lines = useWorkload((s) => s.lines);
    const removeLine = useWorkload((s) => s.removeLine);
    const reset = useWorkload((s) => s.reset);
    const addLine = useWorkload((s) => s.addLine);

    const values = useMemo(
        () => ({ lines: (lines ?? []).map(normalizeLine) }),
        [lines],
    );
    const methods = useForm<UserWorkloadInput, unknown, UserWorkloadOutput>({
        resolver: zodResolver(userWorkloadValidator),
        values,
    });

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = methods;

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
        const line = emptyLine();
        append(line);
        addLine(line);
    }, [addLine, append]);

    const handleRemoveAll = () => {
        reset();
        remove();
    };

    const onSubmit = async (value: UserWorkloadOutput) => {
        const result = await callCalculator({ lines: value });

        if (!result.success) {
            toast.error(result.error.message);
            return;
        }

        router.push(`report/${result.data}`);
    };

    if (!store) return <DynamicFormSkeleton />;

    return (
        <FormProvider {...methods}>
            {fields.length > 0 && (
                <form
                    className="flex flex-col space-y-2"
                    onSubmit={handleSubmit(onSubmit)}
                    id="task-multi-input"
                >
                    <div className="flex flex-col">
                        <h2
                            id="workload-heading"
                            className="text-lg font-semibold"
                        >
                            Your workloads
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Check each line. Green is stated by you, amber is
                            our guess, red is missing.
                        </p>
                    </div>
                    {fields.map((field, index) => (
                        <InnerWrapper
                            key={field.id}
                            className="flex flex-col space-y-2"
                        >
                            <div className="flex justify-between items-center">
                                <LineHeading
                                    index={index}
                                    id={`line-heading-${index}`}
                                />
                                <button
                                    type="button"
                                    aria-label={`Remove line ${index + 1}`}
                                    className="text-muted-foreground md:size-9 size-12 flex items-center justify-center cursor-pointer hover:bg-muted rounded-md"
                                    onClick={() => handleRemoveLine(index)}
                                >
                                    <Trash className="size-4" />
                                </button>
                            </div>

                            <div className="flex flex-col md:flex-wrap md:flex-row space-x-2 space-y-3">
                                <InputField
                                    index={index}
                                    field="label"
                                    labelText="Label"
                                    hint="A short name to tell this workload apart from your other lines, like 'Support bot' or 'Nightly tagging'."
                                    placeholder="e.g. Support bot"
                                />
                                <SelectField
                                    index={index}
                                    field="provider"
                                    labelText="Provider"
                                    hint="The company whose API you call today."
                                    placeholder="Select provider"
                                    options={PROVIDER_SELECT_OPTIONS}
                                />
                                <ModelSelectField index={index} />
                                <SelectField
                                    index={index}
                                    field="task"
                                    labelText="Task type"
                                    hint="What this workload does. We use it to decide which cheaper models are good enough."
                                    placeholder="Select task"
                                    options={TASK_SELECT_OPTIONS}
                                />
                                <SelectField
                                    index={index}
                                    field="quality"
                                    labelText="Quality needed"
                                    hint={`How much quality you can give up. "Must stay frontier" only compares top-tier models.`}
                                    placeholder="Select quality"
                                    options={QUALITY_SELECT_OPTIONS}
                                />
                                <InputField
                                    index={index}
                                    field="requestPerMonths"
                                    labelText="Requests / month"
                                    hint="Total API calls this workload makes in a month."
                                    placeholder="e.g. 40000"
                                    type="number"
                                />
                                <InputField
                                    index={index}
                                    field="inputToken"
                                    labelText="Input tokens"
                                    hint="Average input tokens in one request, including the system prompt and any documents."
                                    placeholder="e.g. 3000"
                                    type="number"
                                />
                                <InputField
                                    index={index}
                                    field="outputToken"
                                    labelText="Output tokens"
                                    hint="Average tokens in one response. Roughly 4 characters is 1 token."
                                    placeholder="e.g. 400"
                                    type="number"
                                />
                                <InputField
                                    index={index}
                                    field="repeatedPrefixPct"
                                    labelText="Reused input %"
                                    hint="Share of your input that's identical every request, like a system prompt. Providers charge much less for cached text. Not sure? Try 50."
                                    placeholder="e.g. 60"
                                    type="number"
                                />
                                <InputField
                                    index={index}
                                    field="batchablePct"
                                    labelText="Can wait 24h %"
                                    hint="Share of requests that aren't user-facing and can wait up to 24 hours, like nightly jobs. Providers give batch discounts on these."
                                    placeholder="e.g. 25"
                                    type="number"
                                />
                            </div>
                        </InnerWrapper>
                    ))}
                </form>
            )}

            <div className="flex space-x-2 items-center">
                {fields.length > 0 && (
                    <>
                        <Button type="submit" form="task-multi-input">
                            {isSubmitting && (
                                <Loader className="animate-spin" />
                            )}{' '}
                            Calculate savings
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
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
        </FormProvider>
    );
};

export default DynamicForm;
