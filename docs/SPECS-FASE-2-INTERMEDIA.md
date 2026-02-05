<!--
Ruta: docs/SPECS-FASE-2-INTERMEDIA.md
Especificaciones técnicas - Fase 2: Intermedia
-->

# Especificaciones Técnicas - Fase 2: Intermedia

**Proyecto:** @oopart.cl/ui-componentes  
**Versión:** 0.5.0  
**Timeline:** Semanas 4-5 (post-MVP)  
**Objetivo:** Componentes complejos de feedback, navegación y layouts

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Design](#design)
3. [Tasks](#tasks)

---

## Requirements

### 1.1 Overview

Implementar 8 componentes intermedios que expanden la funcionalidad del design system con elementos de navegación, feedback visual, y sistemas de layout.

**Pre-requisito:** Fase 1 MVP completada (Button, Input, Card, Typography, Select)

### 1.2 Functional Requirements

#### FR-006: Modal/Dialog Component

**Descripción:** Ventana modal overlay para contenido importante que requiere atención del usuario.

**Casos de uso:**
- UC-023: Usuario abre modal para confirmar acción destructiva
- UC-024: Usuario cierra modal con botón X, overlay click, o tecla Esc
- UC-025: Usuario ve formulario en modal con múltiples pasos
- UC-026: Usuario no puede interactuar con contenido detrás del modal (focus trap)
- UC-027: Usuario navega con Tab solo dentro del modal

**Criterios de aceptación:**
- ✅ Overlay semi-transparente con backdrop blur
- ✅ Componentes: Modal, ModalHeader, ModalBody, ModalFooter
- ✅ Tamaños: sm (400px), md (600px), lg (800px), xl (1000px), full
- ✅ Cierre: X button, Esc key, overlay click (configurable)
- ✅ Focus trap (Tab cicla dentro del modal)
- ✅ Animaciones: fade in/out, scale
- ✅ Portal rendering (fuera del DOM principal)
- ✅ Scroll lock en body cuando modal abierto
- ✅ Accesibilidad: role="dialog", aria-modal, aria-labelledby
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-007: Checkbox/Radio/Switch Components

**Descripción:** Componentes de selección con estados visuales claros.

**Casos de uso:**
- UC-028: Usuario selecciona múltiples opciones con checkboxes
- UC-029: Usuario selecciona una opción de grupo con radio buttons
- UC-030: Usuario activa/desactiva setting con switch
- UC-031: Usuario ve estado intermedio en checkbox (indeterminate)
- UC-032: Usuario navega y selecciona con teclado

**Criterios de aceptación:**

**Checkbox:**
- ✅ Estados: checked, unchecked, indeterminate, disabled
- ✅ Props: checked, defaultChecked, onChange, label, disabled, indeterminate
- ✅ Accesibilidad: aria-checked, aria-label

**Radio:**
- ✅ RadioGroup para manejo de selección única
- ✅ Props: value, defaultValue, onChange, name, disabled
- ✅ Navegación con Arrow keys dentro del grupo

**Switch:**
- ✅ Visual distintivo (toggle slider)
- ✅ Estados: on, off, disabled
- ✅ Accesibilidad: role="switch", aria-checked

**Todos:**
- ✅ Animaciones suaves en transición
- ✅ Focus visible
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-008: Badge Component

**Descripción:** Indicador visual pequeño para notificaciones, estados, o categorías.

**Casos de uso:**
- UC-033: Usuario ve contador de notificaciones en icono
- UC-034: Usuario identifica estado con badge de color (success, warning, error)
- UC-035: Usuario ve badge en esquina de avatar (online/offline)
- UC-036: Usuario ve badge removible como tag

**Criterios de aceptación:**
- ✅ Variantes: solid, outline, soft
- ✅ Colors: primary, secondary, success, warning, error, info, neutral
- ✅ Sizes: sm, md, lg
- ✅ Posición: standalone, dot (pequeño), positioned (esquina)
- ✅ Removible (opcional): con botón X y onRemove callback
- ✅ Contenido: texto o número
- ✅ Max count: badge numérico con "99+"
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-009: Alert Component

**Descripción:** Mensaje de feedback contextual para informar estados importantes.

**Casos de uso:**
- UC-037: Usuario ve alert de éxito después de acción
- UC-038: Usuario ve alert de error con mensaje descriptivo
- UC-039: Usuario cierra alert con botón X
- UC-040: Usuario ve alert con acción adicional (botón)

**Criterios de aceptación:**
- ✅ Tipos: success, warning, error, info
- ✅ Componentes: Alert, AlertTitle, AlertDescription
- ✅ Iconos automáticos por tipo (configurable)
- ✅ Cerrable (opcional): botón X con onClose
- ✅ Acciones: slot para botones adicionales
- ✅ Variantes: filled, outlined, soft
- ✅ Accesibilidad: role="alert" o role="status"
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-010: Toast Component

**Descripción:** Notificación temporal no-intrusiva que aparece y desaparece automáticamente.

**Casos de uso:**
- UC-041: Usuario ve toast de éxito después de guardar
- UC-042: Toast desaparece automáticamente después de 5 segundos
- UC-043: Usuario cierra toast manualmente antes del timeout
- UC-044: Usuario ve múltiples toasts apilados
- UC-045: Usuario ve toast con acción (botón "Deshacer")

**Criterios de aceptación:**
- ✅ Sistema de toasts con ToastProvider
- ✅ Hook useToast() para disparar toasts programáticamente
- ✅ Tipos: success, warning, error, info
- ✅ Posiciones: top-left, top-center, top-right, bottom-left, bottom-center, bottom-right
- ✅ Auto-dismiss configurable (default 5s)
- ✅ Máximo de toasts simultáneos (default 3)
- ✅ Animaciones: slide in/out, fade
- ✅ Cerrable manualmente
- ✅ Acciones opcionales (botones)
- ✅ Portal rendering
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-011: Grid/Flex Container Components

**Descripción:** Componentes de layout para estructurar contenido responsive.

**Casos de uso:**
- UC-046: Usuario ve layout de 3 columnas responsive (Grid)
- UC-047: Usuario ve elementos alineados horizontalmente (Flex)
- UC-048: Layout se adapta a diferentes breakpoints
- UC-049: Usuario ve gaps consistentes entre elementos

**Criterios de aceptación:**

**Grid:**
- ✅ Props: cols (1-12), gap, colSpan (para items)
- ✅ Responsive: breakpoints (sm, md, lg, xl)
- ✅ Auto-fill y auto-fit modes

**Flex:**
- ✅ Props: direction, justify, align, gap, wrap
- ✅ Responsive breakpoints
- ✅ FlexItem con grow, shrink, basis

**Stack (Flex vertical):**
- ✅ Shorthand para direction="column"
- ✅ Props: spacing, align, divider

**Todos:**
- ✅ CSS Grid y Flexbox nativos
- ✅ Tests >70% cobertura
- ✅ Storybook stories documentados

---

#### FR-012: Tabs Component

**Descripción:** Navegación por pestañas para organizar contenido relacionado.

**Casos de uso:**
- UC-050: Usuario cambia entre tabs con click
- UC-051: Usuario navega tabs con Arrow keys
- UC-052: Usuario ve tab activo visual distintivo
- UC-053: Usuario ve contenido lazy-loaded al cambiar tab

**Criterios de aceptación:**
- ✅ Componentes: Tabs, TabsList, TabsTrigger, TabsContent
- ✅ Variantes: underline, enclosed, soft
- ✅ Orientación: horizontal, vertical
- ✅ Props: value, defaultValue, onChange
- ✅ Navegación con teclado: Arrow Left/Right (horizontal), Up/Down (vertical)
- ✅ Lazy mounting de contenido (opcional)
- ✅ Tabs con iconos
- ✅ Accesibilidad: role="tablist", role="tab", aria-selected
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-013: Accordion Component

**Descripción:** Contenedor expandible/colapsable para mostrar contenido de forma progresiva.

**Casos de uso:**
- UC-054: Usuario expande item de accordion con click
- UC-055: Usuario ve solo un item abierto a la vez (collapsible)
- UC-056: Usuario expande múltiples items simultáneamente (no collapsible)
- UC-057: Usuario navega con teclado entre items

**Criterios de aceptación:**
- ✅ Componentes: Accordion, AccordionItem, AccordionTrigger, AccordionContent
- ✅ Mode: single (uno abierto), multiple (varios abiertos)
- ✅ Props: value, defaultValue, onChange, collapsible
- ✅ Animaciones: expand/collapse suaves
- ✅ Navegación con teclado: Tab, Enter, Space, Arrow Up/Down
- ✅ Iconos: chevron animado
- ✅ Accesibilidad: role="region", aria-expanded, aria-controls
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

### 1.3 Non-Functional Requirements

#### NFR-005: Performance
- Modal: Rendering < 50ms
- Toast: No memory leaks con múltiples toasts
- Tabs/Accordion: Lazy loading efectivo
- Grid/Flex: No layout shift

#### NFR-006: Animations
- 60fps en todas las animaciones
- Respeta prefers-reduced-motion
- Timing: 150-300ms para UX óptima

#### NFR-007: Accessibility
- Focus management robusto (Modal, Tabs)
- Keyboard navigation completa
- ARIA patterns correctos
- Screen reader tested

#### NFR-008: Responsive
- Mobile-first approach
- Touch-friendly targets (44x44px mínimo)
- Breakpoints consistentes: sm(640), md(768), lg(1024), xl(1280)

---

## Design

### 2.1 Architecture Patterns

#### Portal Pattern (Modal, Toast)

```tsx
// Renderizar fuera del DOM principal
import { createPortal } from 'react-dom';

function Modal({ children, isOpen }) {
  if (!isOpen) return null;
  
  return createPortal(
    <div className="modal-overlay">{children}</div>,
    document.body
  );
}
```

#### Compound Component Pattern (Tabs, Accordion)

```tsx
// Componentes que trabajan juntos
<Tabs value="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

#### Context Pattern (Toast, Tabs, Accordion)

```tsx
// Estado compartido entre componentes
const TabsContext = createContext();

function Tabs({ children, value, onChange }) {
  return (
    <TabsContext.Provider value={{ value, onChange }}>
      {children}
    </TabsContext.Provider>
  );
}
```

---

### 2.2 Component APIs

#### Modal API

```tsx
interface ModalProps {
  // State
  open: boolean;
  onOpenChange: (open: boolean) => void;
  
  // Layout
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  centered?: boolean;
  
  // Behavior
  closeOnEsc?: boolean;
  closeOnOverlayClick?: boolean;
  preventScroll?: boolean;
  
  // Styling
  className?: string;
  overlayClassName?: string;
  
  // Children
  children: React.ReactNode;
}

interface ModalHeaderProps {
  children: React.ReactNode;
  closeButton?: boolean;
  onClose?: () => void;
}

interface ModalBodyProps {
  children: React.ReactNode;
  className?: string;
}

interface ModalFooterProps {
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right' | 'space-between';
}
```

**Composición:**
```tsx
<Modal open={isOpen} onOpenChange={setIsOpen} size="md">
  <ModalHeader closeButton>Confirmar acción</ModalHeader>
  <ModalBody>¿Estás seguro de eliminar este item?</ModalBody>
  <ModalFooter align="right">
    <Button variant="ghost" onClick={() => setIsOpen(false)}>
      Cancelar
    </Button>
    <Button variant="primary" onClick={handleConfirm}>
      Confirmar
    </Button>
  </ModalFooter>
</Modal>
```

---

#### Checkbox/Radio/Switch APIs

**Checkbox:**
```tsx
interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  indeterminate?: boolean;
  disabled?: boolean;
  label?: string;
  name?: string;
  value?: string;
  required?: boolean;
  className?: string;
}
```

**Radio:**
```tsx
interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options: RadioOption[];
  name: string;
  disabled?: boolean;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}
