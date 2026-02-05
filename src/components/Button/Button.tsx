import React, { forwardRef } from 'react';
import { cn } from '@/utils';
import styles from './Button.module.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Contenido del botón */
  children: React.ReactNode;
  /** Variante visual @default 'primary' */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** Tamaño del botón @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Estado de carga con spinner */
  loading?: boolean;
  /** Icono a la izquierda */
  leftIcon?: React.ReactNode;
  /** Icono a la derecha */
  rightIcon?: React.ReactNode;
  /** Ancho completo */
  fullWidth?: boolean;
  /** Etiqueta accesible */
  ariaLabel?: string;
}

/** Spinner SVG para estado loading */
const Spinner = () => (
  <svg
    className={styles.spinner}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="31.4 31.4"
    />
  </svg>
);

/**
 * Button - Componente de botón interactivo con múltiples variantes y estados
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      disabled = false,
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      ariaLabel,
      className,
      type = 'button',
      onClick,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (isDisabled) {
        e.preventDefault();
        return;
      }
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        aria-label={ariaLabel}
        className={cn(
          styles.button,
          styles[`button--${variant}`],
          styles[`button--${size}`],
          isDisabled && styles['button--disabled'],
          loading && styles['button--loading'],
          fullWidth && styles['button--fullWidth'],
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {loading && <Spinner />}
        {!loading && leftIcon && <span className={styles.icon}>{leftIcon}</span>}
        <span className={styles.content}>{children}</span>
        {!loading && rightIcon && <span className={styles.icon}>{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
