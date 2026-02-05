import React, {
  forwardRef,
  createContext,
  useContext,
  useRef,
  useEffect,
  useId,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useClickOutside } from '../../hooks/useClickOutside';
import styles from './Modal.module.css';

// ============================================================================
// Types
// ============================================================================

export interface ModalProps {
  /** Estado abierto/cerrado */
  open: boolean;
  /** Callback cuando cambia el estado */
  onOpenChange: (open: boolean) => void;
  /** Tamaño del modal @default 'md' */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Cerrar con tecla Escape @default true */
  closeOnEsc?: boolean;
  /** Cerrar al hacer click en overlay @default true */
  closeOnOverlayClick?: boolean;
  /** Bloquear scroll del body @default true */
  preventScroll?: boolean;
  /** Contenido del modal */
  children: React.ReactNode;
  /** Clases adicionales */
  className?: string;
}

export interface ModalHeaderProps {
  children: React.ReactNode;
  /** Mostrar botón de cerrar @default true */
  closeButton?: boolean;
  className?: string;
}

export interface ModalBodyProps {
  children: React.ReactNode;
  className?: string;
}

export interface ModalFooterProps {
  children: React.ReactNode;
  /** Alineación del contenido @default 'right' */
  align?: 'left' | 'center' | 'right' | 'space-between';
  className?: string;
}

// ============================================================================
// Context
// ============================================================================

interface ModalContextValue {
  onClose: () => void;
  titleId: string;
}

const ModalContext = createContext<ModalContextValue | null>(null);

function useModalContext() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('Modal compound components must be used within Modal');
  }
  return context;
}


// ============================================================================
// Modal Component
// ============================================================================

/**
 * Modal - Componente de diálogo modal con soporte de accesibilidad
 *
 * @example
 * ```tsx
 * <Modal open={isOpen} onOpenChange={setIsOpen}>
 *   <ModalHeader>Título</ModalHeader>
 *   <ModalBody>Contenido</ModalBody>
 *   <ModalFooter>
 *     <Button onClick={() => setIsOpen(false)}>Cerrar</Button>
 *   </ModalFooter>
 * </Modal>
 * ```
 */
export const Modal = forwardRef<HTMLDivElement, ModalProps>(function Modal(
  {
    open,
    onOpenChange,
    size = 'md',
    closeOnEsc = true,
    closeOnOverlayClick = true,
    preventScroll = true,
    children,
    className,
  },
  ref
) {
  const internalRef = useRef<HTMLDivElement>(null);
  const modalRef = (ref as React.RefObject<HTMLDivElement>) || internalRef;
  const titleId = useId();

  const handleClose = () => onOpenChange(false);

  // Custom hooks
  useFocusTrap(modalRef, open);
  useScrollLock(open && preventScroll);
  useClickOutside(modalRef, handleClose, open && closeOnOverlayClick);

  // Handle Escape key
  useEffect(() => {
    if (!open || !closeOnEsc) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, closeOnEsc]);

  if (!open) return null;

  const modalContent = (
    <div className={styles.overlay} data-testid="modal-overlay">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(styles.modal, styles[size], className)}
        data-testid="modal"
      >
        <ModalContext.Provider value={{ onClose: handleClose, titleId }}>
          {children}
        </ModalContext.Provider>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
});

// ============================================================================
// ModalHeader Component
// ============================================================================

export const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(
  function ModalHeader({ children, closeButton = true, className }, ref) {
    const { onClose, titleId } = useModalContext();

    return (
      <div ref={ref} className={cn(styles.header, className)}>
        <h2 id={titleId} className={styles.title}>
          {children}
        </h2>
        {closeButton && (
          <button
            type="button"
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Cerrar modal"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M15 5L5 15M5 5L15 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
    );
  }
);

// ============================================================================
// ModalBody Component
// ============================================================================

export const ModalBody = forwardRef<HTMLDivElement, ModalBodyProps>(
  function ModalBody({ children, className }, ref) {
    return (
      <div ref={ref} className={cn(styles.body, className)}>
        {children}
      </div>
    );
  }
);

// ============================================================================
// ModalFooter Component
// ============================================================================

export const ModalFooter = forwardRef<HTMLDivElement, ModalFooterProps>(
  function ModalFooter({ children, align = 'right', className }, ref) {
    return (
      <div
        ref={ref}
        className={cn(styles.footer, styles[`align-${align}`], className)}
      >
        {children}
      </div>
    );
  }
);
