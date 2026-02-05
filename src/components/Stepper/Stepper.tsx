import React, { createContext, useContext, useState, ReactNode } from 'react';
import styles from './Stepper.module.css';
import { cn } from '../../utils/cn';

export interface StepperContextValue {
  activeStep: number;
  completedSteps: Set<number>;
  errorSteps: Set<number>;
  onStepChange: (step: number) => void;
}

const StepperContext = createContext<StepperContextValue | undefined>(undefined);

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
export const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  (
    {
      children,
      activeStep,
      onStepChange,
      linear = false,
      orientation = 'horizontal',
      onValidate,
    },
    ref
  ) => {
    const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
    const [errorSteps, setErrorSteps] = useState<Set<number>>(new Set());

    const handleStepChange = async (step: number) => {
      if (linear && step > activeStep) {
        if (onValidate) {
          const isValid = await onValidate(activeStep);
          if (!isValid) {
            setErrorSteps((prev) => new Set([...prev, activeStep]));
            return;
          }
        }
        setCompletedSteps((prev) => new Set([...prev, activeStep]));
      }

      onStepChange?.(step);
    };

    const contextValue: StepperContextValue = {
      activeStep,
      completedSteps,
      errorSteps,
      onStepChange: handleStepChange,
    };

    return (
      <StepperContext.Provider value={contextValue}>
        <div
          ref={ref}
          className={cn(styles.stepper, styles[orientation])}
          role="navigation"
          aria-label="Steps"
        >
          {children}
        </div>
      </StepperContext.Provider>
    );
  }
);

Stepper.displayName = 'Stepper';

export const useStepper = (): StepperContextValue => {
  const context = useContext(StepperContext);
  if (!context) {
    throw new Error('useStepper must be used within a Stepper component');
  }
  return context;
};

export interface StepProps {
  children: ReactNode;
  label: string;
  index: number;
  icon?: ReactNode;
}

/**
 * Step component - individual step in stepper
 */
export const Step = ({ children, label, index, icon }: StepProps) => {
  const { activeStep, completedSteps, errorSteps, onStepChange } = useStepper();
  const isActive = index === activeStep;
  const isCompleted = completedSteps.has(index);
  const hasError = errorSteps.has(index);

  return (
    <div
      className={cn(styles.step, {
        [styles.active]: isActive,
        [styles.completed]: isCompleted,
        [styles.error]: hasError,
      })}
    >
      <button
        className={styles.stepButton}
        onClick={() => onStepChange(index)}
        aria-current={isActive ? 'step' : undefined}
      >
        <div className={styles.stepIcon}>
          {icon || (
            <span>
              {isCompleted ? '✓' : hasError ? '✕' : index + 1}
            </span>
          )}
        </div>
        <span className={styles.stepLabel}>{label}</span>
      </button>
      {isActive && <div className={styles.stepContent}>{children}</div>}
    </div>
  );
};

Step.displayName = 'Step';
