# Design Document: Fase 1 MVP Components

## Overview

Este documento describe el diseño técnico para implementar los 5 componentes MVP de @oopart.cl/ui-componentes: Button, Input, Card, Typography y Select.

La arquitectura sigue el patrón de composición establecido en el proyecto:
- CSS Modules para estilos aislados
- CSS Variables para theming dinámico
- cn() helper para composición de clases
- forwardRef para acceso al DOM
- TypeScript estricto con JSDoc

## Architecture

### Component Structure Pattern

Cada componente sigue la estructura estándar del proyecto:

```
src/components/{ComponentName}/
├── {ComponentName}.tsx          # Lógica React + TypeScript
├── {ComponentName}.module.css   # Estilos CSS Modules
├── {ComponentName}.test.tsx     # Tests Vitest + RTL
├── {ComponentName}.stories.tsx  # Documentación Storybook
└── index.ts                     # Public exports
```

### Design Principles

1. **Composition over Configuration**: Componentes compuestos (Card) usan sub-componentes
2. **Controlled & Uncontrolled**: Inputs soportan ambos modos
3. **CSS Variables First**: Nunca hardcodear valores de diseño
4. **Accessibility Built-in**: ARIA attributes y keyboard navigation por defecto

### Theming Integration

Los componentes consumen CSS Variables del sistema de theming:

```css
/* Colores */
var(--color-primary-500)      /* Acciones primarias */
var(--color-foreground)       /* Texto principal */
var(--color-muted-foreground) /* Texto secundario */
var(--color-background)       /* Fondos */
var(--color-border)           /* Bordes */
var(--color-error-500)        /* Estados de error */
var(--color-success-500)      /* Estados de éxito */

/* Espaciado */
var(--spacing-2) /* 8px */
var(--spacing-3) /* 12px */
var(--spacing-4) /* 16px */

/* Tipografía */
var(--font-family-sans)
var(--font-size-sm)
var(--font-weight-medium)

/* Efectos */
var(--radius-md)
var(--shadow-md)
var(--transition-base)
```

## Components and Interfaces

### Button Component

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Contenido del botón */
  children: React.ReactNode;
  /** Variante visual @default 'primary' */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** Tamaño del botón @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Estado deshabilitado */
  disabled?: boolean;
  /** Estado de carga con spinner */
  loading?: boolean;
  /** Icono a la izquierda */
  leftIcon?: React.ReactNode;
  /** Icono a la derecha */
  rightIcon?: React.ReactNode;
  /** Ancho completo */
  fullWidth?: boolean;
  /** Etiqueta accesible */
  ariaLabel?: string;
  /** Clases adicionales */
  className?: string;
}
```

**Implementation Notes:**
- Usar `forwardRef` para exponer ref al button nativo
- Loading state: mostrar spinner SVG animado, deshabilitar interacción
- Keyboard: Enter y Space disparan onClick (nativo del button)
- Focus: usar `:focus-visible` para outline

### Input Component

```typescript
interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Tipo de input @default 'text' */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  /** Etiqueta del campo */
  label?: string;
  /** Texto de ayuda */
  helperText?: string;
  /** Mensaje de error */
  errorMessage?: string;
  /** Estado de error */
  error?: boolean;
  /** Estado de éxito */
  success?: boolean;
  /** Icono izquierdo */
  leftIcon?: React.ReactNode;
  /** Icono derecho */
  rightIcon?: React.ReactNode;
  /** Ancho completo @default true */
  fullWidth?: boolean;
  /** Clases adicionales */
  className?: string;
}
```

**Implementation Notes:**
- Generar ID único si no se proporciona (useId hook)
- Label usa htmlFor vinculado al input
- Error message usa aria-describedby
- Estados visuales via data-attributes o clases

### Card Component

```typescript
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Contenido del card */
  children: React.ReactNode;
  /** Variante visual @default 'elevated' */
  variant?: 'elevated' | 'outlined' | 'flat';
  /** Card clickeable */
  clickable?: boolean;
  /** Clases adicionales */
  className?: string;
}

interface CardHeaderProps {
  children: React.ReactNode;
  /** Avatar o imagen */
  avatar?: React.ReactNode;
  /** Acción (botón, menú) */
  action?: React.ReactNode;
  className?: string;
}

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

interface CardFooterProps {
  children: React.ReactNode;
  /** Alineación del contenido @default 'left' */
  align?: 'left' | 'center' | 'right' | 'space-between';
  className?: string;
}
```

**Implementation Notes:**
- Card es el contenedor principal
- Sub-componentes son independientes y opcionales
- Clickable agrega role="button" y tabIndex

### Typography Components

```typescript
interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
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
  className?: string;
}

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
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
  className?: string;
}

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  /** Campo requerido */
  required?: boolean;
  className?: string;
}
```

**Implementation Notes:**
- Heading renderiza h1-h6 según level
- Text permite cambiar elemento con prop `as`
- Label muestra asterisco si required

### Select Component

```typescript
interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

