# Design Document: Fase 2 Intermediate Components

## Overview

Este documento describe el diseño técnico para implementar los 8 componentes intermedios de @oopart.cl/ui-componentes: Modal, Checkbox/RadioGroup/Switch, Badge, Alert, Toast, Grid/Flex/Stack, Tabs y Accordion.

La arquitectura sigue los patrones establecidos en Fase 1:
- CSS Modules para estilos aislados
- CSS Variables para theming dinámico
- cn() helper para composición de clases
- forwardRef para acceso al DOM
- TypeScript estricto con JSDoc

Patrones adicionales introducidos en Fase 2:
- Portal Pattern (Modal, Toast)
- Compound Component Pattern (Modal, Alert, Tabs, Accordion)
- Context Pattern (Toast, Tabs, Accordion)
- Custom Hooks (useFocusTrap, useScrollLock, useClickOutside)

## Architecture

### Component Structure Pattern

Cada componente sigue la estructura estándar:

```
src/components/{ComponentName}/
├── {ComponentName}.tsx          # Lógica React + TypeScript
├── {ComponentName}.module.css   # Estilos CSS Modules
├── {ComponentName}.test.tsx     # Tests Vitest + RTL
├── {ComponentName}.property.test.tsx  # Property-based tests
├── {ComponentName}.stories.tsx  # Documentación Storybook
└── index.ts                     # Public exports
```

### Design Patterns

#### Portal Pattern (Modal, Toast)

```tsx
import { createPortal } from 'react-dom';

function Modal({ children, open }: ModalProps) {
  if (!open) return null;
  
  return createPortal(
    <div className={styles.overlay}>{children}</div>,
    document.body
  );
}
```

#### Compound Component Pattern (Tabs, Accordion, Alert)

```tsx
const TabsContext = createContext<TabsContextValue | null>(null);

function Tabs({ children, value, onChange }: TabsProps) {
  return (
    <TabsContext.Provider value={{ value, onChange }}>
      <div className={styles.tabs}>{children}</div>
    </TabsContext.Provider>
  );
}

function TabsTrigger({ value, children }: TabsTriggerProps) {
  const ctx = useContext(TabsContext);
  const isActive = ctx?.value === value;
  return (
    <button 
      role="tab" 
      aria-selected={isActive}
      onClick={() => ctx?.onChange?.(value)}
    >
      {children}
    </button>
  );
}
```

### Custom Hooks

#### useFocusTrap

```tsx
function useFocusTrap(ref: RefObject<HTMLElement>, isActive: boolean) {
  useEffect(() => {
    if (!isActive || !ref.current) return;
    
    const focusableSelector = 
      'a[href], button:not([disabled]), textarea:not([disabled]), ' +
      'input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    
    const focusableElements = ref.current.querySelectorAll(focusableSelector);
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    };
    
    ref.current.addEventListener('keydown', handleKeyDown);
    firstElement?.focus();
    
    return () => ref.current?.removeEventListener('keydown', handleKeyDown);
  }, [ref, isActive]);
}
```

#### useScrollLock

```tsx
function useScrollLock(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) return;
    
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [isLocked]);
}
```

#### useClickOutside

```tsx
function useClickOutside(ref: RefObject<HTMLElement>, handler: () => void) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      handler();
    };
    
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);
    
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
}
```

## Components and Interfaces

### Modal Component

```typescript
interface ModalProps {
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

interface ModalHeaderProps {
  children: React.ReactNode;
  /** Mostrar botón de cerrar @default true */
  closeButton?: boolean;
  className?: string;
}

interface ModalBodyProps {
  children: React.ReactNode;
  className?: string;
}

interface ModalFooterProps {
  children: React.ReactNode;
  /** Alineación del contenido @default 'right' */
  align?: 'left' | 'center' | 'right' | 'space-between';
  className?: string;
}
```

### Checkbox Component

```typescript
interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  /** Estado checked (controlled) */
  checked?: boolean;
  /** Estado inicial (uncontrolled) */
  defaultChecked?: boolean;
  /** Callback de cambio */
  onChange?: (checked: boolean) => void;
  /** Estado indeterminado */
  indeterminate?: boolean;
  /** Etiqueta del checkbox */
  label?: string;
  /** Clases adicionales */
  className?: string;
}
```

### RadioGroup Component

