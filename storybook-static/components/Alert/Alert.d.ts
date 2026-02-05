import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface AlertProps {
    /** Contenido del alert */
    children: React.ReactNode;
    /** Tipo de alert @default 'info' */
    type?: 'success' | 'warning' | 'error' | 'info';
    /** Variante visual @default 'soft' */
    variant?: 'filled' | 'outlined' | 'soft';
    /** Icono (true=auto, false=none, ReactNode=custom) */
    icon?: boolean | React.ReactNode;
    /** Alert cerrable */
    closable?: boolean;
    /** Callback al cerrar */
    onClose?: () => void;
    /** Clases adicionales */
    className?: string;
}
export interface AlertTitleProps {
    children: React.ReactNode;
    className?: string;
}
export interface AlertDescriptionProps {
    children: React.ReactNode;
    className?: string;
}
export declare const Alert: React.ForwardRefExoticComponent<AlertProps & React.RefAttributes<HTMLDivElement>>;
export declare const AlertTitle: React.ForwardRefExoticComponent<AlertTitleProps & React.RefAttributes<HTMLDivElement>>;
export declare const AlertDescription: React.ForwardRefExoticComponent<AlertDescriptionProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Alert.d.ts.map