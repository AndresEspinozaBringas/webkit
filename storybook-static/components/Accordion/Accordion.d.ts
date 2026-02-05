import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface AccordionProps {
    children: React.ReactNode;
    value?: string | string[];
    defaultValue?: string | string[];
    onChange?: (value: string | string[]) => void;
    type?: 'single' | 'multiple';
    collapsible?: boolean;
    className?: string;
}
export interface AccordionItemProps {
    children: React.ReactNode;
    value: string;
    disabled?: boolean;
    className?: string;
}
export interface AccordionTriggerProps {
    children: React.ReactNode;
    className?: string;
}
export interface AccordionContentProps {
    children: React.ReactNode;
    className?: string;
}
export declare const Accordion: React.FC<AccordionProps>;
export declare const AccordionItem: React.FC<AccordionItemProps>;
export declare const AccordionTrigger: React.FC<AccordionTriggerProps>;
export declare const AccordionContent: React.FC<AccordionContentProps>;
//# sourceMappingURL=Accordion.d.ts.map