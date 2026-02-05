import { RefObject } from '../../node_modules/.pnpm/react@18.3.1/node_modules/react';

/**
 * Hook para detectar clicks fuera de un elemento
 * Usado principalmente en modales y dropdowns para cerrar al hacer click afuera
 *
 * @param ref - Referencia al elemento contenedor
 * @param handler - Callback a ejecutar cuando se detecta click fuera
 * @param isActive - Si el detector está activo (default: true)
 */
export declare function useClickOutside(ref: RefObject<HTMLElement>, handler: () => void, isActive?: boolean): void;
//# sourceMappingURL=useClickOutside.d.ts.map