```

**Switch:**
```tsx
interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}
```

---

#### Badge API

```tsx
interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'solid' | 'outline' | 'soft';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  max?: number; // Para badges numéricos
  showZero?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  className?: string;
}
```

**Composición:**
```tsx
// Standalone
<Badge color="success">Activo</Badge>

// Positioned (sobre otro elemento)
<div style={{ position: 'relative' }}>
  <IconButton icon={<BellIcon />} />
  <Badge color="error" style={{ position: 'absolute', top: 0, right: 0 }}>
    5
  </Badge>
</div>

// Dot badge
<Badge dot color="success" />
```

---

#### Alert API

```tsx
interface AlertProps {
  children: React.ReactNode;
  type?: 'success' | 'warning' | 'error' | 'info';
  variant?: 'filled' | 'outlined' | 'soft';
  closable?: boolean;
  onClose?: () => void;
  icon?: React.ReactNode | boolean; // true = auto icon
  className?: string;
}

interface AlertTitleProps {
  children: React.ReactNode;
}

interface AlertDescriptionProps {
  children: React.ReactNode;
}
```

**Composición:**
```tsx
<Alert type="error" closable onClose={handleClose}>
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>
    No se pudo guardar los cambios. Por favor intenta nuevamente.
  </AlertDescription>
