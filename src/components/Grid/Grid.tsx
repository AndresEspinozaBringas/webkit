import React, { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import styles from './Grid.module.css';

export interface GridProps {
  children: React.ReactNode;
  /** Número de columnas @default 1 */
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  /** Espacio entre elementos */
  gap?: 0 | 1 | 2 | 3 | 4 | 6 | 8;
  /** Columnas responsivas por breakpoint */
  responsive?: {
    sm?: 1 | 2 | 3 | 4 | 6 | 12;
    md?: 1 | 2 | 3 | 4 | 6 | 12;
    lg?: 1 | 2 | 3 | 4 | 6 | 12;
    xl?: 1 | 2 | 3 | 4 | 6 | 12;
  };
  /** Usar auto-fill */
  autoFill?: boolean;
  /** Usar auto-fit */
  autoFit?: boolean;
  /** Clases adicionales */
  className?: string;
}

export interface GridItemProps {
  children: React.ReactNode;
  /** Columnas que ocupa */
  colSpan?: 1 | 2 | 3 | 4 | 6 | 12;
  /** Filas que ocupa */
  rowSpan?: number;
  /** Clases adicionales */
  className?: string;
}

export const Grid = forwardRef<HTMLDivElement, GridProps>(function Grid(
  { children, cols = 1, gap, responsive, autoFill, autoFit, className },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        styles.grid,
        !autoFill && !autoFit && styles[`cols-${cols}`],
        autoFill && styles.autoFill,
        autoFit && styles.autoFit,
        responsive?.sm && styles[`sm-cols-${responsive.sm}`],
        responsive?.md && styles[`md-cols-${responsive.md}`],
        responsive?.lg && styles[`lg-cols-${responsive.lg}`],
        responsive?.xl && styles[`xl-cols-${responsive.xl}`],
        gap !== undefined && styles[`gap-${gap}`],
        className
      )}
    >
      {children}
    </div>
  );
});

export const GridItem = forwardRef<HTMLDivElement, GridItemProps>(function GridItem(
  { children, colSpan, rowSpan, className },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        styles.item,
        colSpan !== undefined && styles[`col-span-${colSpan}`],
        rowSpan !== undefined && styles[`row-span-${rowSpan}`],
        className
      )}
    >
      {children}
    </div>
  );
});
