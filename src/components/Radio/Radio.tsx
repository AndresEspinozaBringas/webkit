import React, {
  forwardRef,
  createContext,
  useContext,
  useState,
  useRef,
  useId,
} from 'react';
import { cn } from '../../utils/cn';
import styles from './Radio.module.css';

// ============================================================================
// Types
// ============================================================================

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Opciones disponibles */
  options: RadioOption[];
  /** Valor seleccionado (controlled) */
  value?: string;
  /** Valor inicial (uncontrolled) */
  defaultValue?: string;
  /** Callback de cambio */
  onChange?: (value: string) => void;
  /** Nombre del grupo */
  name: string;
  /** Orientación @default 'vertical' */
  orientation?: 'horizontal' | 'vertical';
  /** Estado deshabilitado */
  disabled?: boolean;
  /** Clases adicionales */
  className?: string;
}

export interface RadioProps {
  /** Valor del radio */
  value: string;
  /** Etiqueta del radio */
  label: string;
  /** Estado deshabilitado */
  disabled?: boolean;
  /** Clases adicionales */
  className?: string;
}

// ============================================================================
// Context
// ============================================================================

interface RadioGroupContextValue {
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  orientation: 'horizontal' | 'vertical';
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

function useRadioGroupContext() {
  const context = useContext(RadioGroupContext);
  if (!context) {
    throw new Error('Radio must be used within RadioGroup');
  }
  return context;
}


// ============================================================================
// RadioGroup Component
// ============================================================================

/**
 * RadioGroup - Grupo de opciones de selección única
 *
 * @example
 * ```tsx
 * <RadioGroup
 *   name="plan"
 *   options={[
 *     { value: 'free', label: 'Plan Gratuito' },
 *     { value: 'pro', label: 'Plan Pro' },
 *   ]}
 *   value={selectedPlan}
 *   onChange={setSelectedPlan}
 * />
 * ```
 */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup(
    {
      options,
      value: controlledValue,
      defaultValue = '',
      onChange,
      name,
      orientation = 'vertical',
      disabled = false,
      className,
    },
    ref
  ) {
    const groupRef = useRef<HTMLDivElement>(null);
    const combinedRef = (ref as React.RefObject<HTMLDivElement>) || groupRef;

    // Determine if controlled or uncontrolled
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = useState(defaultValue);
    const value = isControlled ? controlledValue : internalValue;

    const handleChange = (newValue: string) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
    };

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
      const enabledOptions = options.filter((opt) => !opt.disabled && !disabled);
      if (enabledOptions.length === 0) return;

      const currentIndex = enabledOptions.findIndex((opt) => opt.value === value);
      let nextIndex = currentIndex;

      const isHorizontal = orientation === 'horizontal';
      const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
      const prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';

      switch (e.key) {
        case nextKey:
        case (isHorizontal ? 'ArrowDown' : 'ArrowRight'):
          e.preventDefault();
          nextIndex = currentIndex < enabledOptions.length - 1 ? currentIndex + 1 : 0;
          break;
        case prevKey:
        case (isHorizontal ? 'ArrowUp' : 'ArrowLeft'):
          e.preventDefault();
          nextIndex = currentIndex > 0 ? currentIndex - 1 : enabledOptions.length - 1;
          break;
        default:
          return;
      }

      const nextOption = enabledOptions[nextIndex];
      if (nextOption) {
        handleChange(nextOption.value);
        // Focus the radio button
        const radioInput = combinedRef.current?.querySelector(
          `input[value="${nextOption.value}"]`
        ) as HTMLInputElement;
        radioInput?.focus();
      }
    };

    return (
      <RadioGroupContext.Provider
        value={{ name, value, onChange: handleChange, disabled, orientation }}
      >
        <div
          ref={combinedRef}
          role="radiogroup"
          aria-orientation={orientation}
          className={cn(
            styles.group,
            styles[orientation],
            disabled && styles.disabled,
            className
          )}
          onKeyDown={handleKeyDown}
        >
          {options.map((option) => (
            <Radio
              key={option.value}
              value={option.value}
              label={option.label}
              disabled={option.disabled}
            />
          ))}
        </div>
      </RadioGroupContext.Provider>
    );
  }
);

// ============================================================================
// Radio Component
// ============================================================================

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, label, disabled: optionDisabled = false, className },
  ref
) {
  const { name, value: selectedValue, onChange, disabled: groupDisabled } =
    useRadioGroupContext();
  const id = useId();

  const isDisabled = groupDisabled || optionDisabled;
  const isChecked = selectedValue === value;

  const handleChange = () => {
    if (!isDisabled) {
      onChange(value);
    }
  };

  return (
    <label
      className={cn(styles.container, isDisabled && styles.disabled, className)}
      htmlFor={id}
    >
      <span className={styles.radioWrapper}>
        <input
          ref={ref}
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={isChecked}
          onChange={handleChange}
          disabled={isDisabled}
          role="radio"
          aria-checked={isChecked}
          className={styles.input}
        />
        <span
          className={cn(styles.radio, isChecked && styles.checked)}
          aria-hidden="true"
        >
          {isChecked && <span className={styles.dot} />}
        </span>
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  );
});
