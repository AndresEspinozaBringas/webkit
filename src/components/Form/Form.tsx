import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ZodSchema, ZodError } from 'zod';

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

const FormContext = createContext<FormContextValue | undefined>(undefined);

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
export const Form = React.forwardRef<HTMLFormElement, FormProps>(
  (
    {
      children,
      onSubmit,
      initialValues = {},
      validationSchema,
      validateOnChange = true,
      validateOnBlur = true,
      validateOnSubmit = true,
    },
    ref
  ) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Calculate isDirty
    const isDirty = Object.keys(values).some((key) => values[key] !== initialValues[key]);

    // Calculate isValid
    const isValid = Object.keys(errors).length === 0;

    // Validate field
    const validateField = useCallback(
      async (name: string, value: any): Promise<string | undefined> => {
        if (!validationSchema) return undefined;

        try {
          // Validate single field
          const fieldSchema = (validationSchema as any).pick?.({ [name]: true });
          if (fieldSchema) {
            await fieldSchema.parseAsync({ [name]: value });
          }
          return undefined;
        } catch (error) {
          if (error instanceof ZodError) {
            const issues = (error as any).errors || error.issues;
            return issues?.[0]?.message || 'Validation error';
          }
          return 'Validation error';
        }
      },
      [validationSchema]
    );

    // Validate all fields
    const validateAll = useCallback(async (): Promise<Record<string, string>> => {
      if (!validationSchema) return {};

      try {
        await validationSchema.parseAsync(values);
        return {};
      } catch (error) {
        if (error instanceof ZodError) {
          const newErrors: Record<string, string> = {};
          const issues = (error as any).errors || error.issues;
          issues?.forEach((err: any) => {
            const path = err.path?.join('.') || 'unknown';
            newErrors[path] = err.message;
          });
          return newErrors;
        }
        return {};
      }
    }, [validationSchema, values]);

    // Handle change
    const handleChange = useCallback(
      async (name: string, value: any) => {
        setValues((prev) => ({ ...prev, [name]: value }));

        if (validateOnChange) {
          const error = await validateField(name, value);
          setErrors((prev) => {
            const newErrors = { ...prev };
            if (error) {
              newErrors[name] = error;
            } else {
              delete newErrors[name];
            }
            return newErrors;
          });
        }
      },
      [validateOnChange, validateField]
    );

    // Handle blur
    const handleBlur = useCallback(
      async (name: string) => {
        setTouched((prev) => ({ ...prev, [name]: true }));

        if (validateOnBlur) {
          const error = await validateField(name, values[name]);
          setErrors((prev) => {
            const newErrors = { ...prev };
            if (error) {
              newErrors[name] = error;
            } else {
              delete newErrors[name];
            }
            return newErrors;
          });
        }
      },
      [validateOnBlur, validateField, values]
    );

    // Set field value
    const setFieldValue = useCallback((name: string, value: any) => {
      setValues((prev) => ({ ...prev, [name]: value }));
    }, []);

    // Set field error
    const setFieldError = useCallback((name: string, error: string) => {
      setErrors((prev) => ({ ...prev, [name]: error }));
    }, []);

    // Set field touched
    const setFieldTouched = useCallback((name: string, isTouched: boolean) => {
      setTouched((prev) => ({ ...prev, [name]: isTouched }));
    }, []);

    // Reset form
    const reset = useCallback(() => {
      setValues(initialValues);
      setErrors({});
      setTouched({});
    }, [initialValues]);

    // Handle submit
    const handleSubmit = useCallback(
      async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (validateOnSubmit) {
          const newErrors = await validateAll();
          setErrors(newErrors);

          if (Object.keys(newErrors).length > 0) {
            return;
          }
        }

        setIsSubmitting(true);
        try {
          await onSubmit(values);
        } finally {
          setIsSubmitting(false);
        }
      },
      [validateOnSubmit, validateAll, onSubmit, values]
    );

    const contextValue: FormContextValue = {
      values,
      errors,
      touched,
      isValid,
      isSubmitting,
      isDirty,
      handleChange,
      handleBlur,
      setFieldValue,
      setFieldError,
      setFieldTouched,
      reset,
    };

    return (
      <FormContext.Provider value={contextValue}>
        <form ref={ref} onSubmit={handleSubmit} noValidate>
          {children}
        </form>
      </FormContext.Provider>
    );
  }
);

Form.displayName = 'Form';

/**
 * Hook to access form context
 */
export const useFormContext = (): FormContextValue => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a Form component');
  }
  return context;
};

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
export const FormField = ({ name, children }: FormFieldProps) => {
  const { values, errors, touched, handleChange, handleBlur } = useFormContext();

  return (
    <>
      {children({
        value: values[name],
        onChange: (value) => handleChange(name, value),
        onBlur: () => handleBlur(name),
        error: touched[name] ? errors[name] : undefined,
        touched: touched[name] || false,
      })}
    </>
  );
};

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
  required?: boolean;
}

/**
 * FormLabel component - label for form fields
 */
export const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ children, required, ...props }, ref) => (
    <label ref={ref} {...props}>
      {children}
      {required && <span aria-label="required"> *</span>}
    </label>
  )
);

FormLabel.displayName = 'FormLabel';

export interface FormControlProps extends React.HTMLAttributes<HTMLDivElement> {
  error?: string;
  children: ReactNode;
}

/**
 * FormControl component - wrapper for form controls
 */
export const FormControl = React.forwardRef<HTMLDivElement, FormControlProps>(
  ({ error, children, ...props }, ref) => (
    <div ref={ref} {...props} aria-invalid={!!error}>
      {children}
    </div>
  )
);

FormControl.displayName = 'FormControl';

export interface FormErrorProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * FormError component - displays form field errors
 */
export const FormError = React.forwardRef<HTMLDivElement, FormErrorProps>(
  ({ children, ...props }, ref) => (
    <div ref={ref} role="alert" {...props}>
      {children}
    </div>
  )
);

FormError.displayName = 'FormError';

export interface FormDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * FormDescription component - displays form field descriptions
 */
export const FormDescription = React.forwardRef<HTMLDivElement, FormDescriptionProps>(
  ({ children, ...props }, ref) => (
    <div ref={ref} {...props}>
      {children}
    </div>
  )
);

FormDescription.displayName = 'FormDescription';
