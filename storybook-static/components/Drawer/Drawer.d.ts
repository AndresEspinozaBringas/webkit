import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface DrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    position?: 'left' | 'right' | 'top' | 'bottom';
    mode?: 'temporary' | 'persistent' | 'permanent';
    width?: number | string;
    children: React.ReactNode;
    className?: string;
}
/**
 * Drawer component - side panel for navigation or content
 */
export declare const Drawer: React.ForwardRefExoticComponent<DrawerProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Drawer.d.ts.map