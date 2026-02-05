import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface BadgeProps {
    /** Contenido del badge */
    children?: React.ReactNode;
    /** Variante visual @default 'solid' */
    variant?: 'solid' | 'outline' | 'soft';
    /** Color @default 'primary' */
    color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
    /** Tamaño @default 'md' */
    size?: 'sm' | 'md' | 'lg';
    /** Renderizar como dot */
    dot?: boolean;
    /** Valor máximo para números */
    max?: number;
    /** Mostrar cuando es cero @default false */
    showZero?: boolean;
    /** Badge removible */
    removable?: boolean;
    /** Callback al remover */
    onRemove?: () => void;
    /** Clases adicionales */
    className?: string;
}
/**
 * Badge - Componente para mostrar etiquetas, contadores o estados
 *
 * @example
 * ```tsx
 * <Badge>Nuevo</Badge>
 * <Badge color="success">Activo</Badge>
 * <Badge variant="outline" color="error">Error</Badge>
 * <Badge dot color="success" />
 * <Badge max={99}>{150}</Badge>
 * ```
 */
export declare const Badge: React.ForwardRefExoticComponent<BadgeProps & React.RefAttributes<HTMLSpanElement>>;
//# sourceMappingURL=Badge.d.ts.map