</Alert>
```

---

#### Toast API

```tsx
interface ToastOptions {
  title?: string;
  description?: string;
  type?: 'success' | 'warning' | 'error' | 'info';
  duration?: number; // ms, 0 = no auto-dismiss
  action?: {
    label: string;
    onClick: () => void;
  };
  closable?: boolean;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => string; // returns toast id
  dismiss: (toastId: string) => void;
  dismissAll: () => void;
}

// Hook
function useToast(): ToastContextValue;
```

**Uso:**
```tsx
function MyComponent() {
  const { toast } = useToast();
  
  const handleSave = () => {
    // ... save logic
    toast({
      title: 'Guardado exitoso',
      description: 'Los cambios se guardaron correctamente',
      type: 'success',
      duration: 5000,
    });
  };
  
  return <Button onClick={handleSave}>Guardar</Button>;
}
```

**Provider:**
```tsx
<ToastProvider position="top-right" maxToasts={3}>
  <App />
</ToastProvider>
```

---

#### Grid/Flex APIs

**Grid:**
```tsx
interface GridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: 0 | 1 | 2 | 3 | 4 | 6 | 8;
  responsive?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  autoFill?: boolean; // grid-template-columns: repeat(auto-fill, ...)
  autoFit?: boolean;
  className?: string;
}

