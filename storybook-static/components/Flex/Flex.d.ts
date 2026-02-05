import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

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
export declare const Flex: React.ForwardRefExoticComponent<FlexProps & React.RefAttributes<HTMLDivElement>>;
export declare const Stack: React.ForwardRefExoticComponent<StackProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Flex.d.ts.map