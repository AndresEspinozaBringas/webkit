import React, { forwardRef, useId, useState } from 'react';
import { cn } from '../../utils/cn';
import styles from './Switch.module.css';

export interface SwitchProps {
  /** Estado checked (controlled) */
  checked?: boolean;
  /** Estado inicial (uncontrolled) */
  defaultChecked?: boolean;
  /** Callback de cambio */
  onChange?: (checked: boolean) => void;
  /** Estado deshabilitado */
  disabled?: boolean;
  /** Etiqueta del switch */
  label?: string;
  /** Tamaño @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Clases adicionales */
  className?: string;
}

/**
 * Switch - Componente de toggle on/off
 *
 * @example
 * ```tsx
 * // Uncontrolled
 * <Switch label="Notificaciones" defaultChecked />
 *
 * // Controlled
 * <Switch
 *   label="Modo oscuro"
 *   checked={isDarkMode}
 *   onChange={setIsDarkMode}
 * />
 * ```
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    checked: controlledChecked,
    defaultChecked = false,
    onChange,
    disabled = false,
    label,
    size = 'md',
    className,
  },
  ref
) {
  const id = useId();

  // Determine if controlled or uncontrolled
  const isControlled = controlledChecked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = isControlled ? controlledChecked : internalChecked;

  const handleClick = () => {
    if (disabled) return;

    const newChecked = !checked;

    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    onChange?.(newChecked);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div className={cn(styles.container, disabled && styles.disabled, className)}>
      <button
        ref={ref}
        type="button"
        role="switch"
        id={id}
        aria-checked={checked}
        aria-label={label || 'Toggle'}
        disabled={disabled}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          styles.switch,
          styles[size],
          checked && styles.checked
        )}
      >
        <span className={styles.thumb} aria-hidden="true" />
      </button>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
    </div>
  );
});
