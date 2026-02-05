import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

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
export declare const Modal: React.ForwardRefExoticComponent<ModalProps & React.RefAttributes<HTMLDivElement>>;
export declare const ModalHeader: React.ForwardRefExoticComponent<ModalHeaderProps & React.RefAttributes<HTMLDivElement>>;
export declare const ModalBody: React.ForwardRefExoticComponent<ModalBodyProps & React.RefAttributes<HTMLDivElement>>;
export declare const ModalFooter: React.ForwardRefExoticComponent<ModalFooterProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Modal.d.ts.map