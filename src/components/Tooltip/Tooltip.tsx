import React, { useState, useRef, useEffect, useImperativeHandle } from 'react';
import { createPortal } from 'react-dom';
import styles from './Tooltip.module.css';
import { cn } from '../../utils/cn';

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
export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      children,
      content,
      position = 'top',
      arrow = false,
      delay = 200,
      className,
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const triggerRef = useRef<HTMLElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout>();

    useImperativeHandle(ref, () => tooltipRef.current as HTMLDivElement);

    // Calculate tooltip position
    const calculatePosition = () => {
      if (!triggerRef.current || !tooltipRef.current) return;

      const triggerRect = triggerRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const gap = 8;

      let top = 0;
      let left = 0;

      switch (position) {
        case 'top':
          top = triggerRect.top - tooltipRect.height - gap;
          left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
          break;
        case 'bottom':
          top = triggerRect.bottom + gap;
          left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
          break;
        case 'left':
          top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
          left = triggerRect.left - tooltipRect.width - gap;
          break;
        case 'right':
          top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
          left = triggerRect.right + gap;
          break;
      }

      // Adjust for viewport bounds
      const padding = 8;
      if (left < padding) left = padding;
      if (left + tooltipRect.width > window.innerWidth - padding) {
        left = window.innerWidth - tooltipRect.width - padding;
      }
      if (top < padding) top = padding;
      if (top + tooltipRect.height > window.innerHeight - padding) {
        top = window.innerHeight - tooltipRect.height - padding;
      }

      setCoords({ top, left });
    };

    // Show tooltip with delay
    const handleMouseEnter = () => {
      timeoutRef.current = setTimeout(() => {
        setIsVisible(true);
      }, delay);
    };

    // Hide tooltip
    const handleMouseLeave = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsVisible(false);
    };

    // Handle focus
    const handleFocus = () => {
      setIsVisible(true);
    };

    const handleBlur = () => {
      setIsVisible(false);
    };

    // Calculate position when visible
    useEffect(() => {
      if (isVisible) {
        calculatePosition();
      }
    }, [isVisible, position, calculatePosition]);

    // Cleanup timeout on unmount
    useEffect(() => {
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }, []);

    const trigger = React.cloneElement(children, {
      ref: triggerRef,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onFocus: handleFocus,
      onBlur: handleBlur,
      'aria-describedby': isVisible ? 'tooltip' : undefined,
    });

    const tooltip = isVisible
      ? createPortal(
          <div
            ref={tooltipRef}
            id="tooltip"
            role="tooltip"
            className={cn(styles.tooltip, styles[position], className)}
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
            }}
          >
            {content}
            {arrow && <div className={styles.arrow} />}
          </div>,
          document.body
        )
      : null;

    return (
      <>
        {trigger}
        {tooltip}
      </>
    );
  }
);

Tooltip.displayName = 'Tooltip';