interface SelectProps {
  /** Opciones disponibles */
  options: SelectOption[];
  /** Valor seleccionado (controlled) */
  value?: string | number;
  /** Valor inicial (uncontrolled) */
  defaultValue?: string | number;
  /** Callback de cambio */
  onChange?: (value: string | number) => void;
  /** Etiqueta */
  label?: string;
  /** Placeholder */
  placeholder?: string;
  /** Texto de ayuda */
  helperText?: string;
  /** Mensaje de error */
  errorMessage?: string;
  /** Estado de error */
  error?: boolean;
  /** Estado deshabilitado */
  disabled?: boolean;
  /** Campo requerido */
  required?: boolean;
  /** Permitir limpiar selección */
  clearable?: boolean;
  /** Ancho completo @default true */
  fullWidth?: boolean;
  /** Clases adicionales */
  className?: string;
}
```

**Implementation Notes:**
- Usar useState para isOpen
- Usar useRef para detectar click outside
- Portal para dropdown (createPortal)
- Keyboard navigation con useEffect
- Posicionamiento del dropdown relativo al trigger

## Data Models

### Component State Management

```typescript
// Select internal state
interface SelectState {
  isOpen: boolean;
  highlightedIndex: number;
  selectedValue: string | number | undefined;
}

// Input validation state
interface InputState {
  isFocused: boolean;
  hasValue: boolean;
}
```

### CSS Class Naming Convention

```css
/* BEM-like con CSS Modules */
.component { }                    /* Base */
.component--variant { }           /* Variante */
.component--size { }              /* Tamaño */
.component--disabled { }          /* Estado */
.component__element { }           /* Elemento hijo */
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Button Properties

**Property 1: Button CSS class application**
*For any* valid combination of variant (primary, secondary, outline, ghost), size (sm, md, lg), and fullWidth props, the Button SHALL render with the corresponding CSS classes applied.
**Validates: Requirements 1.1, 1.2, 1.9**

**Property 2: Button non-interactive states prevent clicks**
*For any* Button with disabled=true OR loading=true, clicking the button SHALL NOT trigger the onClick callback.
**Validates: Requirements 1.3, 1.4**

**Property 3: Button icon rendering**
*For any* Button with leftIcon and/or rightIcon props, the icons SHALL render in the correct positions (before/after children respectively).
**Validates: Requirements 1.5**

**Property 4: Button ARIA attributes**
*For any* Button with loading=true, aria-busy SHALL be "true". *For any* Button with ariaLabel prop, aria-label SHALL match the provided value.
**Validates: Requirements 1.11, 1.12**

### Input Properties

**Property 5: Input type attribute**
*For any* valid type prop (text, email, password, number, tel, url), the input element SHALL have the corresponding type attribute.
**Validates: Requirements 2.1**

**Property 6: Input state styling**
*For any* Input with error=true, success=true, or disabled=true, the corresponding CSS class SHALL be applied.
**Validates: Requirements 2.2, 2.6, 2.7**

**Property 7: Input text content rendering**
*For any* Input with label, helperText, or errorMessage props, the corresponding text content SHALL render in the appropriate element.
**Validates: Requirements 2.3, 2.5, 2.6**

**Property 8: Input controlled and uncontrolled modes**
*For any* Input in controlled mode (value/onChange), typing SHALL trigger onChange with the new value. *For any* Input in uncontrolled mode (defaultValue), the input SHALL maintain its own state.
**Validates: Requirements 2.9**

**Property 9: Input ARIA attributes**
*For any* Input with label, the label's htmlFor SHALL match the input's id. *For any* Input with error=true, aria-invalid SHALL be "true" and aria-describedby SHALL reference the error message element.
**Validates: Requirements 2.10, 2.11**

### Card Properties

**Property 10: Card composition**
*For any* Card containing CardHeader, CardBody, and/or CardFooter children, all sub-components SHALL render correctly within the Card container.
**Validates: Requirements 3.1**

**Property 11: Card variant styling**
*For any* valid variant prop (elevated, outlined, flat), the Card SHALL render with the corresponding CSS class.
**Validates: Requirements 3.2**

**Property 12: Card clickable behavior**
*For any* Card with clickable=true, clicking the Card SHALL trigger the onClick callback.
**Validates: Requirements 3.3**

**Property 13: Card sub-component props**
*For any* CardHeader with avatar and/or action props, the content SHALL render in the correct positions. *For any* CardFooter with align prop, the corresponding CSS class SHALL be applied.
**Validates: Requirements 3.4, 3.5**

### Typography Properties

**Property 14: Heading semantic rendering**
*For any* Heading with level prop (1-6), the component SHALL render the corresponding HTML element (h1-h6).
**Validates: Requirements 4.1**

**Property 15: Typography styling props**
*For any* Typography component (Heading, Text) with size, weight, color, or align props, the corresponding CSS classes SHALL be applied.
**Validates: Requirements 4.2, 4.3, 4.4, 4.5, 4.6**

