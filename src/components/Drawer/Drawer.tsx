import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import styles from './Drawer.module.css';
import { cn } from '../../utils/cn';
import { Button } from '../Button';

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
export const Drawer = React.forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      open,
      onOpenChange,
      position = 'left',
      mode = 'temporary',
      width = 300,
      children,
      className,
    },
    ref
  ) => {
    // Lock scroll when drawer is open
    useEffect(() => {
      if (open && mode === 'temporary') {
        document.body.style.overflow = 'hidden';
        return () => {
          document.body.style.overflow = '';
        };
      }
    }, [open, mode]);

    // Handle Escape key
    useEffect(() => {
      if (!open) return;

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && mode === 'temporary') {
          onOpenChange(false);
        }
      };

      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }, [open, mode, onOpenChange]);

    if (mode === 'permanent' || !open) {
      return (
        <div
          ref={ref}
          className={cn(styles.drawer, styles[position], className, {
            [styles.permanent]: mode === 'permanent',
            [styles.hidden]: !open && mode !== 'permanent',
          })}
          style={{ width: typeof width === 'number' ? `${width}px` : width }}
        >
          {children}
        </div>
      );
    }

    return createPortal(
      <>
        <div
          className={styles.overlay}
          onClick={() => onOpenChange(false)}
        />
        <div
          ref={ref}
          className={cn(styles.drawer, styles[position], styles.temporary, className)}
          style={{ width: typeof width === 'number' ? `${width}px` : width }}
        >
          <div className={styles.closeButton}>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onOpenChange(false)}
            >
              ✕
            </Button>
          </div>
          {children}
        </div>
      </>,
      document.body
    );
  }
);

Drawer.displayName = 'Drawer';
