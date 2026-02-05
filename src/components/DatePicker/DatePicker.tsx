import React, { useState, useRef, useEffect, useCallback, useImperativeHandle } from 'react';
import { createPortal } from 'react-dom';
import { format, parse, isValid, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import styles from './DatePicker.module.css';
import { cn } from '../../utils/cn';
import { Input } from '../Input';
import { Button } from '../Button';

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
export const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps>(
  (
    {
      value,
      onChange,
      mode = 'single',
      format: dateFormat = 'yyyy-MM-dd',
      minDate,
      maxDate,
      disabledDates = [],
      disabledDaysOfWeek = [],
      placeholder = 'Select date...',
      disabled = false,
      className,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [viewDate, setViewDate] = useState(new Date());
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Expose container ref
    useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

    // Compute input value from value prop
    const inputValue = React.useMemo(() => {
      if (value) {
        if (Array.isArray(value)) {
          if (mode === 'range' && value.length === 2) {
            return `${format(value[0], dateFormat)} - ${format(value[1], dateFormat)}`;
          } else if (mode === 'multiple' && value.length > 0) {
            return value.map((d) => format(d, dateFormat)).join(', ');
          }
        } else if (value instanceof Date) {
          return format(value, dateFormat);
        }
      }
      return '';
    }, [value, dateFormat, mode]);

    // Check if date is disabled
    const isDateDisabled = useCallback(
      (date: Date) => {
        if (minDate && date < minDate) return true;
        if (maxDate && date > maxDate) return true;
        if (disabledDaysOfWeek.includes(date.getDay())) return true;
        if (disabledDates.some((d) => isSameDay(d, date))) return true;
        return false;
      },
      [minDate, maxDate, disabledDaysOfWeek, disabledDates]
    );

    // Handle date selection
    const handleSelectDate = useCallback(
      (date: Date) => {
        if (isDateDisabled(date)) return;

        if (mode === 'single') {
          // Create a new Date object to ensure it's a fresh instance
          const newDate = new Date(date);
          onChange?.(newDate);
          setIsOpen(false);
        } else if (mode === 'range') {
          const currentValue = Array.isArray(value) ? value : [];
          if (currentValue.length === 0) {
            onChange?.([new Date(date)]);
          } else if (currentValue.length === 1) {
            const [start] = currentValue;
            const [start_date, end_date] = date < start ? [new Date(date), new Date(start)] : [new Date(start), new Date(date)];
            onChange?.([start_date, end_date]);
            setIsOpen(false);
          } else {
            onChange?.([new Date(date)]);
          }
        } else if (mode === 'multiple') {
          const currentValue = Array.isArray(value) ? value : [];
          const isSelected = currentValue.some((d) => isSameDay(d, date));
          if (isSelected) {
            const newValue = currentValue.filter((d) => !isSameDay(d, date));
            onChange?.(newValue);
          } else {
            const newValue = [...currentValue, new Date(date)];
            onChange?.(newValue);
          }
        }
      },
      [mode, value, onChange, isDateDisabled]
    );

    // Handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;

      if (!val) {
        if (mode === 'single') {
          onChange?.(undefined as any);
        } else {
          onChange?.([]);
        }
        return;
      }

      try {
        const parsed = parse(val, dateFormat, new Date());
        if (isValid(parsed)) {
          handleSelectDate(parsed);
        }
      } catch {
        // Invalid date format
      }
    };

    // Handle click outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Get calendar days
    const days = eachDayOfInterval({
      start: startOfMonth(viewDate),
      end: endOfMonth(viewDate),
    });

    // Get selected dates
    const selectedDates = Array.isArray(value) ? value : value ? [value] : [];

    return (
      <div
        ref={containerRef}
        className={cn(styles.container, className)}
      >
        <Input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => !disabled && setIsOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={false}
        />

        {isOpen &&
          createPortal(
            <div
              className={styles.calendar}
              style={{
                top: inputRef.current
                  ? inputRef.current.getBoundingClientRect().bottom + window.scrollY
                  : 0,
                left: inputRef.current
                  ? inputRef.current.getBoundingClientRect().left + window.scrollX
                  : 0,
                width: inputRef.current?.offsetWidth,
              }}
            >
              <div className={styles.header}>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setViewDate(subMonths(viewDate, 1))}
                >
                  ←
                </Button>
                <span className={styles.monthYear}>
                  {format(viewDate, 'MMMM yyyy')}
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setViewDate(addMonths(viewDate, 1))}
                >
                  →
                </Button>
              </div>

              <div className={styles.weekdays}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className={styles.weekday}>
                    {day}
                  </div>
                ))}
              </div>

              <div className={styles.days}>
                {days.map((day) => {
                  const isDisabled = isDateDisabled(day);
                  const isSelected = selectedDates.some((d) => isSameDay(d, day));
                  const isCurrentMonth = isSameMonth(day, viewDate);

                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      className={cn(styles.day, {
                        [styles.disabled]: isDisabled,
                        [styles.selected]: isSelected,
                        [styles.otherMonth]: !isCurrentMonth,
                      })}
                      onClick={() => handleSelectDate(day)}
                      disabled={isDisabled}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>,
            document.body
          )}
      </div>
    );
  }
);

DatePicker.displayName = 'DatePicker';
