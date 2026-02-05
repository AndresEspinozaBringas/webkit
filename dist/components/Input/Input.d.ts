export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
    /** Tipo de input @default 'text' */
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
    /** Etiqueta del campo */
    label?: string;
    /** Texto de ayuda */
    helperText?: string;
    /** Mensaje de error */
    errorMessage?: string;
    /** Estado de error */
    error?: boolean;
    /** Estado de éxito */
    success?: boolean;
    /** Icono izquierdo */
    leftIcon?: React.ReactNode;
    /** Icono derecho */
    rightIcon?: React.ReactNode;
    /** Ancho completo @default true */
    fullWidth?: boolean;
    /** Clases adicionales para el contenedor */
    className?: string;
}
/**
 * Input - Campo de entrada de texto con validación y feedback visual
 */
export declare const Input: import('react').ForwardRefExoticComponent<InputProps & import('react').RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=Input.d.ts.map