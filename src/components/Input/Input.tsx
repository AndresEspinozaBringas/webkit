import { forwardRef, useId } from 'react';
import { cn } from '@/utils';
import styles from './Input.module.css';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Tipo de input @default 'text' */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  /** Etiqueta del campo */
  label?: string;
  /** Texto de ayuda */
  helperText?: string;
  /** Mensaje de error */
  errorMessage?: string;
  /** Estado de error */
  error?: boolean;
  /** Estado de éxito */
  success?: boolean;
  /** Icono izquierdo */
  leftIcon?: React.ReactNode;
  /** Icono derecho */
  rightIcon?: React.ReactNode;
  /** Ancho completo @default true */
  fullWidth?: boolean;
  /** Clases adicionales para el contenedor */
  className?: string;
}

/**
 * Input - Campo de entrada de texto con validación y feedback visual
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      label,
      helperText,
      errorMessage,
      error = false,
      success = false,
      disabled = false,
      leftIcon,
      rightIcon,
      fullWidth = true,
      className,
      id: providedId,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const showError = error && errorMessage;
    const describedBy = showError ? errorId : helperText ? helperId : undefined;

    return (
      <div
        className={cn(
          styles.container,
          fullWidth && styles['container--fullWidth'],
          className
        )}
      >
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
            {props.required && <span className={styles.required}>*</span>}
          </label>
        )}

        <div className={styles.inputWrapper}>
          {leftIcon && <span className={styles.iconLeft}>{leftIcon}</span>}
          
          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            aria-invalid={error}
            aria-describedby={describedBy}
            className={cn(
              styles.input,
              error && styles['input--error'],
              success && styles['input--success'],
              disabled && styles['input--disabled'],
              leftIcon && styles['input--withLeftIcon'],
              rightIcon && styles['input--withRightIcon']
            )}
            {...props}
          />
          
          {rightIcon && <span className={styles.iconRight}>{rightIcon}</span>}
        </div>

        {showError && (
          <span id={errorId} className={styles.errorMessage} role="alert">
            {errorMessage}
          </span>
        )}

        {!showError && helperText && (
          <span id={helperId} className={styles.helperText}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
