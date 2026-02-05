/**
 * Ruta: templates/Component.template.tsx
 * Template base para generar componentes nuevos
 * 
 * Placeholders que se reemplazan:
 * - {{ComponentName}} -> Nombre del componente (PascalCase)
 * - {{componentName}} -> Nombre del componente (lowercase)
 */

import React from 'react';
import { cn } from '@/utils';
import styles from './{{ComponentName}}.module.css';

export interface {{ComponentName}}Props {
  /**
   * Contenido del componente
   */
  children?: React.ReactNode;

  /**
   * Variante del componente
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary';

  /**
   * Tamaño del componente
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Si el componente está deshabilitado
   * @default false
   */
  disabled?: boolean;

  /**
   * ClassName adicional
   */
  className?: string;

  /**
   * Props HTML adicionales
   */
  [key: string]: unknown;
}

/**
 * {{ComponentName}} - Descripción del componente
 *
 * @example
 * ```tsx
 * <{{ComponentName}} variant="primary" size="md">
 *   Contenido
 * </{{ComponentName}}>
 * ```
 */
export function {{ComponentName}}({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
  ...props
}: {{ComponentName}}Props) {
  return (
    <div
      className={cn(
        styles.{{componentName}},
        styles[`{{componentName}}--${variant}`],
        styles[`{{componentName}}--${size}`],
        disabled && styles['{{componentName}}--disabled'],
        className
      )}
      aria-disabled={disabled}
      {...props}
    >
      {children}
    </div>
  );
}
