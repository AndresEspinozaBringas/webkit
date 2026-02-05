import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface TabsProps {
    children: React.ReactNode;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    variant?: 'underline' | 'enclosed' | 'soft';
    orientation?: 'horizontal' | 'vertical';
    className?: string;
}
export interface TabsListProps {
    children: React.ReactNode;
    className?: string;
}
export interface TabsTriggerProps {
    children: React.ReactNode;
    value: string;
    disabled?: boolean;
    className?: string;
}
export interface TabsContentProps {
    children: React.ReactNode;
    value: string;
    /** Lazy mounting - content only mounts on first activation */
    lazy?: boolean;
    className?: string;
}
export declare const Tabs: React.FC<TabsProps>;
export declare const TabsList: React.FC<TabsListProps>;
export declare const TabsTrigger: React.FC<TabsTriggerProps>;
export declare const TabsContent: React.FC<TabsContentProps>;
//# sourceMappingURL=Tabs.d.ts.map