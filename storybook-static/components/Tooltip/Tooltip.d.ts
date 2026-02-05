import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface TooltipProps {
    /** Trigger element */
    children: React.ReactElement;
    /** Tooltip content (text only) */
    content: string;
    /** Tooltip position */
    position?: 'top' | 'bottom' | 'left' | 'right';
    /** Show arrow pointing to trigger */
    arrow?: boolean;
    /** Delay before showing tooltip (ms) */
    delay?: number;
    /** Additional CSS class */
    className?: string;
}
/**
 * Tooltip component - displays contextual information on hover/focus
 *
 * @example
 * ```tsx
 * <Tooltip content="Help text" position="top">
 *   <Button>Hover me</Button>
 * </Tooltip>
 * ```
 */
export declare const Tooltip: React.ForwardRefExoticComponent<TooltipProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Tooltip.d.ts.map