interface GridItemProps {
  children: React.ReactNode;
  colSpan?: 1 | 2 | 3 | 4 | 6 | 12;
  rowSpan?: number;
  className?: string;
}
```

**Flex:**
```tsx
interface FlexProps {
  children: React.ReactNode;
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  gap?: 0 | 1 | 2 | 3 | 4 | 6 | 8;
  wrap?: boolean;
  className?: string;
}

interface StackProps extends Omit<FlexProps, 'direction'> {
  // Alias for Flex with direction="column"
}
```

---

#### Tabs API

```tsx
interface TabsProps {
  children: React.ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'underline' | 'enclosed' | 'soft';
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}

interface TabsTriggerProps {
  children: React.ReactNode;
  value: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

interface TabsContentProps {
  children: React.ReactNode;
  value: string;
  lazy?: boolean; // Mount on first activation
  className?: string;
}
```

**Composición:**
```tsx
<Tabs value={activeTab} onChange={setActiveTab} variant="underline">
  <TabsList>
    <TabsTrigger value="tab1" icon={<Icon1 />}>Tab 1</TabsTrigger>
    <TabsTrigger value="tab2" icon={<Icon2 />}>Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1" lazy>Content 1</TabsContent>
  <TabsContent value="tab2" lazy>Content 2</TabsContent>
</Tabs>
```

---

#### Accordion API

```tsx
interface AccordionProps {
  children: React.ReactNode;
  value?: string | string[]; // single o multiple values
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  type?: 'single' | 'multiple';
  collapsible?: boolean; // Allow closing all items
  className?: string;
}

interface AccordionItemProps {
  children: React.ReactNode;
  value: string;
  disabled?: boolean;
  className?: string;
}

interface AccordionTriggerProps {
  children: React.ReactNode;
  icon?: React.ReactNode | 'auto'; // auto = chevron
  className?: string;
}

interface AccordionContentProps {
  children: React.ReactNode;
  className?: string;
}
```

**Composición:**
```tsx
<Accordion type="single" collapsible defaultValue="item1">
  <AccordionItem value="item1">
    <AccordionTrigger icon="auto">¿Qué es React?</AccordionTrigger>
    <AccordionContent>
      React es una librería de JavaScript para construir interfaces de usuario.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="item2">
    <AccordionTrigger>¿Qué es TypeScript?</AccordionTrigger>
    <AccordionContent>
      TypeScript es un superset tipado de JavaScript.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

---

### 2.3 Advanced Patterns

#### Focus Trap (Modal)

```tsx
function useFocusTrap(ref: React.RefObject<HTMLElement>, isActive: boolean) {
  useEffect(() => {
    if (!isActive) return;
    
    const element = ref.current;
    if (!element) return;
    
    const focusableElements = element.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };
    
    element.addEventListener('keydown', handleTab);
    firstElement?.focus();
    
    return () => element.removeEventListener('keydown', handleTab);
  }, [ref, isActive]);
}
```

#### Click Outside (Modal, Toast)

```tsx
function useClickOutside(
  ref: React.RefObject<HTMLElement>,
  handler: () => void
) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }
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

#### Scroll Lock (Modal)

```tsx
function useScrollLock(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) return;
    
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    
    // Prevent layout shift from scrollbar disappearing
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

---

### 2.4 Animation Guidelines

**Timing functions:**
```css
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

**Modal animations:**
```css
/* Fade + Scale */
@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.modal {
  animation: modalIn 200ms var(--ease-out);
}
```

**Accordion animations:**
```css
/* Height transition con max-height */
.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 300ms var(--ease-in-out);
}

.accordion-content[data-state='open'] {
  max-height: 500px; /* Ajustar según contenido */
}
```

**Respect prefers-reduced-motion:**
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

### 2.5 Accessibility Patterns

**Modal ARIA:**
```tsx
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
>
  <h2 id="modal-title">Título</h2>
  <p id="modal-description">Descripción</p>
</div>
```

**Tabs ARIA:**
```tsx
<div role="tablist" aria-label="Tabs">
  <button
    role="tab"
    aria-selected={isActive}
    aria-controls="panel-id"
    id="tab-id"
  >
    Tab
  </button>
</div>
<div role="tabpanel" id="panel-id" aria-labelledby="tab-id">
  Content
</div>
```

**Accordion ARIA:**
```tsx
<button
  aria-expanded={isOpen}
  aria-controls="content-id"
  id="trigger-id"
>
  Trigger
</button>
<div
  role="region"
  id="content-id"
  aria-labelledby="trigger-id"
  hidden={!isOpen}
>
  Content
