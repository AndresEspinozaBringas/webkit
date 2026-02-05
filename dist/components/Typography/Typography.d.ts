export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
    /** Contenido del heading */
    children: React.ReactNode;
    /** Nivel semántico (h1-h6) */
    level: 1 | 2 | 3 | 4 | 5 | 6;
    /** Tamaño visual (puede diferir del nivel) */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
    /** Peso de fuente @default 'bold' */
    weight?: 'normal' | 'medium' | 'semibold' | 'bold';
    /** Color del texto @default 'default' */
    color?: 'default' | 'muted' | 'primary' | 'secondary';
    /** Alineación @default 'left' */
    align?: 'left' | 'center' | 'right';
    /** Clases adicionales */
    className?: string;
}
/**
 * Heading - Componente para títulos con semántica correcta
 */
export declare const Heading: import('react').ForwardRefExoticComponent<HeadingProps & import('react').RefAttributes<HTMLHeadingElement>>;
export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
    /** Contenido del texto */
    children: React.ReactNode;
    /** Tamaño @default 'base' */
    size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
    /** Peso @default 'normal' */
    weight?: 'normal' | 'medium' | 'semibold' | 'bold';
    /** Color @default 'default' */
    color?: 'default' | 'muted' | 'primary' | 'secondary';
    /** Alineación @default 'left' */
    align?: 'left' | 'center' | 'right';
    /** Elemento HTML a renderizar @default 'p' */
    as?: 'p' | 'span' | 'div';
    /** Clases adicionales */
    className?: string;
}
/**
 * Text - Componente para texto de párrafo
 */
export declare const Text: import('react').ForwardRefExoticComponent<TextProps & import('react').RefAttributes<HTMLParagraphElement>>;
export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
    /** Contenido del label */
    children: React.ReactNode;
    /** Campo requerido */
    required?: boolean;
    /** Clases adicionales */
    className?: string;
}
/**
 * Label - Componente para etiquetas de formulario
 */
export declare const Label: import('react').ForwardRefExoticComponent<LabelProps & import('react').RefAttributes<HTMLLabelElement>>;
//# sourceMappingURL=Typography.d.ts.map