/**
 * Utilidad para combinar classNames de forma condicional
 * Similar a clsx/classnames pero sin dependencias
 */
type ClassValue = string | number | boolean | undefined | null | ClassValue[] | {
    [key: string]: boolean | undefined | null;
};
/**
 * Combina múltiples classNames en un solo string
 *
 * @example
 * ```tsx
 * cn('base-class', isActive && 'active', { disabled: isDisabled })
 * // => 'base-class active disabled'
 * ```
 */
export declare function cn(...inputs: ClassValue[]): string;
export {};
//# sourceMappingURL=cn.d.ts.map