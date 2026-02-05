import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface PopoverProps {
    /** Trigger element */
    children: React.ReactElement;
    /** Popover content (rich content allowed) */
    content: React.ReactNode;
    /** Popover trigger type */
    trigger?: 'click' | 'hover' | 'manual';
    /** Controlled open state (for manual trigger) */
    open?: boolean;
    /** Callback when open state changes */
    onOpenChange?: (open: boolean) => void;
    /** Popover position */
    position?: 'top' | 'bottom' | 'left' | 'right';
    /** Show arrow pointing to trigger */
    arrow?: boolean;
    /** Additional CSS class */
    className?: string;
}
/**
 * Popover component - displays rich contextual information on click/hover
 *
 * @example
 * ```tsx
 * <Popover content={<div>Rich content</div>} trigger="click">
 *   <Button>Click me</Button>
 * </Popover>
 * ```
 */
export declare const Popover: React.ForwardRefExoticComponent<PopoverProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Popover.d.ts.map