</div>
```

---

## Tasks

### 3.1 Pre-requisitos

**Antes de empezar Fase 2:**
- [ ] Fase 1 MVP completada y funcionando
- [ ] Todos los tests de Fase 1 pasan
- [ ] Build de Fase 1 exitoso
- [ ] v0.1.0 publicado en GitHub Packages

---

### 3.2 Task List - Modal Component

**Estimación:** 5-6 horas

#### TASK-MOD-001: Generar estructura
```bash
pnpm create:comp Modal
```

#### TASK-MOD-002: Implementar componente

**Prompt para Claude:**
```
Implementa Modal component con patrón compound:

Componentes:
- Modal (principal): open, onOpenChange, size, closeOnEsc, closeOnOverlayClick, preventScroll
- ModalHeader: children, closeButton, onClose
- ModalBody: children
- ModalFooter: children, align

Funcionalidades críticas:
- Portal rendering (createPortal a document.body)
- Focus trap (custom hook)
- Scroll lock (custom hook)
- Click outside para cerrar
- ESC key para cerrar
- Animaciones fade + scale
- Overlay con backdrop-filter: blur

Hooks necesarios:
- useFocusTrap(modalRef, open)
- useScrollLock(open)
- useClickOutside(modalRef, onClose)

ARIA:
- role="dialog"
- aria-modal="true"
- aria-labelledby apuntando a ModalHeader
```

#### TASK-MOD-003: Implementar estilos

**Prompt para Claude:**
```
Estilos Modal:

Overlay:
- position: fixed, inset: 0, z-index: var(--z-modal-backdrop)
- background: rgba(0,0,0,0.5)
- backdrop-filter: blur(4px)
- animation: fadeIn 200ms

Modal container:
- position: fixed, inset: 0, z-index: var(--z-modal)
- display: flex, align-items: center, justify-content: center
- padding: var(--spacing-4)

Modal content:
- background: var(--color-background)
- border-radius: var(--radius-xl)
- box-shadow: var(--shadow-xl)
- max-height: 90vh, overflow-y: auto
- animation: fadeIn + scaleIn 200ms

Sizes:
- sm: max-width 400px
- md: max-width 600px
- lg: max-width 800px
- xl: max-width 1000px
- full: width 100%, height 100%

Responsive: Stack en mobile, center en desktop
```

#### TASK-MOD-004: Crear tests

**Tests requeridos:**
- Modal abre cuando open=true
- Modal cierra cuando open=false
- Cierra con ESC key (si closeOnEsc=true)
- Cierra con overlay click (si closeOnOverlayClick=true)
- Focus trap funciona (Tab cicla dentro)
- Scroll lock activo cuando abierto
- ARIA attributes correctos
- Animaciones ejecutan

#### TASK-MOD-005: Crear stories

**Stories:**
- Basic Modal
- Sizes (sm, md, lg, xl, full)
- With Form
- Confirmation Dialog
- Nested Modals (edge case)
- Long Content (scroll)

#### TASK-MOD-006: Exportar
```tsx
export { Modal, ModalHeader, ModalBody, ModalFooter } from './components/Modal';
export type { ModalProps, ModalHeaderProps, ModalBodyProps, ModalFooterProps } from './components/Modal';
```

---

### 3.3 Task List - Checkbox/Radio/Switch

**Estimación:** 4-5 horas

#### TASK-CHK-001: Generar estructuras
```bash
pnpm create:comp Checkbox
pnpm create:comp Radio
pnpm create:comp Switch
```

#### TASK-CHK-002: Implementar Checkbox

**Prompt para Claude:**
```
Implementa Checkbox:

Props: checked, defaultChecked, onChange, indeterminate, disabled, label, name, value, required

Funcionalidades:
- Componente controlado y no controlado
- Estado indeterminate (usando ref)
- Custom checkbox visual (no <input type="checkbox"> visible)
- Label asociado con htmlFor

Visual:
- Cuadrado con border
- Checkmark icon cuando checked
- Dash icon cuando indeterminate
- Animación de checkmark (scale + opacity)

ARIA:
- aria-checked="true|false|mixed"
- aria-label si no hay label visible
```

#### TASK-CHK-003: Implementar Radio/RadioGroup

**Prompt para Claude:**
```
Implementa Radio system:

RadioGroup props: value, defaultValue, onChange, options, name, disabled, orientation

Radio (interno): value, label, disabled

Funcionalidades:
- RadioGroup maneja estado compartido con Context
- Solo una opción seleccionada a la vez
- Navegación con Arrow keys (Left/Right o Up/Down según orientación)
- Custom radio visual

Visual:
- Círculo con border
- Círculo interno cuando selected
- Animación scale

ARIA:
- role="radiogroup"
- role="radio" en cada opción
- aria-checked="true|false"
```

#### TASK-CHK-004: Implementar Switch

**Prompt para Claude:**
```
Implementa Switch (toggle):

Props: checked, defaultChecked, onChange, disabled, label, size

Visual distintivo:
- Track (fondo rectangular redondeado)
- Thumb (círculo que se desliza)
- Animación smooth en transición

