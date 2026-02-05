export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Contenido del card */
    children: React.ReactNode;
    /** Variante visual @default 'elevated' */
    variant?: 'elevated' | 'outlined' | 'flat';
    /** Card clickeable */
    clickable?: boolean;
    /** Clases adicionales */
    className?: string;
}
/**
 * Card - Contenedor versátil para agrupar información relacionada
 */
export declare const Card: import('react').ForwardRefExoticComponent<CardProps & import('react').RefAttributes<HTMLDivElement>>;
export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Contenido del header */
    children: React.ReactNode;
    /** Avatar o imagen */
    avatar?: React.ReactNode;
    /** Acción (botón, menú) */
    action?: React.ReactNode;
    /** Clases adicionales */
    className?: string;
}
/**
 * CardHeader - Encabezado del card con soporte para avatar y acciones
 */
export declare const CardHeader: import('react').ForwardRefExoticComponent<CardHeaderProps & import('react').RefAttributes<HTMLDivElement>>;
export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Contenido del body */
    children: React.ReactNode;
    /** Clases adicionales */
    className?: string;
}
/**
 * CardBody - Contenido principal del card
 */
export declare const CardBody: import('react').ForwardRefExoticComponent<CardBodyProps & import('react').RefAttributes<HTMLDivElement>>;
export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Contenido del footer */
    children: React.ReactNode;
    /** Alineación del contenido @default 'left' */
    align?: 'left' | 'center' | 'right' | 'space-between';
    /** Clases adicionales */
    className?: string;
}
/**
 * CardFooter - Pie del card con acciones
 */
export declare const CardFooter: import('react').ForwardRefExoticComponent<CardFooterProps & import('react').RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Card.d.ts.map