```typescript
interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  /** Opciones disponibles */
  options: RadioOption[];
  /** Valor seleccionado (controlled) */
  value?: string;
  /** Valor inicial (uncontrolled) */
  defaultValue?: string;
  /** Callback de cambio */
  onChange?: (value: string) => void;
  /** Nombre del grupo */
  name: string;
  /** Orientación @default 'vertical' */
  orientation?: 'horizontal' | 'vertical';
  /** Estado deshabilitado */
  disabled?: boolean;
  /** Clases adicionales */
  className?: string;
}
```

### Switch Component

```typescript
interface SwitchProps {
  /** Estado checked (controlled) */
  checked?: boolean;
  /** Estado inicial (uncontrolled) */
  defaultChecked?: boolean;
  /** Callback de cambio */
  onChange?: (checked: boolean) => void;
  /** Estado deshabilitado */
  disabled?: boolean;
  /** Etiqueta del switch */
  label?: string;
  /** Tamaño @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Clases adicionales */
  className?: string;
}
```

### Badge Component

```typescript
interface BadgeProps {
  /** Contenido del badge */
  children?: React.ReactNode;
  /** Variante visual @default 'solid' */
  variant?: 'solid' | 'outline' | 'soft';
  /** Color @default 'primary' */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  /** Tamaño @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Renderizar como dot */
  dot?: boolean;
  /** Valor máximo para números */
  max?: number;
  /** Mostrar cuando es cero @default false */
  showZero?: boolean;
  /** Badge removible */
  removable?: boolean;
  /** Callback al remover */
  onRemove?: () => void;
  /** Clases adicionales */
  className?: string;
}
```

### Alert Component

```typescript
interface AlertProps {
  /** Contenido del alert */
  children: React.ReactNode;
  /** Tipo de alert @default 'info' */
  type?: 'success' | 'warning' | 'error' | 'info';
  /** Variante visual @default 'soft' */
  variant?: 'filled' | 'outlined' | 'soft';
  /** Icono (true=auto, false=none, ReactNode=custom) */
  icon?: boolean | React.ReactNode;
  /** Alert cerrable */
  closable?: boolean;
  /** Callback al cerrar */
  onClose?: () => void;
  /** Clases adicionales */
  className?: string;
}

interface AlertTitleProps {
  children: React.ReactNode;
  className?: string;
}

interface AlertDescriptionProps {
  children: React.ReactNode;
  className?: string;
}
```

### Toast Component

```typescript
interface ToastOptions {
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

interface ToastProviderProps {
  children: React.ReactNode;
  /** Posición de los toasts @default 'top-right' */
  position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  /** Máximo de toasts simultáneos @default 3 */
  maxToasts?: number;
}

interface ToastContextValue {
  /** Mostrar un toast, retorna ID */
  toast: (options: ToastOptions) => string;
  /** Cerrar un toast específico */
  dismiss: (toastId: string) => void;
  /** Cerrar todos los toasts */
  dismissAll: () => void;
}
```

### Grid Component

```typescript
interface GridProps {
  children: React.ReactNode;
  /** Número de columnas @default 1 */
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  /** Espacio entre elementos */
  gap?: 0 | 1 | 2 | 3 | 4 | 6 | 8;
  /** Columnas responsivas por breakpoint */
  responsive?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  /** Usar auto-fill */
  autoFill?: boolean;
  /** Usar auto-fit */
  autoFit?: boolean;
  /** Clases adicionales */
  className?: string;
}

interface GridItemProps {
  children: React.ReactNode;
  /** Columnas que ocupa */
  colSpan?: 1 | 2 | 3 | 4 | 6 | 12;
  /** Filas que ocupa */
  rowSpan?: number;
  /** Clases adicionales */
  className?: string;
}
```

### Flex Component

```typescript
interface FlexProps {
  children: React.ReactNode;
  /** Dirección @default 'row' */
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  /** Justificación @default 'start' */
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';
  /** Alineación @default 'stretch' */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  /** Espacio entre elementos */
  gap?: 0 | 1 | 2 | 3 | 4 | 6 | 8;
  /** Permitir wrap */
  wrap?: boolean;
  /** Clases adicionales */
  className?: string;
}

interface StackProps extends Omit<FlexProps, 'direction'> {
  /** Alias para gap */
  spacing?: 0 | 1 | 2 | 3 | 4 | 6 | 8;
}
```

