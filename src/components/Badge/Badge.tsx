import React, { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import styles from './Badge.module.css';

export interface BadgeProps {
  /** Contenido del badge */
  children?: React.ReactNode;
  /** Variante visual @default 'solid' */
  variant?: 'solid' | 'outline' | 'soft';
  /** Color @default 'primary' */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  /** Tamaño @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Renderizar como dot */
  dot?: boolean;
  /** Valor máximo para números */
  max?: number;
  /** Mostrar cuando es cero @default false */
  showZero?: boolean;
  /** Badge removible */
  removable?: boolean;
  /** Callback al remover */
  onRemove?: () => void;
  /** Clases adicionales */
  className?: string;
}

/**
 * Badge - Componente para mostrar etiquetas, contadores o estados
 *
 * @example
 * ```tsx
 * <Badge>Nuevo</Badge>
 * <Badge color="success">Activo</Badge>
 * <Badge variant="outline" color="error">Error</Badge>
 * <Badge dot color="success" />
 * <Badge max={99}>{150}</Badge>
 * ```
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    children,
    variant = 'solid',
    color = 'primary',
    size = 'md',
    dot = false,
    max,
    showZero = false,
    removable = false,
    onRemove,
    className,
  },
  ref
) {
  // Handle numeric children with max
  let displayContent = children;
  
  if (typeof children === 'number') {
    // Don't show if zero and showZero is false
    if (children === 0 && !showZero) {
      return null;
    }
    
    // Apply max limit
    if (max !== undefined && children > max) {
      displayContent = `${max}+`;
    }
  }

  // Dot badge
  if (dot) {
    return (
      <span
        ref={ref}
        className={cn(
          styles.badge,
          styles.dot,
          styles[variant],
          styles[color],
          className
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      ref={ref}
      className={cn(
        styles.badge,
        styles[variant],
        styles[color],
        styles[size],
        className
      )}
    >
      {displayContent}
      {removable && (
        <button
          type="button"
          onClick={onRemove}
          className={styles.removeButton}
          aria-label="Remover"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M9 3L3 9M3 3L9 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
});