**Property 16: Label props**
*For any* Label with htmlFor prop, the attribute SHALL be applied. *For any* Label with required=true, a required indicator (asterisk) SHALL be visible.
**Validates: Requirements 4.7, 4.8**

### Select Properties

**Property 17: Select options rendering**
*For any* Select with options array, all non-disabled options SHALL render in the dropdown with correct labels.
**Validates: Requirements 5.1**

**Property 18: Select controlled and uncontrolled modes**
*For any* Select in controlled mode (value/onChange), selecting an option SHALL trigger onChange with the option's value. *For any* Select in uncontrolled mode, the component SHALL maintain its own selected state.
**Validates: Requirements 5.2**

**Property 19: Select open/close behavior**
*For any* Select, clicking the trigger SHALL toggle the dropdown open state. Pressing Escape or clicking outside SHALL close the dropdown.
**Validates: Requirements 5.3, 5.6, 5.7**

**Property 20: Select keyboard navigation**
*For any* open Select, pressing Arrow Down/Up SHALL change the highlighted option. Pressing Enter SHALL select the highlighted option.
**Validates: Requirements 5.4, 5.5**

**Property 21: Select state props**
*For any* Select with error=true or disabled=true, the corresponding styling and behavior SHALL be applied. Text props (label, placeholder, helperText, errorMessage) SHALL render correctly.
**Validates: Requirements 5.8, 5.9**

**Property 22: Select ARIA attributes**
*For any* Select, the trigger SHALL have role="combobox", aria-expanded matching open state, and aria-controls referencing the listbox.
**Validates: Requirements 5.11**

## Error Handling

### Component Error States

| Component | Error Condition | Handling |
|-----------|----------------|----------|
| Button | Invalid variant/size | Use default value, log warning in dev |
| Input | Missing id with label | Auto-generate unique id using useId() |
| Card | Invalid variant | Use default 'elevated' |
| Typography | Invalid level | Clamp to 1-6 range |
| Select | Empty options array | Render disabled state with placeholder |
| Select | Invalid value | Show placeholder, don't select any option |

### Validation Strategy

```typescript
// Example: Validate Select options
function validateOptions(options: SelectOption[]): SelectOption[] {
  if (!Array.isArray(options)) {
    console.warn('Select: options must be an array');
    return [];
  }
  return options.filter(opt => 
    opt && typeof opt.value !== 'undefined' && typeof opt.label === 'string'
  );
}
```

## Testing Strategy

### Dual Testing Approach

Los componentes requieren tanto unit tests como property-based tests:

1. **Unit Tests (Vitest + React Testing Library)**
   - Verificar ejemplos específicos y edge cases
   - Probar interacciones de usuario
   - Validar atributos de accesibilidad
   - Cobertura mínima: 80%

2. **Property-Based Tests (fast-check)**
   - Verificar propiedades universales
   - Generar inputs aleatorios para variantes/tamaños
   - Mínimo 100 iteraciones por propiedad

### Test Configuration

```typescript
// vitest.config.ts - ya configurado en el proyecto
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
    },
  },
});
```

### Property Test Example

```typescript
import { fc } from 'fast-check';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

// Feature: fase-1-mvp-components, Property 1: Button CSS class application
describe('Button CSS class application', () => {
  it('applies correct classes for any valid prop combination', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('primary', 'secondary', 'outline', 'ghost'),
        fc.constantFrom('sm', 'md', 'lg'),
        fc.boolean(),
        (variant, size, fullWidth) => {
          const { container } = render(
            <Button variant={variant} size={size} fullWidth={fullWidth}>
              Test
            </Button>
          );
          const button = container.querySelector('button');
          expect(button).toHaveClass(`button--${variant}`);
          expect(button).toHaveClass(`button--${size}`);
          if (fullWidth) {
            expect(button).toHaveClass('button--fullWidth');
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Unit Test Structure

```typescript
describe('Button', () => {
  // Rendering
  it('renders children correctly');
  it('renders with default props');
  
  // Variants
  it('applies primary variant class');
  it('applies secondary variant class');
  // ... etc
  
  // Interactions
  it('calls onClick when clicked');
  it('does not call onClick when disabled');
  it('does not call onClick when loading');
  
  // Loading state
  it('shows spinner when loading');
  it('sets aria-busy when loading');
  
  // Accessibility
  it('is focusable');
  it('applies aria-label when provided');
  
  // Icons
  it('renders leftIcon before children');
  it('renders rightIcon after children');
});
```

### Coverage Requirements

| Component | Min Coverage | Focus Areas |
|-----------|-------------|-------------|
| Button | 80% | Variants, states, interactions |
| Input | 80% | Types, validation states, ARIA |
| Card | 80% | Composition, variants, clickable |
| Typography | 75% | Semantic rendering, styling |
| Select | 80% | Keyboard nav, ARIA, portal |