### Tabs Component

```typescript
interface TabsProps {
  children: React.ReactNode;
  /** Tab activo (controlled) */
  value?: string;
  /** Tab inicial (uncontrolled) */
  defaultValue?: string;
  /** Callback de cambio */
  onChange?: (value: string) => void;
  /** Variante visual @default 'underline' */
  variant?: 'underline' | 'enclosed' | 'soft';
  /** Orientación @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical';
  /** Clases adicionales */
  className?: string;
}

interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}

interface TabsTriggerProps {
  children: React.ReactNode;
  /** Valor único del tab */
  value: string;
  /** Tab deshabilitado */
  disabled?: boolean;
  /** Icono opcional */
  icon?: React.ReactNode;
  /** Clases adicionales */
  className?: string;
}

interface TabsContentProps {
  children: React.ReactNode;
  /** Valor del tab asociado */
  value: string;
  /** Lazy mounting */
  lazy?: boolean;
  /** Clases adicionales */
  className?: string;
}
```

### Accordion Component

```typescript
interface AccordionProps {
  children: React.ReactNode;
  /** Valor(es) abierto(s) (controlled) */
  value?: string | string[];
  /** Valor(es) inicial(es) (uncontrolled) */
  defaultValue?: string | string[];
  /** Callback de cambio */
  onChange?: (value: string | string[]) => void;
  /** Tipo: single o multiple @default 'single' */
  type?: 'single' | 'multiple';
  /** Permitir cerrar todos (solo single) @default false */
  collapsible?: boolean;
  /** Clases adicionales */
  className?: string;
}

interface AccordionItemProps {
  children: React.ReactNode;
  /** Valor único del item */
  value: string;
  /** Item deshabilitado */
  disabled?: boolean;
  /** Clases adicionales */
  className?: string;
}

interface AccordionTriggerProps {
  children: React.ReactNode;
  /** Icono (auto = chevron) */
  icon?: React.ReactNode | 'auto';
  /** Clases adicionales */
  className?: string;
}

interface AccordionContentProps {
  children: React.ReactNode;
  /** Clases adicionales */
  className?: string;
}
```

## Data Models

### Component State Management

```typescript
// Toast internal state
interface ToastState {
  id: string;
  options: ToastOptions;
  createdAt: number;
}

// Tabs context value
interface TabsContextValue {
  value: string;
  onChange: (value: string) => void;
  orientation: 'horizontal' | 'vertical';
  variant: 'underline' | 'enclosed' | 'soft';
}

// Accordion context value
interface AccordionContextValue {
  value: string | string[];
  onChange: (value: string | string[]) => void;
  type: 'single' | 'multiple';
  collapsible: boolean;
}
```

### Animation Timing

