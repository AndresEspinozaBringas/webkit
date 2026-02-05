import React, { createContext, useContext, useState } from 'react';
import { cn } from '../../utils/cn';
import styles from './Accordion.module.css';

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

interface AccordionContextValue {
  value: string | string[];
  onChange: (value: string | string[]) => void;
  type: 'single' | 'multiple';
  collapsible: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionContext() {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('Accordion compound components must be used within Accordion');
  }
  return context;
}

export const Accordion: React.FC<AccordionProps> = ({
  children,
  value: controlledValue,
  defaultValue = '',
  onChange,
  type = 'single',
  collapsible = false,
  className,
}) => {
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = isControlled ? controlledValue : internalValue;

  const handleChange = (itemValue: string) => {
    let newValue: string | string[];

    if (type === 'single') {
      newValue = collapsible && value === itemValue ? '' : itemValue;
    } else {
      const valueArray = Array.isArray(value) ? value : [];
      newValue = valueArray.includes(itemValue)
        ? valueArray.filter((v) => v !== itemValue)
        : [...valueArray, itemValue];
    }

    if (!isControlled) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const contextOnChange = (val: string | string[]) => {
    if (typeof val === 'string') {
      handleChange(val);
    }
  };

  return (
    <AccordionContext.Provider value={{ value, onChange: contextOnChange, type, collapsible }}>
      <div className={cn(styles.accordion, className)}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

export const AccordionItem: React.FC<AccordionItemProps> = ({
  children,
  value,
  disabled = false,
  className,
}) => {
  const { value: activeValue } = useAccordionContext();
  const isOpen = Array.isArray(activeValue)
    ? activeValue.includes(value)
    : activeValue === value;

  return (
    <div
      className={cn(
        styles.item,
        isOpen && styles.open,
        disabled && styles.disabled,
        className
      )}
    >
      <AccordionItemContext.Provider value={{ value, isOpen, disabled }}>
        {children}
      </AccordionItemContext.Provider>
    </div>
  );
};

interface AccordionItemContextValue {
  value: string;
  isOpen: boolean;
  disabled: boolean;
}

const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

function useAccordionItemContext() {
  const context = useContext(AccordionItemContext);
  if (!context) {
    throw new Error('AccordionTrigger/Content must be used within AccordionItem');
  }
  return context;
}

export const AccordionTrigger: React.FC<AccordionTriggerProps> = ({
  children,
  className,
}) => {
  const { onChange } = useAccordionContext();
  const { value: itemValue, isOpen, disabled } = useAccordionItemContext();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    // Enter or Space to toggle
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onChange(itemValue as string);
    }

    // Arrow Down to focus next trigger
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const triggers = (e.currentTarget.parentElement?.parentElement?.querySelectorAll('[role="button"]') || []) as NodeListOf<HTMLButtonElement>;
      const currentIndex = Array.from(triggers).indexOf(e.currentTarget);
      const nextIndex = (currentIndex + 1) % triggers.length;
      triggers[nextIndex]?.focus();
    }

    // Arrow Up to focus previous trigger
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const triggers = (e.currentTarget.parentElement?.parentElement?.querySelectorAll('[role="button"]') || []) as NodeListOf<HTMLButtonElement>;
      const currentIndex = Array.from(triggers).indexOf(e.currentTarget);
      const nextIndex = (currentIndex - 1 + triggers.length) % triggers.length;
      triggers[nextIndex]?.focus();
    }
  };

  return (
    <button
      type="button"
      role="button"
      onClick={() => !disabled && onChange(itemValue as string)}
      onKeyDown={handleKeyDown}
      aria-expanded={isOpen}
      aria-controls={`accordion-content-${itemValue}`}
      disabled={disabled}
      className={cn(styles.trigger, className)}
    >
      <span className={styles.triggerContent}>{children}</span>
      <span className={cn(styles.chevron, isOpen && styles.open)} aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    </button>
  );
};

export const AccordionContent: React.FC<AccordionContentProps> = ({
  children,
  className,
}) => {
  const { value: itemValue, isOpen } = useAccordionItemContext();

  if (!isOpen) return null;

  return (
    <div
      id={`accordion-content-${itemValue}`}
      role="region"
      className={cn(styles.content, className)}
    >
      {children}
    </div>
  );
};
