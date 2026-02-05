import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface DatePickerProps {
    value?: Date | [Date, Date] | Date[];
    onChange?: (value: Date | [Date, Date] | Date[]) => void;
    mode?: 'single' | 'range' | 'multiple';
    format?: string;
    minDate?: Date;
    maxDate?: Date;
    disabledDates?: Date[];
    disabledDaysOfWeek?: number[];
    placeholder?: string;
    disabled?: boolean;
    className?: string;
}
/**
 * DatePicker component - date selection with calendar
 *
 * @example
 * ```tsx
 * <DatePicker
 *   value={date}
 *   onChange={setDate}
 *   mode="single"
 * />
 * ```
 */
export declare const DatePicker: React.ForwardRefExoticComponent<DatePickerProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=DatePicker.d.ts.map