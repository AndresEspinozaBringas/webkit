import React, { createContext, useContext, useState } from 'react';
import { cn } from '../../utils/cn';
import styles from './Tabs.module.css';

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

interface TabsContextValue {
  value: string;
  onChange: (value: string) => void;
  variant: 'underline' | 'enclosed' | 'soft';
  orientation: 'horizontal' | 'vertical';
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs compound components must be used within Tabs');
  }
  return context;
}

export const Tabs: React.FC<TabsProps> = ({
  children,
  value: controlledValue,
  defaultValue = '',
  onChange,
  variant = 'underline',
  orientation = 'horizontal',
  className,
}) => {
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = isControlled ? controlledValue : internalValue;

  const handleChange = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  return (
    <TabsContext.Provider value={{ value, onChange: handleChange, variant, orientation }}>
      <div
        className={cn(
          styles.tabs,
          styles[orientation],
          className
        )}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
};

export const TabsList: React.FC<TabsListProps> = ({ children, className }) => {
  const { orientation } = useTabsContext();

  return (
    <div
      role="tablist"
      aria-orientation={orientation}
      className={cn(styles.list, className)}
    >
      {children}
    </div>
  );
};

export const TabsTrigger: React.FC<TabsTriggerProps> = ({
  children,
  value,
  disabled = false,
  className,
}) => {
  const { value: activeValue, onChange, orientation, variant } = useTabsContext();
  const isActive = activeValue === value;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    const isHorizontal = orientation === 'horizontal';
    const isVertical = orientation === 'vertical';

    // Arrow keys for navigation
    if ((isHorizontal && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) ||
        (isVertical && (e.key === 'ArrowUp' || e.key === 'ArrowDown'))) {
      e.preventDefault();
      // Find all trigger buttons
      const triggers = (e.currentTarget.parentElement?.querySelectorAll('[role="tab"]') || []) as NodeListOf<HTMLButtonElement>;
      const currentIndex = Array.from(triggers).indexOf(e.currentTarget);
      
      let nextIndex = currentIndex;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % triggers.length;
      } else {
        nextIndex = (currentIndex - 1 + triggers.length) % triggers.length;
      }
      
      triggers[nextIndex]?.focus();
      const nextValue = triggers[nextIndex]?.getAttribute('data-value');
      if (nextValue) onChange(nextValue);
    }

    // Home key - go to first tab
    if (e.key === 'Home') {
      e.preventDefault();
      const triggers = (e.currentTarget.parentElement?.querySelectorAll('[role="tab"]') || []) as NodeListOf<HTMLButtonElement>;
      triggers[0]?.focus();
      const firstValue = triggers[0]?.getAttribute('data-value');
      if (firstValue) onChange(firstValue);
    }

    // End key - go to last tab
    if (e.key === 'End') {
      e.preventDefault();
      const triggers = (e.currentTarget.parentElement?.querySelectorAll('[role="tab"]') || []) as NodeListOf<HTMLButtonElement>;
      const lastIndex = triggers.length - 1;
      triggers[lastIndex]?.focus();
      const lastValue = triggers[lastIndex]?.getAttribute('data-value');
      if (lastValue) onChange(lastValue);
    }
  };

  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`tab-content-${value}`}
      data-value={value}
      disabled={disabled}
      onKeyDown={handleKeyDown}
      onClick={() => !disabled && onChange(value)}
      className={cn(
        styles.trigger,
        styles[variant],
        isActive && styles.active,
        disabled && styles.disabled,
        className
      )}
    >
      {children}
    </button>
  );
};

export const TabsContent: React.FC<TabsContentProps> = ({
  children,
  value,
  lazy = false,
  className,
}) => {
  const { value: activeValue } = useTabsContext();
  const [hasMounted, setHasMounted] = React.useState(!lazy);

  React.useEffect(() => {
    if (activeValue === value && !hasMounted) {
      setHasMounted(true);
    }
  }, [activeValue, value, hasMounted]);

  if (lazy && !hasMounted) return null;

  const isActive = activeValue === value;

  return (
    <div
      role="tabpanel"
      id={`tab-content-${value}`}
      hidden={!isActive}
      className={cn(styles.content, className)}
    >
      {children}
    </div>
  );
};
