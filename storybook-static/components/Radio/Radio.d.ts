import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface RadioOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface RadioGroupProps {
    /** Opciones disponibles */
    options: RadioOption[];
    /** Valor seleccionado (controlled) */
    value?: string;
    /** Valor inicial (uncontrolled) */
    defaultValue?: string;
    /** Callback de cambio */
    onChange?: (value: string) => void;
    /** Nombre del grupo */
    name: string;
    /** Orientación @default 'vertical' */
    orientation?: 'horizontal' | 'vertical';
    /** Estado deshabilitado */
    disabled?: boolean;
    /** Clases adicionales */
    className?: string;
}
export interface RadioProps {
    /** Valor del radio */
    value: string;
    /** Etiqueta del radio */
    label: string;
    /** Estado deshabilitado */
    disabled?: boolean;
    /** Clases adicionales */
    className?: string;
}
/**
 * RadioGroup - Grupo de opciones de selección única
 *
 * @example
 * ```tsx
 * <RadioGroup
 *   name="plan"
 *   options={[
 *     { value: 'free', label: 'Plan Gratuito' },
 *     { value: 'pro', label: 'Plan Pro' },
 *   ]}
 *   value={selectedPlan}
 *   onChange={setSelectedPlan}
 * />
 * ```
 */
export declare const RadioGroup: React.ForwardRefExoticComponent<RadioGroupProps & React.RefAttributes<HTMLDivElement>>;
export declare const Radio: React.ForwardRefExoticComponent<RadioProps & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=Radio.d.ts.map