```css
/* Timing functions */
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

/* Durations */
--duration-fast: 150ms;
--duration-normal: 200ms;
--duration-slow: 300ms;
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Modal Properties

**Property 1: Modal portal rendering**
*For any* Modal with open=true, the modal content SHALL be rendered as a child of document.body (via Portal), not within the parent component's DOM tree.
**Validates: Requirements 1.1**

**Property 2: Modal compound component composition**
*For any* Modal containing ModalHeader, ModalBody, and/or ModalFooter children, all sub-components SHALL render correctly within the modal container.
**Validates: Requirements 1.2**

**Property 3: Modal size styling**
*For any* valid size prop (sm, md, lg, xl, full), the Modal SHALL apply the corresponding CSS class with correct max-width value.
**Validates: Requirements 1.3**

**Property 4: Modal open/close rendering**
*For any* Modal, when open=true the content SHALL be visible in the DOM, and when open=false no modal content SHALL be present in the DOM.
**Validates: Requirements 1.4, 1.5**

**Property 5: Modal close interactions**
*For any* open Modal with closeOnEsc=true, pressing Escape SHALL call onOpenChange(false). *For any* open Modal with closeOnOverlayClick=true, clicking the overlay SHALL call onOpenChange(false).
**Validates: Requirements 1.6, 1.7**

**Property 6: Modal focus trap**
*For any* open Modal with focusable elements, pressing Tab SHALL cycle focus only within the modal content, never escaping to elements outside.
**Validates: Requirements 1.8**

**Property 7: Modal scroll lock**
*For any* open Modal with preventScroll=true, document.body.style.overflow SHALL be 'hidden', and SHALL be restored when modal closes.
**Validates: Requirements 1.9**

**Property 8: Modal ARIA attributes**
*For any* open Modal, the container SHALL have role="dialog", aria-modal="true", and aria-labelledby referencing the ModalHeader.
**Validates: Requirements 1.11**

**Property 9: ModalFooter alignment**
*For any* valid align prop (left, center, right, space-between), the ModalFooter SHALL apply the corresponding CSS class for content alignment.
**Validates: Requirements 1.13**

### Checkbox Properties

**Property 10: Checkbox state rendering**
*For any* Checkbox with checked, unchecked, indeterminate, or disabled state, the component SHALL render the correct visual state and set aria-checked to "true", "false", or "mixed" respectively.
**Validates: Requirements 2.1, 2.4, 2.7**

**Property 11: Checkbox controlled/uncontrolled modes**
*For any* Checkbox in controlled mode (checked/onChange), clicking SHALL call onChange with toggled value. *For any* Checkbox in uncontrolled mode (defaultChecked), the component SHALL maintain its own state.
**Validates: Requirements 2.2, 2.3**

**Property 12: Checkbox disabled behavior**
*For any* Checkbox with disabled=true, clicking SHALL NOT trigger onChange and the component SHALL have disabled styling.
**Validates: Requirements 2.5**

**Property 13: Checkbox label association**
*For any* Checkbox with label prop, the label text SHALL render and be properly associated with the input via htmlFor/id.
**Validates: Requirements 2.6**

### RadioGroup Properties

**Property 14: RadioGroup options rendering**
*For any* RadioGroup with options array, all non-disabled options SHALL render with correct labels and values.
**Validates: Requirements 3.1**

**Property 15: RadioGroup selection behavior**
*For any* RadioGroup, clicking an option SHALL select it (deselecting others) and call onChange with the option's value.
**Validates: Requirements 3.2, 3.3**

**Property 16: RadioGroup keyboard navigation**
*For any* RadioGroup, Arrow Down/Right SHALL move focus to next enabled option, Arrow Up/Left SHALL move focus to previous enabled option, skipping disabled options.
**Validates: Requirements 3.4, 3.5, 3.10**

**Property 17: RadioGroup ARIA attributes**
*For any* RadioGroup, the container SHALL have role="radiogroup", and each option SHALL have role="radio" with aria-checked reflecting selection state.
**Validates: Requirements 3.7, 3.8**

**Property 18: RadioGroup orientation styling**
*For any* valid orientation prop (horizontal, vertical), the RadioGroup SHALL apply the corresponding CSS class for layout direction.
**Validates: Requirements 3.6**

### Switch Properties

**Property 19: Switch size styling**
*For any* valid size prop (sm, md, lg), the Switch SHALL apply the corresponding CSS class with correct dimensions.
**Validates: Requirements 4.2**

**Property 20: Switch toggle behavior**
*For any* Switch, clicking SHALL toggle the checked state and call onChange with the new value. *For any* disabled Switch, clicking SHALL NOT trigger onChange.
**Validates: Requirements 4.3, 4.4, 4.5**

**Property 21: Switch ARIA attributes**
*For any* Switch, the component SHALL have role="switch" and aria-checked reflecting the current state ("true" or "false").
**Validates: Requirements 4.7**

**Property 22: Switch label association**
*For any* Switch with label prop, the label text SHALL render and be properly associated with the switch control.
**Validates: Requirements 4.6**

### Badge Properties

**Property 23: Badge styling props**
*For any* valid combination of variant (solid, outline, soft), color (primary, secondary, success, warning, error, info, neutral), and size (sm, md, lg), the Badge SHALL apply the corresponding CSS classes.
**Validates: Requirements 5.1, 5.2, 5.3**

**Property 24: Badge dot rendering**
*For any* Badge with dot=true, the component SHALL render as a small dot without displaying children content.
**Validates: Requirements 5.4**

**Property 25: Badge max count display**
*For any* Badge with numeric children exceeding max prop, the displayed text SHALL be "{max}+" (e.g., "99+").
**Validates: Requirements 5.5**

**Property 26: Badge removable behavior**
*For any* Badge with removable=true, an X button SHALL render and clicking it SHALL call onRemove.
**Validates: Requirements 5.6**

**Property 27: Badge zero visibility**
*For any* Badge with children=0 and showZero=false, the Badge SHALL not render. *For any* Badge with children=0 and showZero=true, the Badge SHALL render showing "0".
**Validates: Requirements 5.7**

### Alert Properties

**Property 28: Alert type and variant styling**
*For any* valid combination of type (success, warning, error, info) and variant (filled, outlined, soft), the Alert SHALL apply the corresponding CSS classes and colors.
**Validates: Requirements 6.1, 6.2**

**Property 29: Alert compound composition**
*For any* Alert containing AlertTitle and/or AlertDescription children, all sub-components SHALL render correctly within the alert container.
**Validates: Requirements 6.3**

**Property 30: Alert icon rendering**
*For any* Alert with icon=true or icon=undefined, an auto-icon based on type SHALL render. *For any* Alert with icon as ReactNode, that custom icon SHALL render. *For any* Alert with icon=false, no icon SHALL render.
**Validates: Requirements 6.4, 6.5, 6.6**

**Property 31: Alert closable behavior**
*For any* Alert with closable=true, an X button SHALL render and clicking it SHALL call onClose.
**Validates: Requirements 6.7**

**Property 32: Alert ARIA role**
*For any* Alert with type="error", role SHALL be "alert". *For any* Alert with other types, role SHALL be "status".
**Validates: Requirements 6.8**

### Toast Properties

**Property 33: Toast lifecycle management**
*For any* toast created via toast(), it SHALL appear in the toast list. When duration > 0, it SHALL auto-dismiss after duration ms. When duration = 0, it SHALL persist until manually dismissed. Clicking close SHALL dismiss immediately.
**Validates: Requirements 7.3, 7.6, 7.7, 7.9**

**Property 34: Toast type styling**
*For any* valid type (success, warning, error, info), the Toast SHALL apply the corresponding CSS classes and icon.
**Validates: Requirements 7.4**

**Property 35: Toast position rendering**
*For any* valid position prop on ToastProvider, toasts SHALL render in the corresponding screen position.
**Validates: Requirements 7.5**

**Property 36: Toast max limit**
*For any* ToastProvider with maxToasts prop, the number of visible toasts SHALL never exceed maxToasts. Oldest toasts SHALL be dismissed when limit is reached.
**Validates: Requirements 7.8**

**Property 37: Toast portal rendering**
*For any* active toast, the toast container SHALL be rendered as a child of document.body via Portal.
**Validates: Requirements 7.10**

**Property 38: Toast action button**
*For any* toast with action prop, an action button with the specified label SHALL render and clicking it SHALL call action.onClick.
**Validates: Requirements 7.12**

**Property 39: Toast memory cleanup**
*For any* dismissed toast, all associated timers and references SHALL be cleaned up, preventing memory leaks.
**Validates: Requirements 7.13**

### Grid Properties

**Property 40: Grid columns styling**
*For any* valid cols prop (1, 2, 3, 4, 6, 12), the Grid SHALL apply CSS Grid with the corresponding number of columns.
**Validates: Requirements 8.1**

**Property 41: Grid gap styling**
*For any* valid gap prop, the Grid SHALL apply the corresponding gap spacing using CSS Grid gap property.
**Validates: Requirements 8.2**

**Property 42: Grid auto-fill/auto-fit**
*For any* Grid with autoFill=true, grid-template-columns SHALL use repeat(auto-fill, ...). *For any* Grid with autoFit=true, grid-template-columns SHALL use repeat(auto-fit, ...).
**Validates: Requirements 8.4, 8.5**

**Property 43: GridItem span styling**
*For any* GridItem with colSpan prop, grid-column SHALL span the specified number of columns. *For any* GridItem with rowSpan prop, grid-row SHALL span the specified number of rows.
**Validates: Requirements 8.6, 8.7**

### Flex Properties

**Property 44: Flex direction styling**
*For any* valid direction prop (row, column, row-reverse, column-reverse), the Flex SHALL apply the corresponding flex-direction CSS property.
**Validates: Requirements 9.1**

**Property 45: Flex justify and align styling**
*For any* valid justify prop, the Flex SHALL apply the corresponding justify-content. *For any* valid align prop, the Flex SHALL apply the corresponding align-items.
**Validates: Requirements 9.2, 9.3**

**Property 46: Flex gap and wrap styling**
*For any* valid gap prop, the Flex SHALL apply the corresponding gap spacing. *For any* Flex with wrap=true, flex-wrap SHALL be set.
**Validates: Requirements 9.4, 9.5**

**Property 47: Stack as Flex alias**
*For any* Stack component, it SHALL render as Flex with direction="column" by default. The spacing prop SHALL work as an alias for gap.
**Validates: Requirements 9.6, 9.7**

### Tabs Properties

**Property 48: Tabs compound composition**
*For any* Tabs containing TabsList, TabsTrigger, and TabsContent children, all sub-components SHALL render correctly and share state via context.
**Validates: Requirements 10.1**

**Property 49: Tabs selection behavior**
*For any* Tabs, clicking a TabsTrigger SHALL activate that tab and show the corresponding TabsContent. onChange SHALL be called with the new value.
**Validates: Requirements 10.2, 10.5**

**Property 50: Tabs variant and orientation styling**
*For any* valid variant (underline, enclosed, soft) and orientation (horizontal, vertical), the Tabs SHALL apply the corresponding CSS classes.
**Validates: Requirements 10.3, 10.4**

**Property 51: Tabs keyboard navigation**
*For any* horizontal Tabs, Arrow Left/Right SHALL navigate between tabs. *For any* vertical Tabs, Arrow Up/Down SHALL navigate. Home SHALL focus first tab, End SHALL focus last tab.
**Validates: Requirements 10.6, 10.7, 10.8, 10.9**

**Property 52: Tabs lazy mounting**
*For any* TabsContent with lazy=true, the content SHALL not be in the DOM until the tab is first activated, then SHALL remain mounted.
**Validates: Requirements 10.10**

**Property 53: Tabs ARIA attributes**
*For any* Tabs, TabsList SHALL have role="tablist". TabsTrigger SHALL have role="tab", aria-selected, and aria-controls. TabsContent SHALL have role="tabpanel" and aria-labelledby.
**Validates: Requirements 10.11, 10.12, 10.13**

### Accordion Properties

**Property 54: Accordion compound composition**
*For any* Accordion containing AccordionItem, AccordionTrigger, and AccordionContent children, all sub-components SHALL render correctly and share state via context.
**Validates: Requirements 11.1**

**Property 55: Accordion type behavior**
*For any* Accordion with type="single", only one item SHALL be open at a time (value is string). *For any* Accordion with type="multiple", multiple items can be open (value is string[]).
**Validates: Requirements 11.2, 11.4, 11.5**

**Property 56: Accordion collapsible behavior**
*For any* Accordion with type="single" and collapsible=true, clicking the open item SHALL close it (allowing empty state). Without collapsible, one item SHALL always remain open.
**Validates: Requirements 11.6**

**Property 57: Accordion toggle behavior**
*For any* AccordionTrigger, clicking or pressing Enter/Space SHALL toggle that item's open state and call onChange.
**Validates: Requirements 11.7, 11.8**

**Property 58: Accordion keyboard navigation**
*For any* Accordion, Arrow Down SHALL focus next trigger, Arrow Up SHALL focus previous trigger, cycling through all enabled triggers.
**Validates: Requirements 11.9, 11.10**

**Property 59: Accordion ARIA attributes**
*For any* AccordionTrigger, aria-expanded SHALL reflect open state and aria-controls SHALL reference the content. AccordionContent SHALL have role="region" and aria-labelledby referencing the trigger.
**Validates: Requirements 11.13, 11.14**

## Error Handling

### Component Error States

| Component | Error Condition | Handling |
|-----------|----------------|----------|
| Modal | Missing onOpenChange | Log warning, modal won't close |
| Checkbox | Invalid indeterminate with checked | indeterminate takes precedence |
| RadioGroup | Empty options array | Render empty container |
| RadioGroup | Invalid value | No option selected |
| Switch | Missing onChange in controlled | Log warning |
| Badge | Negative number | Display as-is |
| Alert | Invalid type | Default to 'info' |
| Toast | Missing ToastProvider | Throw error with helpful message |
| Toast | Invalid duration | Default to 5000ms |
| Grid | Invalid cols value | Default to 1 |
| Tabs | Missing value in TabsTrigger | Log warning, skip tab |
| Accordion | Mismatched type and value | Coerce value to correct type |

### Validation Strategy

```typescript
// Example: Validate Toast options
function validateToastOptions(options: ToastOptions): ToastOptions {
  return {
    ...options,
    type: ['success', 'warning', 'error', 'info'].includes(options.type ?? '') 
      ? options.type 
      : 'info',
    duration: typeof options.duration === 'number' && options.duration >= 0
      ? options.duration
      : 5000,
  };
}

