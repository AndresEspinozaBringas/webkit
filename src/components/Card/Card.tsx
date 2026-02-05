import { forwardRef } from 'react';
import { cn } from '@/utils';
import styles from './Card.module.css';

/* ============================================
   Card Component
   ============================================ */

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Contenido del card */
  children: React.ReactNode;
  /** Variante visual @default 'elevated' */
  variant?: 'elevated' | 'outlined' | 'flat';
  /** Card clickeable */
  clickable?: boolean;
  /** Clases adicionales */
  className?: string;
}

/**
 * Card - Contenedor versátil para agrupar información relacionada
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant = 'elevated',
      clickable = false,
      className,
      onClick,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        role={clickable ? 'button' : undefined}
        tabIndex={clickable ? 0 : undefined}
        className={cn(
          styles.card,
          styles[`card--${variant}`],
          clickable && styles['card--clickable'],
          className
        )}
        onClick={onClick}
        onKeyDown={clickable ? (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
          }
        } : undefined}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/* ============================================
   CardHeader Component
   ============================================ */

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Contenido del header */
  children: React.ReactNode;
  /** Avatar o imagen */
  avatar?: React.ReactNode;
  /** Acción (botón, menú) */
  action?: React.ReactNode;
  /** Clases adicionales */
  className?: string;
}

/**
 * CardHeader - Encabezado del card con soporte para avatar y acciones
 */
export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ children, avatar, action, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn(styles.header, className)} {...props}>
        {avatar && <div className={styles.avatar}>{avatar}</div>}
        <div className={styles.headerContent}>{children}</div>
        {action && <div className={styles.action}>{action}</div>}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

/* ============================================
   CardBody Component
   ============================================ */

export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Contenido del body */
  children: React.ReactNode;
  /** Clases adicionales */
  className?: string;
}

/**
 * CardBody - Contenido principal del card
 */
export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn(styles.body, className)} {...props}>
        {children}
      </div>
    );
  }
);

CardBody.displayName = 'CardBody';

/* ============================================
   CardFooter Component
   ============================================ */

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Contenido del footer */
  children: React.ReactNode;
  /** Alineación del contenido @default 'left' */
  align?: 'left' | 'center' | 'right' | 'space-between';
  /** Clases adicionales */
  className?: string;
}

/**
 * CardFooter - Pie del card con acciones
 */
export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, align = 'left', className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(styles.footer, styles[`footer--${align}`], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = 'CardFooter';
