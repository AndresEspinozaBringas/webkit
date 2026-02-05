import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
    /** Estado checked (controlled) */
    checked?: boolean;
    /** Estado inicial (uncontrolled) */
    defaultChecked?: boolean;
    /** Callback de cambio */
    onChange?: (checked: boolean) => void;
    /** Estado indeterminado */
    indeterminate?: boolean;
    /** Etiqueta del checkbox */
    label?: string;
    /** Clases adicionales */
    className?: string;
}
/**
 * Checkbox - Componente de selección con soporte para estado indeterminado
 *
 * @example
 * ```tsx
 * // Uncontrolled
 * <Checkbox label="Acepto los términos" defaultChecked />
 *
 * // Controlled
 * <Checkbox
 *   label="Suscribirse"
 *   checked={isChecked}
 *   onChange={setIsChecked}
 * />
 *
 * // Indeterminate
 * <Checkbox label="Seleccionar todos" indeterminate />
 * ```
 */
export declare const Checkbox: React.ForwardRefExoticComponent<CheckboxProps & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=Checkbox.d.ts.map