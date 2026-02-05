import { useEffect, RefObject } from 'react';

/**
 * Selector para elementos focusables
 */
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), ' +
  'input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Hook para atrapar el foco dentro de un contenedor
 * Usado principalmente en modales para accesibilidad
 *
 * @param ref - Referencia al elemento contenedor
 * @param isActive - Si el focus trap está activo
 */
export function useFocusTrap(
  ref: RefObject<HTMLElement>,
  isActive: boolean
): void {
  useEffect(() => {
    if (!isActive || !ref.current) return;

    const element = ref.current;
    const focusableElements = element.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Guardar el elemento que tenía foco antes
    const previouslyFocused = document.activeElement as HTMLElement;

    // Auto-focus primer elemento
    firstElement?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      // Shift + Tab: ir al último si estamos en el primero
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      }
      // Tab: ir al primero si estamos en el último
      else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    };

    element.addEventListener('keydown', handleKeyDown);

    return () => {
      element.removeEventListener('keydown', handleKeyDown);
      // Restaurar foco al elemento anterior
      previouslyFocused?.focus?.();
    };
  }, [ref, isActive]);
}
