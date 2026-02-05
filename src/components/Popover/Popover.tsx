import React, { useState, useRef, useEffect, useImperativeHandle } from 'react';
import { createPortal } from 'react-dom';
import styles from './Popover.module.css';
import { cn } from '../../utils/cn';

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
export const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  (
    {
      children,
      content,
      trigger = 'click',
      open: controlledOpen,
      onOpenChange,
      position = 'bottom',
      arrow = false,
      className,
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const triggerRef = useRef<HTMLElement>(null);
    const popoverRef = useRef<HTMLDivElement>(null);
    const isControlled = controlledOpen !== undefined;
    const isOpen = isControlled ? controlledOpen : internalOpen;

    useImperativeHandle(ref, () => popoverRef.current as HTMLDivElement);

    const setOpen = (value: boolean) => {
      if (!isControlled) {
        setInternalOpen(value);
      }
      onOpenChange?.(value);
    };

    // Calculate popover position
    const calculatePosition = () => {
      if (!triggerRef.current || !popoverRef.current) return;

      const triggerRect = triggerRef.current.getBoundingClientRect();
      const popoverRect = popoverRef.current.getBoundingClientRect();
      const gap = 8;

      let top = 0;
      let left = 0;

      switch (position) {
        case 'top':
          top = triggerRect.top - popoverRect.height - gap;
          left = triggerRect.left + triggerRect.width / 2 - popoverRect.width / 2;
          break;
        case 'bottom':
          top = triggerRect.bottom + gap;
          left = triggerRect.left + triggerRect.width / 2 - popoverRect.width / 2;
          break;
        case 'left':
          top = triggerRect.top + triggerRect.height / 2 - popoverRect.height / 2;
          left = triggerRect.left - popoverRect.width - gap;
          break;
        case 'right':
          top = triggerRect.top + triggerRect.height / 2 - popoverRect.height / 2;
          left = triggerRect.right + gap;
          break;
      }

      // Adjust for viewport bounds
      const padding = 8;
      if (left < padding) left = padding;
      if (left + popoverRect.width > window.innerWidth - padding) {
        left = window.innerWidth - popoverRect.width - padding;
      }
      if (top < padding) top = padding;
      if (top + popoverRect.height > window.innerHeight - padding) {
        top = window.innerHeight - popoverRect.height - padding;
      }

      setCoords({ top, left });
    };

    // Handle click trigger
    const handleClick = () => {
      if (trigger === 'click') {
        setOpen(!isOpen);
      }
    };

    // Handle hover trigger
    const handleMouseEnter = () => {
      if (trigger === 'hover') {
        setOpen(true);
      }
    };

    const handleMouseLeave = () => {
      if (trigger === 'hover') {
        setOpen(false);
      }
    };

    // Handle click outside
    useEffect(() => {
      if (!isOpen || trigger === 'manual') return;

      const handleClickOutside = (event: MouseEvent) => {
        if (
          triggerRef.current &&
          !triggerRef.current.contains(event.target as Node) &&
          popoverRef.current &&
          !popoverRef.current.contains(event.target as Node)
        ) {
          setOpen(false);
        }
      };

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscape);
      };
    }, [isOpen, trigger]);

    // Calculate position when open
    useEffect(() => {
      if (isOpen) {
        calculatePosition();
      }
    }, [isOpen, position]);

    const triggerElement = React.cloneElement(children, {
      ref: triggerRef,
      onClick: handleClick,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
    });

    const popoverElement = isOpen
      ? createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label="Popover"
            className={cn(styles.popover, styles[position], className)}
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {content}
            {arrow && <div className={styles.arrow} />}
          </div>,
          document.body
        )
      : null;

    return (
      <>
        {triggerElement}
        {popoverElement}
      </>
    );
  }
);

Popover.displayName = 'Popover';
