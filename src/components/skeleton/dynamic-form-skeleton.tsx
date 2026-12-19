import React from 'react';
import InnerWrapper from '../inner-wrapper';
import { Skeleton } from '../ui/skeleton';

const DynamicFormSkeleton = () => {
    return (
        <InnerWrapper className="flex flex-col space-y-2">
            <div className="flex justify-between items-center">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="md:size-9 size-12 rounded-md" />
            </div>
            <div className="flex flex-col md:flex-wrap md:flex-row space-x-2 space-y-3">
                {Array.from({ length: 9 }).map((_, idx) => (
                    <div
                        className="flex flex-col gap-1 items-start flex-1 shrink-0 min-w-40 w-full"
                        key={idx}
                    >
                        <Skeleton className="h-2 w-10" />
                        <Skeleton className="w-full h-10" />
                    </div>
                ))}
            </div>
        </InnerWrapper>
    );
};

export default DynamicFormSkeleton;
