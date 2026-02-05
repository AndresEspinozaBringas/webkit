import { useEffect, RefObject, useCallback } from 'react';

/**
 * Hook para detectar clicks fuera de un elemento
 * Usado principalmente en modales y dropdowns para cerrar al hacer click afuera
 *
 * @param ref - Referencia al elemento contenedor
 * @param handler - Callback a ejecutar cuando se detecta click fuera
 * @param isActive - Si el detector está activo (default: true)
 */
export function useClickOutside(
  ref: RefObject<HTMLElement>,
  handler: () => void,
  isActive: boolean = true
): void {
  const stableHandler = useCallback(handler, [handler]);

  useEffect(() => {
    if (!isActive) return;

    const listener = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;

      // No hacer nada si el click fue dentro del elemento
      if (!ref.current || ref.current.contains(target)) {
        return;
      }

      stableHandler();
    };

    // Usar mousedown y touchstart para detectar antes del click completo
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, stableHandler, isActive]);
}
