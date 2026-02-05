import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface SelectOption {
    /** Valor de la opción */
    value: string | number;
    /** Texto a mostrar */
    label: string;
    /** Opción deshabilitada */
    disabled?: boolean;
    /** Icono opcional */
    icon?: React.ReactNode;
}
export interface SelectProps {
    /** Opciones disponibles */
    options: SelectOption[];
    /** Valor seleccionado (controlled) */
    value?: string | number;
    /** Valor inicial (uncontrolled) */
    defaultValue?: string | number;
    /** Callback de cambio */
    onChange?: (value: string | number) => void;
    /** Etiqueta del campo */
    label?: string;
    /** Placeholder cuando no hay selección */
    placeholder?: string;
    /** Texto de ayuda */
    helperText?: string;
    /** Mensaje de error */
    errorMessage?: string;
    /** Estado de error */
    error?: boolean;
    /** Estado deshabilitado */
    disabled?: boolean;
    /** Campo requerido */
    required?: boolean;
    /** Permitir limpiar selección */
    clearable?: boolean;
    /** Ancho completo @default true */
    fullWidth?: boolean;
    /** Clases adicionales */
    className?: string;
    /** ID del elemento */
    id?: string;
    /** Nombre del campo */
    name?: string;
}
/**
 * Select - Componente dropdown para selección de opciones
 */
export declare const Select: React.FC<SelectProps>;
//# sourceMappingURL=Select.d.ts.map