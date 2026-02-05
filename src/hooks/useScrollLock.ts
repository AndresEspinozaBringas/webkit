import { useEffect } from 'react';

/**
 * Hook para bloquear el scroll del body
 * Usado principalmente en modales para evitar scroll del contenido detrás
 *
 * @param isLocked - Si el scroll debe estar bloqueado
 */
export function useScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked) return;

    // Guardar estilos originales
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // Calcular ancho del scrollbar para compensar
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    // Bloquear scroll y compensar scrollbar
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      // Restaurar estilos originales
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [isLocked]);
}
