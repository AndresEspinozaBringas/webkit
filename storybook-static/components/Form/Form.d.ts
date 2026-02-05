import { default as React, ReactNode } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';
import { ZodSchema } from 'zod';

export interface FormContextValue {
    values: Record<string, any>;
    errors: Record<string, string>;
    touched: Record<string, boolean>;
    isValid: boolean;
    isSubmitting: boolean;
    isDirty: boolean;
    handleChange: (name: string, value: any) => void;
    handleBlur: (name: string) => void;
    setFieldValue: (name: string, value: any) => void;
    setFieldError: (name: string, error: string) => void;
    setFieldTouched: (name: string, touched: boolean) => void;
    reset: () => void;
}
export interface FormProps {
    children: ReactNode;
    onSubmit: (values: Record<string, any>) => void | Promise<void>;
    initialValues?: Record<string, any>;
    validationSchema?: ZodSchema;
    validateOnChange?: boolean;
    validateOnBlur?: boolean;
    validateOnSubmit?: boolean;
}
/**
 * Form component - manages form state and validation
 *
 * @example
 * ```tsx
 * <Form
 *   initialValues={{ email: '' }}
 *   validationSchema={schema}
 *   onSubmit={handleSubmit}
 * >
 *   <FormField name="email">
 *     {({ value, onChange, error }) => (
 *       <Input value={value} onChange={onChange} />
 *     )}
 *   </FormField>
 * </Form>
 * ```
 */
export declare const Form: React.ForwardRefExoticComponent<FormProps & React.RefAttributes<HTMLFormElement>>;
/**
 * Hook to access form context
 */
export declare const useFormContext: () => FormContextValue;
export interface FormFieldProps {
    name: string;
    children: (props: {
        value: any;
        onChange: (value: any) => void;
        onBlur: () => void;
        error?: string;
        touched: boolean;
    }) => ReactNode;
}
/**
 * FormField component - renders a form field with validation
 */
export declare const FormField: ({ name, children }: FormFieldProps) => import("react/jsx-runtime").JSX.Element;
export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
    children: ReactNode;
    required?: boolean;
}
/**
 * FormLabel component - label for form fields
 */
export declare const FormLabel: React.ForwardRefExoticComponent<FormLabelProps & React.RefAttributes<HTMLLabelElement>>;
export interface FormControlProps extends React.HTMLAttributes<HTMLDivElement> {
    error?: string;
    children: ReactNode;
}
/**
 * FormControl component - wrapper for form controls
 */
export declare const FormControl: React.ForwardRefExoticComponent<FormControlProps & React.RefAttributes<HTMLDivElement>>;
export interface FormErrorProps extends React.HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}
/**
 * FormError component - displays form field errors
 */
export declare const FormError: React.ForwardRefExoticComponent<FormErrorProps & React.RefAttributes<HTMLDivElement>>;
export interface FormDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}
/**
 * FormDescription component - displays form field descriptions
 */
export declare const FormDescription: React.ForwardRefExoticComponent<FormDescriptionProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Form.d.ts.map