Sizes:
- sm: height 20px, width 36px
- md: height 24px, width 44px
- lg: height 28px, width 52px

Colors:
- Unchecked: var(--color-gray-300)
- Checked: var(--color-primary-500)

ARIA:
- role="switch"
- aria-checked="true|false"
```

#### TASK-CHK-005: Crear tests
- Checkbox: Toggle on click, indeterminate state, disabled
- Radio: Single selection, keyboard navigation
- Switch: Toggle, animations, sizes

#### TASK-CHK-006: Crear stories
- Checkbox: States, with label, group
- Radio: Horizontal, vertical, disabled options
- Switch: Sizes, with label, controlled

#### TASK-CHK-007: Exportar
```tsx
export { Checkbox } from './components/Checkbox';
export { Radio, RadioGroup } from './components/Radio';
export { Switch } from './components/Switch';
```

---

### 3.4 Task List - Badge Component

**Estimación:** 2-3 horas

#### TASK-BDG-001: Generar estructura
```bash
pnpm create:comp Badge
```

#### TASK-BDG-002: Implementar componente

**Prompt para Claude:**
```
Implementa Badge:

Props: children, variant (solid|outline|soft), color, size, dot, max, showZero, removable, onRemove

Funcionalidades:
- Numeric badges: max count (e.g., "99+")
- Dot badge: pequeño círculo sin contenido
- Removable: X button con onRemove callback
- Positioned: helper para posicionar sobre otros elementos

Colors: primary, secondary, success, warning, error, info, neutral
Sizes: sm (px-1.5 py-0.5 text-xs), md (px-2 py-1 text-sm), lg (px-2.5 py-1.5 text-base)

Variants:
- solid: background color, white text
- outline: border, color text, transparent bg
- soft: light background, color text
```

#### TASK-BDG-003: Implementar estilos

**Prompt para Claude:**
```
Estilos Badge:

Base:
- display: inline-flex, align-items: center, gap: var(--spacing-1)
- border-radius: var(--radius-full)
- font-weight: var(--font-weight-medium)
- white-space: nowrap

Colors para cada variant:
- solid success: bg success-500, color white
- outline success: border success-500, color success-700
- soft success: bg success-50, color success-700

Dot badge:
- width/height 8px, border-radius full, sin padding

Removable:
- X button: hover scale, transition
```

#### TASK-BDG-004: Tests + Stories + Export

Tests: Rendering, colors, sizes, max count, removable
Stories: All variants, colors, sizes, positioned, removable

---

### 3.5 Task List - Alert Component

**Estimación:** 3-4 horas

#### TASK-ALR-001: Generar estructura
```bash
pnpm create:comp Alert
```

#### TASK-ALR-002: Implementar componente

**Prompt para Claude:**
```
Implementa Alert con compound pattern:

Componentes:
- Alert: type (success|warning|error|info), variant, closable, onClose, icon
- AlertTitle: children
- AlertDescription: children

Funcionalidades:
- Auto-icon por type (configurable)
- Botón X si closable=true
- Variants: filled, outlined, soft

Icons por type:
- success: CheckCircle
- warning: AlertTriangle
- error: XCircle
- info: Info

ARIA:
- role="alert" para errores urgentes
- role="status" para info no urgente
```

#### TASK-ALR-003: Estilos + Tests + Stories + Export

Estilos: Similar a Badge pero más grande, con padding generoso
Tests: Rendering, types, closable, ARIA
Stories: All types, variants, with/without title

---

### 3.6 Task List - Toast Component

**Estimación:** 6-7 horas (más complejo)

#### TASK-TST-001: Generar estructura
```bash
pnpm create:comp Toast
```

#### TASK-TST-002: Implementar sistema

**Prompt para Claude:**
```
Implementa Toast system completo:

1. ToastProvider component:
   - Props: position, maxToasts, children
   - Context con toast(), dismiss(), dismissAll()
   - Estado para manejar array de toasts activos

2. useToast hook:
   - Retorna { toast, dismiss, dismissAll }
   - toast() agrega toast con ID único y timer

3. Toast component (interno):
   - Renderizado individual de cada toast
   - Timer para auto-dismiss
   - Animaciones slide + fade
   - Progress bar (opcional)

4. ToastContainer:
   - Portal rendering
   - Posicionamiento por posición
   - Stack de toasts con gap
   - Animaciones de entrada/salida

Posiciones: top-left, top-center, top-right, bottom-left, bottom-center, bottom-right

Auto-dismiss: setTimeout con duration, cancelable al hover
```

#### TASK-TST-003: Estilos

**Prompt para Claude:**
```
Estilos Toast:

Container:
- position: fixed
- z-index: var(--z-toast) (definir como 1600)
- Posiciones calculadas: top/bottom + left/center/right
- display: flex, flex-direction: column, gap: var(--spacing-2)

