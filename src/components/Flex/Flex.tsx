import React, { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import styles from './Flex.module.css';

export interface FlexProps {
  children: React.ReactNode;
  /** Dirección @default 'row' */
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  /** Justificación @default 'start' */
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';
  /** Alineación @default 'stretch' */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  /** Espacio entre elementos */
  gap?: 0 | 1 | 2 | 3 | 4 | 6 | 8;
  /** Permitir wrap */
  wrap?: boolean;
  /** Clases adicionales */
  className?: string;
}

export interface StackProps extends Omit<FlexProps, 'direction'> {
  /** Alias para gap */
  spacing?: 0 | 1 | 2 | 3 | 4 | 6 | 8;
}

export const Flex = forwardRef<HTMLDivElement, FlexProps>(function Flex(
  {
    children,
    direction = 'row',
    justify = 'start',
    align = 'stretch',
    gap,
    wrap = false,
    className,
  },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        styles.flex,
        styles[`direction-${direction}`],
        styles[`justify-${justify}`],
        styles[`align-${align}`],
        gap !== undefined && styles[`gap-${gap}`],
        wrap && styles.wrap,
        className
      )}
    >
      {children}
    </div>
  );
});

export const Stack = forwardRef<HTMLDivElement, StackProps>(function Stack(
  { children, justify, align, spacing, wrap, className, ...props },
  ref
) {
  return (
    <Flex
      ref={ref}
      direction="column"
      justify={justify}
      align={align}
      gap={spacing}
      wrap={wrap}
      className={className}
      {...props}
    >
      {children}
    </Flex>
  );
});
