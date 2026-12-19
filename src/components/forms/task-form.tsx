'use client';

import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    taskInputType,
    taskInputValidator,
} from '@/schemas/task-input-zod-validator';
import { cn } from 'cn';
import { useCallback } from 'react';
import { Loader } from 'lucide-react';
import { callIntake } from '@/services/call-intake';
import toast from 'react-hot-toast';
import { useWorkload } from '@/store/user-workload-store';

const TaskForm = () => {
    const setLine = useWorkload((s) => s.setLine);

    const {
        handleSubmit,
        control,
        register,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(taskInputValidator),
        defaultValues: {
            task: '',
        },
        mode: 'onChange',
    });

    const inputLength = useWatch({
        control,
        name: 'task',
    }).trim().length;

    const onSubmit = useCallback(
        async (input: taskInputType) => {
            const controller = new AbortController();

            const result = await callIntake({
                task: input.task,
                signal: controller.signal,
            });

            if (!result.success) {
                toast.error(result.error.message);
                return;
            }

            setLine(result.data.lines);
            reset();
        },
        [reset, setLine],
    );

    return (
        <form
            className="flex flex-col space-y-4"
            onSubmit={handleSubmit(onSubmit)}
        >
            <div className="flex flex-col space-y-1">
                <h1 className="text-xl font-semibold">
                    See how much your LLM bill could shrink
                </h1>
                <p className="text-muted-foreground text-sm">
                    Describe your setup in your own words. No login needed.
                </p>
            </div>
            <label htmlFor="task" className="sr-only">
                Description
            </label>
            <div className="relative overflow-hidden p-0.5">
                <Textarea
                    id="task"
                    placeholder="Support bot on GPT-4o, about 40k chats a month, long system prompt, plus a nightly job that tags 200k tickets."
                    {...register('task')}
                    aria-invalid={errors.task ? true : false}
                    className="pb-6 h-20"
                />
                <span
                    className={cn(
                        'text-sm text-muted-foreground absolute bottom-1 right-2',
                        inputLength > 1000 && 'text-destructive',
                    )}
                >
                    {inputLength}/1000
                </span>
            </div>

            {errors.task && (
                <span className="text-sm text-destructive">
                    {errors.task.message}
                </span>
            )}
            <div className="flex space-x-2 items-center">
                <Button className="w-fit" type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader className="animate-spin" />} Fill
                    in the form
                </Button>
                <span className="text-sm text-muted-foreground">
                    or enter the numbers yourself
                </span>
            </div>
        </form>
    );
};

export default TaskForm;