Toast individual:
- Similar a Alert pero más compacto
- box-shadow: var(--shadow-lg)
- min-width: 300px, max-width: 500px
- Animaciones: slideInRight/Left/Up/Down según posición

Progress bar (opcional):
- position: absolute, bottom: 0
- height: 3px
- animation: shrink según duration
```

#### TASK-TST-004: Tests

Tests complejos:
- Provider provee context correctamente
- toast() agrega toast al array
- Auto-dismiss después de duration
- dismiss() remueve toast específico
- dismissAll() limpia todos
- maxToasts limita cantidad
- Hover pausa timer (opcional)

#### TASK-TST-005: Stories

Stories:
- All types
- All positions
- With action button
- Long content
- Multiple toasts
- Interactive playground

#### TASK-TST-006: Exportar
```tsx
export { ToastProvider, useToast } from './components/Toast';
export type { ToastOptions } from './components/Toast';
```

---

### 3.7 Task List - Grid/Flex Components

**Estimación:** 3-4 horas

#### TASK-GRD-001: Generar estructuras
```bash
pnpm create:comp Grid
pnpm create:comp Flex
```

#### TASK-GRD-002: Implementar Grid

**Prompt para Claude:**
```
Implementa Grid system:

Grid props: cols, gap, responsive, autoFill, autoFit
GridItem props: colSpan, rowSpan

Implementación con CSS Grid:
- grid-template-columns: repeat(cols, 1fr)
- gap: usar spacing tokens
- Responsive: @media queries para breakpoints

Responsive object:
{ sm: 1, md: 2, lg: 3, xl: 4 }
→ genera media queries automáticamente

autoFill/autoFit:
- grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))
```

#### TASK-GRD-003: Implementar Flex/Stack

**Prompt para Claude:**
```
Implementa Flex:

Props: direction, justify, align, gap, wrap

Implementación con Flexbox:
- display: flex
- flex-direction, justify-content, align-items, gap
- flex-wrap si wrap=true

Stack:
- Alias de Flex con direction="column" por default
- Props adicional: divider (opcional)
```

#### TASK-GRD-004: Tests + Stories + Export

Tests: Rendering con props, responsive breakpoints
Stories: Grid layouts (2, 3, 4 cols), Flex alignment, Stack vertical

---

### 3.8 Task List - Tabs Component

**Estimación:** 5-6 horas

#### TASK-TAB-001: Generar estructura
```bash
pnpm create:comp Tabs
```

#### TASK-TAB-002: Implementar componente

**Prompt para Claude:**
```
Implementa Tabs con compound pattern + Context:

Componentes:
- Tabs: value, defaultValue, onChange, variant, orientation
- TabsList: children
- TabsTrigger: value, disabled, icon, children
- TabsContent: value, lazy, children

Context para compartir:
- value actual
- onChange handler
- orientation

Navegación con teclado:
- Arrow Left/Right (horizontal) o Up/Down (vertical)
- Home/End para primera/última tab
- Enter/Space para activar tab con focus

Lazy mounting:
- TabsContent solo monta cuando se activa por primera vez
```

#### TASK-TAB-003: Estilos

**Prompt para Claude:**
```
Estilos Tabs:

Variants:
- underline: border-bottom en trigger, active con border destacado
- enclosed: background tabs, active con bg highlight
- soft: sin bordes, active con bg suave

Orientación:
- horizontal: TabsList flex-direction: row
- vertical: TabsList flex-direction: column, Tabs display: flex

Active indicator:
- Animación sliding para underline variant
- Transition smooth en background
```

#### TASK-TAB-004: Tests

Tests:
- Cambio de tab con click
- Navegación con Arrow keys
- Lazy mounting funciona
- onChange se ejecuta
- Disabled tabs no activables
- ARIA attributes correctos

#### TASK-TAB-005: Stories + Export

Stories: Variants, orientations, with icons, lazy content, controlled/uncontrolled

---

### 3.9 Task List - Accordion Component

**Estimación:** 5-6 horas

#### TASK-ACC-001: Generar estructura
```bash
pnpm create:comp Accordion
```

#### TASK-ACC-002: Implementar componente

**Prompt para Claude:**
```
Implementa Accordion con compound pattern:

Componentes:
- Accordion: value, defaultValue, onChange, type (single|multiple), collapsible
- AccordionItem: value, disabled
- AccordionTrigger: children, icon
- AccordionContent: children

Context para compartir:
- value(s) actual(es)
- onChange handler
- type (single o multiple)

Type single:
- Solo un item abierto a la vez
- value es string

Type multiple:
- Múltiples items abiertos
- value es string[]

Collapsible:
- Permite cerrar todos los items (solo en type="single")

Animaciones:
- Expand/collapse con height transition
- Usar max-height o height: auto con JavaScript measure
```

#### TASK-ACC-003: Estilos

**Prompt para Claude:**
```
Estilos Accordion:

