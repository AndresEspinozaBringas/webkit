import { forwardRef } from 'react';
import { cn } from '@/utils';
import styles from './Typography.module.css';

/* ============================================
   Heading Component
   ============================================ */

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Contenido del heading */
  children: React.ReactNode;
  /** Nivel semántico (h1-h6) */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /** Tamaño visual (puede diferir del nivel) */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  /** Peso de fuente @default 'bold' */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  /** Color del texto @default 'default' */
  color?: 'default' | 'muted' | 'primary' | 'secondary';
  /** Alineación @default 'left' */
  align?: 'left' | 'center' | 'right';
  /** Clases adicionales */
  className?: string;
}

/**
 * Heading - Componente para títulos con semántica correcta
 */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      children,
      level,
      size,
      weight = 'bold',
      color = 'default',
      align = 'left',
      className,
      ...props
    },
    ref
  ) => {
    const Tag = `h${level}` as const;
    const visualSize = size || getDefaultSize(level);

    return (
      <Tag
        ref={ref}
        className={cn(
          styles.heading,
          styles[`heading--${visualSize}`],
          styles[`weight--${weight}`],
          styles[`color--${color}`],
          styles[`align--${align}`],
          className
        )}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Heading.displayName = 'Heading';

// Map level to default size
function getDefaultSize(level: number): HeadingProps['size'] {
  const sizeMap: Record<number, HeadingProps['size']> = {
    1: '3xl',
    2: '2xl',
    3: 'xl',
    4: 'lg',
    5: 'md',
    6: 'sm',
  };
  return sizeMap[level] || 'md';
}

/* ============================================
   Text Component
   ============================================ */

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Contenido del texto */
  children: React.ReactNode;
  /** Tamaño @default 'base' */
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  /** Peso @default 'normal' */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  /** Color @default 'default' */
  color?: 'default' | 'muted' | 'primary' | 'secondary';
  /** Alineación @default 'left' */
  align?: 'left' | 'center' | 'right';
  /** Elemento HTML a renderizar @default 'p' */
  as?: 'p' | 'span' | 'div';
  /** Clases adicionales */
  className?: string;
}

/**
 * Text - Componente para texto de párrafo
 */
export const Text = forwardRef<HTMLParagraphElement, TextProps>(
  (
    {
      children,
      size = 'base',
      weight = 'normal',
      color = 'default',
      align = 'left',
      as: Tag = 'p',
      className,
      ...props
    },
    ref
  ) => {
    return (
      <Tag
        ref={ref as React.Ref<HTMLParagraphElement>}
        className={cn(
          styles.text,
          styles[`text--${size}`],
          styles[`weight--${weight}`],
          styles[`color--${color}`],
          styles[`align--${align}`],
          className
        )}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Text.displayName = 'Text';

/* ============================================
   Label Component
   ============================================ */

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /** Contenido del label */
  children: React.ReactNode;
  /** Campo requerido */
  required?: boolean;
  /** Clases adicionales */
  className?: string;
}

/**
 * Label - Componente para etiquetas de formulario
 */
export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ children, required = false, className, ...props }, ref) => {
    return (
      <label ref={ref} className={cn(styles.label, className)} {...props}>
        {children}
        {required && <span className={styles.required}>*</span>}
      </label>
    );
  }
);

Label.displayName = 'Label';
