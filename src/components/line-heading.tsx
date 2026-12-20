import { UserWorkloadInput } from '@/schemas/user-workload-validator';
import { useFormContext, useWatch } from 'react-hook-form';

interface LineHeadingProps {
    index: number;
    id: string;
}

const LineHeading = ({ index, id }: LineHeadingProps) => {
    const { control } = useFormContext<UserWorkloadInput>();

    const label = useWatch({ control, name: `lines.${index}.label.value` });

    return (
        <h3 id={id} className="text-base font-medium">
            <span className="text-muted-foreground">Line {index + 1}</span>
            {label?.trim() && <span>: {label}</span>}
        </h3>
    );
};

export default LineHeading;
