import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import styles from './Toast.module.css';

// ============================================================================
// Types
// ============================================================================

export interface ToastOptions {
  /** Título del toast */
  title?: string;
  /** Descripción del toast */
  description?: string;
  /** Tipo de toast @default 'info' */
  type?: 'success' | 'warning' | 'error' | 'info';
  /** Duración en ms (0 = no auto-dismiss) @default 5000 */
  duration?: number;
  /** Acción opcional */
  action?: {
    label: string;
    onClick: () => void;
  };
  /** Toast cerrable @default true */
  closable?: boolean;
}

export interface ToastProviderProps {
  children: React.ReactNode;
  /** Posición de los toasts @default 'top-right' */
  position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  /** Máximo de toasts simultáneos @default 3 */
  maxToasts?: number;
}

interface ToastState extends ToastOptions {
  id: string;
  createdAt: number;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => string;
  dismiss: (toastId: string) => void;
  dismissAll: () => void;
}

// ============================================================================
// Context
// ============================================================================

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}

// ============================================================================
// Toast Item Component
// ============================================================================

interface ToastItemProps extends ToastState {
  onDismiss: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({
  id,
  title,
  description,
  type = 'info',
  duration = 5000,
  action,
  closable = true,
  onDismiss,
}) => {
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (duration > 0) {
      timeoutRef.current = setTimeout(() => {
        onDismiss(id);
      }, duration);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [id, duration, onDismiss]);

  const handleDismiss = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    onDismiss(id);
  };

  return (
    <div className={cn(styles.toast, styles[type])} role="status" aria-live="polite">
      <div className={styles.content}>
        {title && <div className={styles.title}>{title}</div>}
        {description && <div className={styles.description}>{description}</div>}
      </div>
      <div className={styles.actions}>
        {action && (
          <button
            type="button"
            onClick={() => {
              action.onClick();
              handleDismiss();
            }}
            className={styles.actionButton}
          >
            {action.label}
          </button>
        )}
        {closable && (
          <button
            type="button"
            onClick={handleDismiss}
            className={styles.closeButton}
            aria-label="Cerrar"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 4L4 12M4 4L12 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// Toast Container Component
// ============================================================================

interface ToastContainerProps {
  toasts: ToastState[];
  position: ToastProviderProps['position'];
  onDismiss: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, position, onDismiss }) => {
  if (toasts.length === 0) return null;

  return createPortal(
    <div className={cn(styles.container, styles[position || 'top-right'])}>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} {...toast} onDismiss={onDismiss} />
      ))}
    </div>,
    document.body
  );
};

// ============================================================================
// Toast Provider Component
// ============================================================================

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  position = 'top-right',
  maxToasts = 3,
}) => {
  const [toasts, setToasts] = useState<ToastState[]>([]);
  const counterRef = useRef(0);

  const toast = useCallback(
    (options: ToastOptions): string => {
      const id = `toast-${counterRef.current++}`;

      setToasts((prev) => {
        let newToasts = [
          ...prev,
          {
            id,
            ...options,
            duration: options.duration ?? 5000,
            closable: options.closable ?? true,
            createdAt: Date.now(),
          },
        ];

        // Remove oldest toasts if exceeding maxToasts
        if (newToasts.length > maxToasts) {
          newToasts = newToasts.slice(-maxToasts);
        }

        return newToasts;
      });

      return id;
    },
    [maxToasts]
  );

  const dismiss = useCallback((toastId: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== toastId));
  }, []);

  const dismissAll = useCallback(() => {
    setToasts([]);
  }, []);

  return (
    <ToastContext.Provider value={{ toast, dismiss, dismissAll }}>
      {children}
      <ToastContainer toasts={toasts} position={position} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
};
