import { OptionType } from '@/types/option-type';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from './ui/select';

interface SelectInputProps {
    options: OptionType[];
    value?: string;
    onChange: (value: string) => void;
    placeholder: string;
    selectId: string;
    ariaInvalid?: boolean;
}

const SelectInput = ({
    onChange,
    options,
    value,
    placeholder,
    selectId,
    ariaInvalid,
}: SelectInputProps) => {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger
                className="w-full"
                id={selectId}
                aria-invalid={ariaInvalid}
            >
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {options.map((option) => (
                        <SelectItem value={option.value} key={option.label}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
};

export default SelectInput;
