import { default as React, ReactNode } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface StepperContextValue {
    activeStep: number;
    completedSteps: Set<number>;
    errorSteps: Set<number>;
    onStepChange: (step: number) => void;
}
export interface StepperProps {
    children: ReactNode;
    activeStep: number;
    onStepChange?: (step: number) => void;
    linear?: boolean;
    orientation?: 'horizontal' | 'vertical';
    onValidate?: (step: number) => boolean | Promise<boolean>;
}
/**
 * Stepper component - guided process with steps
 */
export declare const Stepper: React.ForwardRefExoticComponent<StepperProps & React.RefAttributes<HTMLDivElement>>;
export declare const useStepper: () => StepperContextValue;
export interface StepProps {
    children: ReactNode;
    label: string;
    index: number;
    icon?: ReactNode;
}
/**
 * Step component - individual step in stepper
 */
export declare const Step: {
    ({ children, label, index, icon }: StepProps): import("react/jsx-runtime").JSX.Element;
    displayName: string;
};
//# sourceMappingURL=Stepper.d.ts.map