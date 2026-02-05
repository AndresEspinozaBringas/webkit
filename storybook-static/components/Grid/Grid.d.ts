import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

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
export declare const Grid: React.ForwardRefExoticComponent<GridProps & React.RefAttributes<HTMLDivElement>>;
export declare const GridItem: React.ForwardRefExoticComponent<GridItemProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Grid.d.ts.map