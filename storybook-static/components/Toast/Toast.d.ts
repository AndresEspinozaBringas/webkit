import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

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
interface ToastContextValue {
    toast: (options: ToastOptions) => string;
    dismiss: (toastId: string) => void;
    dismissAll: () => void;
}
export declare function useToast(): ToastContextValue;
export declare const ToastProvider: React.FC<ToastProviderProps>;
export {};
//# sourceMappingURL=Toast.d.ts.map