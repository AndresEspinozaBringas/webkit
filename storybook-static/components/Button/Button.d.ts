import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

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
/**
 * Button - Componente de botón interactivo con múltiples variantes y estados
 */
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=Button.d.ts.map