AccordionItem:
- border-bottom: 1px solid var(--color-border)

AccordionTrigger:
- display: flex, justify-content: space-between
- padding: var(--spacing-4)
- cursor: pointer
- hover: background var(--color-muted)

Icon (chevron):
- transition: transform 200ms
- rotate(180deg) cuando open

AccordionContent:
- overflow: hidden
- transition: height 300ms ease
- padding cuando open
```

#### TASK-ACC-004: Tests

Tests:
- Expand/collapse con click
- Type single: solo uno abierto
- Type multiple: varios abiertos
- Keyboard navigation (Tab, Enter, Arrow keys)
- Disabled items no interactivos
- ARIA attributes correctos

#### TASK-ACC-005: Stories + Export

Stories: Single vs Multiple, with icons, nested content, controlled

---

### 3.10 Final Phase 2 Tasks

#### TASK-INT-001: Integration testing

```bash
pnpm test --run
pnpm build
pnpm typecheck
pnpm lint
```

**Verificar:**
- [ ] Todos los tests pasan (>85% coverage)
- [ ] Build exitoso
- [ ] Bundle size <100kb gzipped
- [ ] 0 errores TypeScript
- [ ] 0 errores ESLint

---

#### TASK-INT-002: Storybook validation

**Abrir Storybook y verificar:**
- [ ] Todos los componentes visibles
- [ ] Theme switcher funciona en todos
- [ ] Dark mode funciona en todos
- [ ] No console errors
- [ ] Responsive funciona
- [ ] Animaciones suaves

---

#### TASK-INT-003: Actualizar documentación

**Archivos a actualizar:**
- `README.md`: Agregar componentes de Fase 2
- `CHANGELOG.md`: Agregar v0.5.0 release notes
- `docs/COMPONENTS.md`: Crear con guía de cada componente

**Prompt para Claude:**
```
Actualiza README.md agregando sección de componentes Fase 2:

## Componentes disponibles

### Fase 1: MVP (v0.1.0)
- ✅ Button, Input, Card, Typography, Select

### Fase 2: Intermedia (v0.5.0)
- ✅ Modal - Diálogos y ventanas overlay
- ✅ Checkbox, Radio, Switch - Selección de opciones
- ✅ Badge - Indicadores visuales
- ✅ Alert - Mensajes de feedback
- ✅ Toast - Notificaciones temporales
- ✅ Grid/Flex/Stack - Sistema de layouts
- ✅ Tabs - Navegación por pestañas
- ✅ Accordion - Contenido expandible

Ver [Storybook](http://localhost:6006) para ejemplos completos.
```

---

#### TASK-INT-004: Preparar release

```bash
# Actualizar version en package.json a 0.5.0
# Actualizar CHANGELOG.md

git add .
git commit -m "feat: Fase 2 components (Modal, Checkbox/Radio/Switch, Badge, Alert, Toast, Grid/Flex, Tabs, Accordion)"
git tag v0.5.0
git push origin main --tags
```

**GitHub Actions automáticamente:**
- Ejecutará tests
- Creará build
- Publicará v0.5.0 a GitHub Packages

---

## 📊 Summary

### Timeline estimado
- Modal: 5-6h
- Checkbox/Radio/Switch: 4-5h
- Badge: 2-3h
- Alert: 3-4h
- Toast: 6-7h
- Grid/Flex: 3-4h
- Tabs: 5-6h
- Accordion: 5-6h
- Integration/Docs: 3-4h

**Total: 36-45 horas (~5-6 días de trabajo)**

### Dependencies entre tasks

```
Fase 1 MVP Complete
    ↓
├─ Modal (independiente)
├─ Checkbox/Radio/Switch (independientes)
├─ Badge (independiente)
├─ Alert (independiente)
├─ Toast (independiente, más complejo)
├─ Grid/Flex (independientes)
├─ Tabs (independiente)
└─ Accordion (independiente)
    ↓
  Tests Integration
    ↓
  Documentation
    ↓
  Release v0.5.0
```

### Success Metrics
- ✅ 8 componentes complejos funcionales
- ✅ >85% test coverage global
- ✅ 0 accessibility issues
- ✅ Bundle <100kb gzipped
- ✅ Publicado como v0.5.0
- ✅ Documentación completa

### Component Complexity

**Simple (2-4h):**
- Badge

**Medium (3-5h):**
- Alert
- Grid/Flex
- Checkbox/Radio/Switch

**Complex (5-7h):**
- Modal (Portal, Focus trap)
- Toast (Sistema completo)
- Tabs (Keyboard nav)
- Accordion (Animaciones)

---

## 🎯 Next Steps

Después de completar Fase 2:
1. Recolectar feedback del equipo
2. Performance audit de todos los componentes
3. Accessibility audit completo
4. Planificar Fase 3 (componentes avanzados)

---

**¿Listo para empezar Fase 2 con TASK-MOD-001 (Modal)?**
