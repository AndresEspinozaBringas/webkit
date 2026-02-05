import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface SwitchProps {
    /** Estado checked (controlled) */
    checked?: boolean;
    /** Estado inicial (uncontrolled) */
    defaultChecked?: boolean;
    /** Callback de cambio */
    onChange?: (checked: boolean) => void;
    /** Estado deshabilitado */
    disabled?: boolean;
    /** Etiqueta del switch */
    label?: string;
    /** Tamaño @default 'md' */
    size?: 'sm' | 'md' | 'lg';
    /** Clases adicionales */
    className?: string;
}
/**
 * Switch - Componente de toggle on/off
 *
 * @example
 * ```tsx
 * // Uncontrolled
 * <Switch label="Notificaciones" defaultChecked />
 *
 * // Controlled
 * <Switch
 *   label="Modo oscuro"
 *   checked={isDarkMode}
 *   onChange={setIsDarkMode}
 * />
 * ```
 */
export declare const Switch: React.ForwardRefExoticComponent<SwitchProps & React.RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=Switch.d.ts.map