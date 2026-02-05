import React, { forwardRef, useId, useEffect, useRef, useState } from 'react';
import { cn } from '../../utils/cn';
import styles from './Checkbox.module.css';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  /** Estado checked (controlled) */
  checked?: boolean;
  /** Estado inicial (uncontrolled) */
  defaultChecked?: boolean;
  /** Callback de cambio */
  onChange?: (checked: boolean) => void;
  /** Estado indeterminado */
  indeterminate?: boolean;
  /** Etiqueta del checkbox */
  label?: string;
  /** Clases adicionales */
  className?: string;
}

/**
 * Checkbox - Componente de selección con soporte para estado indeterminado
 *
 * @example
 * ```tsx
 * // Uncontrolled
 * <Checkbox label="Acepto los términos" defaultChecked />
 *
 * // Controlled
 * <Checkbox
 *   label="Suscribirse"
 *   checked={isChecked}
 *   onChange={setIsChecked}
 * />
 *
 * // Indeterminate
 * <Checkbox label="Seleccionar todos" indeterminate />
 * ```
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    checked: controlledChecked,
    defaultChecked = false,
    onChange,
    indeterminate = false,
    label,
    className,
    disabled = false,
    id: providedId,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const inputRef = useRef<HTMLInputElement>(null);

  // Determine if controlled or uncontrolled
  const isControlled = controlledChecked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = isControlled ? controlledChecked : internalChecked;

  // Handle indeterminate state via ref
  useEffect(() => {
    const input = inputRef.current;
    if (input) {
      input.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  // Merge refs
  useEffect(() => {
    if (ref) {
      if (typeof ref === 'function') {
        ref(inputRef.current);
      } else {
        (ref as React.MutableRefObject<HTMLInputElement | null>).current = inputRef.current;
      }
    }
  }, [ref]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    
    const newChecked = e.target.checked;

    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    onChange?.(newChecked);
  };

  // Determine aria-checked value
  const ariaChecked = indeterminate ? 'mixed' : checked ? 'true' : 'false';

  return (
    <label
      className={cn(
        styles.container,
        disabled && styles.disabled,
        className
      )}
      htmlFor={id}
    >
      <span className={styles.checkboxWrapper}>
        <input
          ref={inputRef}
          type="checkbox"
          id={id}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          aria-checked={ariaChecked}
          className={styles.input}
          {...props}
        />
        <span
          className={cn(
            styles.checkbox,
            checked && styles.checked,
            indeterminate && styles.indeterminate
          )}
          aria-hidden="true"
        >
          {indeterminate ? (
            <svg
              className={styles.icon}
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 8H12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : checked ? (
            <svg
              className={styles.icon}
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 8L6.5 11.5L13 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
        </span>
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
});