// Example: Validate Accordion value based on type
function validateAccordionValue(
  value: string | string[] | undefined,
  type: 'single' | 'multiple'
): string | string[] {
  if (type === 'single') {
    return Array.isArray(value) ? value[0] ?? '' : value ?? '';
  }
  return Array.isArray(value) ? value : value ? [value] : [];
}
```

## Testing Strategy

### Dual Testing Approach

Los componentes requieren tanto unit tests como property-based tests:

1. **Unit Tests (Vitest + React Testing Library)**
   - Verificar ejemplos específicos y edge cases
   - Probar interacciones de usuario (click, keyboard)
   - Validar atributos de accesibilidad
   - Cobertura mínima: 80%

2. **Property-Based Tests (fast-check)**
   - Verificar propiedades universales
   - Generar inputs aleatorios para variantes/tamaños/estados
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

### Property Test Examples

```typescript
import { fc } from 'fast-check';
import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';

// Feature: fase-2-intermediate-components, Property 23: Badge styling props
describe('Badge styling props', () => {
  it('applies correct classes for any valid prop combination', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('solid', 'outline', 'soft'),
        fc.constantFrom('primary', 'secondary', 'success', 'warning', 'error', 'info', 'neutral'),
        fc.constantFrom('sm', 'md', 'lg'),
        (variant, color, size) => {
          const { container } = render(
            <Badge variant={variant} color={color} size={size}>Test</Badge>
          );
          const badge = container.firstChild;
          expect(badge).toHaveClass(`badge--${variant}`);
          expect(badge).toHaveClass(`badge--${color}`);
          expect(badge).toHaveClass(`badge--${size}`);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// Feature: fase-2-intermediate-components, Property 25: Badge max count display
describe('Badge max count display', () => {
  it('displays max+ when children exceeds max', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 999 }),
        fc.integer({ min: 1, max: 99 }),
        (value, max) => {
          fc.pre(value > max); // Only test when value exceeds max
          render(<Badge max={max}>{value}</Badge>);
          expect(screen.getByText(`${max}+`)).toBeInTheDocument();
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Unit Test Structure

```typescript
describe('Modal', () => {
  // Rendering
  it('renders nothing when open is false');
  it('renders content when open is true');
  it('renders in portal (document.body)');
  
  // Compound components
  it('renders ModalHeader correctly');
  it('renders ModalBody correctly');
  it('renders ModalFooter correctly');
  
  // Sizes
  it('applies sm size class');
  it('applies md size class');
  // ... etc
  
  // Interactions
  it('calls onOpenChange when Escape is pressed');
  it('calls onOpenChange when overlay is clicked');
  it('does not close on Escape when closeOnEsc is false');
  
  // Focus trap
  it('traps focus within modal');
  it('focuses first focusable element on open');
  
  // Scroll lock
  it('locks body scroll when open');
  it('restores body scroll when closed');
  
  // Accessibility
  it('has role="dialog"');
  it('has aria-modal="true"');
  it('has aria-labelledby pointing to header');
});
```

### Coverage Requirements

| Component | Min Coverage | Focus Areas |
|-----------|-------------|-------------|
| Modal | 85% | Portal, focus trap, scroll lock, ARIA |
| Checkbox | 80% | States, indeterminate, controlled/uncontrolled |
| RadioGroup | 80% | Selection, keyboard nav, ARIA |
| Switch | 80% | Toggle, sizes, ARIA |
| Badge | 75% | Variants, max count, removable |
| Alert | 80% | Types, variants, icons, closable |
| Toast | 85% | Lifecycle, auto-dismiss, memory leaks |
| Grid | 70% | Columns, gap, responsive |
| Flex/Stack | 70% | Direction, justify, align, gap |
| Tabs | 85% | Selection, keyboard nav, lazy, ARIA |
| Accordion | 85% | Types, collapsible, keyboard nav, ARIA |
