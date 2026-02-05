<!--
Ruta: docs/SPECS-FASE-1-MVP.md
Especificaciones técnicas - Fase 1: MVP
-->

# Especificaciones Técnicas - Fase 1: MVP

**Proyecto:** @oopart.cl/ui-componentes  
**Versión:** 0.1.0  
**Timeline:** Semanas 2-3 (post-setup)  
**Objetivo:** Sistema de componentes UI básico funcional con theming

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Design](#design)
3. [Tasks](#tasks)

---

## Requirements

### 1.1 Overview

Crear 5 componentes fundamentales que sirvan como base del design system, con soporte completo para theming multi-cliente y dark mode.

### 1.2 Functional Requirements

#### FR-001: Button Component

**Descripción:** Componente de botón interactivo con múltiples variantes y estados.

**Casos de uso:**
- UC-001: Usuario hace click en botón para enviar formulario
- UC-002: Usuario ve botón deshabilitado mientras se procesa acción
- UC-003: Usuario ve indicador de carga en botón durante operación async
- UC-004: Usuario navega con teclado y activa botón con Enter/Space
- UC-005: Usuario ve diferentes estilos según tema activo

**Criterios de aceptación:**
- ✅ Soporta 4 variantes: primary, secondary, outline, ghost
- ✅ Soporta 3 tamaños: sm, md, lg
- ✅ Estado disabled funcional (visual + comportamiento)
- ✅ Estado loading con spinner animado
- ✅ Navegación por teclado (Tab, Enter, Space)
- ✅ Acepta iconos (left/right)
- ✅ Responsive a cambios de tema
- ✅ Accesible (ARIA labels, focus visible)
- ✅ Tests unitarios: >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-002: Input Component

**Descripción:** Campo de entrada de texto con validación y feedback visual.

**Casos de uso:**
- UC-006: Usuario ingresa texto en formulario
- UC-007: Usuario ve mensaje de error de validación
- UC-008: Usuario ve estado de éxito después de validación
- UC-009: Usuario usa input con label y placeholder
- UC-010: Usuario interactúa con input disabled

**Criterios de aceptación:**
- ✅ Tipos soportados: text, email, password, number, tel, url
- ✅ Estados: default, error, success, disabled
- ✅ Props: label, placeholder, helperText, errorMessage
- ✅ Validación integrada (opcional)
- ✅ Iconos decorativos (left/right)
- ✅ Auto-resize para textarea variant
- ✅ Accesibilidad (ARIA, label asociado)
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-003: Card Component

**Descripción:** Contenedor versátil para agrupar información relacionada.

**Casos de uso:**
- UC-011: Usuario ve tarjeta con imagen, título y contenido
- UC-012: Usuario hace click en tarjeta interactiva
- UC-013: Usuario ve tarjeta con acciones en footer
- UC-014: Usuario ve diferentes estilos de bordes/sombras

**Criterios de aceptación:**
- ✅ Composición flexible (Header, Body, Footer)
- ✅ Variantes: elevated, outlined, flat
- ✅ Soporte para imagen/media
- ✅ Clickeable (opcional)
- ✅ Hover states
- ✅ Responsive
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-004: Typography Component

**Descripción:** Sistema tipográfico consistente con jerarquía visual.

**Casos de uso:**
- UC-015: Usuario ve títulos con estilos predefinidos (h1-h6)
- UC-016: Usuario ve párrafos con line-height correcto
- UC-017: Usuario ve texto en diferentes pesos (normal, medium, bold)
- UC-018: Usuario ve texto responsive según viewport

**Criterios de aceptación:**
- ✅ Componentes: Heading (h1-h6), Text, Label
- ✅ Props: variant, size, weight, color, align
- ✅ Responsive typography (clamp)
- ✅ Accesibilidad semántica (<h1>, <p>)
- ✅ Line-height y letter-spacing optimizados
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-005: Select Component

**Descripción:** Dropdown para selección de opciones.

**Casos de uso:**
- UC-019: Usuario abre dropdown y selecciona opción
- UC-020: Usuario busca opción con teclado
- UC-021: Usuario ve opciones agrupadas
- UC-022: Usuario ve select deshabilitado

**Criterios de aceptación:**
- ✅ Single select funcional
- ✅ Multi-select (opcional MVP)
- ✅ Navegación por teclado (Arrow up/down, Enter, Esc)
- ✅ Búsqueda/filtrado (opcional MVP)
- ✅ Estados: default, error, disabled
- ✅ Custom options (iconos, avatares)
- ✅ Portal para dropdown (evitar overflow)
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

### 1.3 Non-Functional Requirements

#### NFR-001: Performance
- Bundle size por componente: <5kb gzipped
- First paint: <100ms
- No memory leaks en mounting/unmounting

#### NFR-002: Accesibilidad
- WCAG 2.1 Level AA compliance
- Navegación completa por teclado
- Screen reader compatible
- Ratios de contraste: ≥4.5:1 (texto normal), ≥3:1 (texto grande)

#### NFR-003: Cross-browser
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

#### NFR-004: Developer Experience
- TypeScript types completos
- JSDoc en todas las props
- Ejemplos en Storybook
- Error messages descriptivos

---

## Design

### 2.1 Architecture Overview

**Patrón de diseño:** Composition Pattern

```
Component/
├── Component.tsx          # Lógica React
├── Component.module.css   # Estilos aislados
├── Component.test.tsx     # Tests unitarios
├── Component.stories.tsx  # Documentación
└── index.ts              # Public exports
```

**Filosofía:**
- Componentes controlados y no controlados
- Props API consistente
- CSS Modules + CSS Variables
- Atomic Design principles

---

### 2.2 Component APIs

#### Button API

```tsx
interface ButtonProps {
  // Content
  children: React.ReactNode;
  
  // Variants
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  
  // States
  disabled?: boolean;
  loading?: boolean;
  
  // Icons
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  
  // Behavior
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  
  // Styling
  className?: string;
  fullWidth?: boolean;
  
  // Accessibility
  ariaLabel?: string;
}
```

**Composición:**
```tsx
<Button variant="primary" size="md" leftIcon={<Icon />}>
  Click me
</Button>
```

---

#### Input API

```tsx
interface InputProps {
  // Value control
  value?: string;
  defaultValue?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  
  // Type
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  
  // Labels & hints
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  
  // States
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  success?: boolean;
  
  // Icons
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  
  // Styling
  className?: string;
  fullWidth?: boolean;
  
  // HTML attributes
  name?: string;
  id?: string;
  autoComplete?: string;
}
```

---

#### Card API

```tsx
interface CardProps {
  children: React.ReactNode;
  variant?: 'elevated' | 'outlined' | 'flat';
  clickable?: boolean;
  onClick?: () => void;
  className?: string;
}

// Subcomponents
interface CardHeaderProps {
  children: React.ReactNode;
  avatar?: React.ReactNode;
  action?: React.ReactNode;
}

interface CardBodyProps {
  children: React.ReactNode;
}

interface CardFooterProps {
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right' | 'space-between';
}
```

**Composición:**
```tsx
<Card variant="elevated">
  <CardHeader avatar={<Avatar />} action={<IconButton />}>
    Título
  </CardHeader>
  <CardBody>
    Contenido
  </CardBody>
  <CardFooter align="right">
    <Button>Acción</Button>
  </CardFooter>
</Card>
```

---

#### Typography API

```tsx
interface HeadingProps {
  children: React.ReactNode;
  level: 1 | 2 | 3 | 4 | 5 | 6; // Semántico
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'; // Visual
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: 'default' | 'muted' | 'primary' | 'secondary';
  align?: 'left' | 'center' | 'right';
  className?: string;
}

interface TextProps {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: 'default' | 'muted' | 'primary' | 'secondary';
  align?: 'left' | 'center' | 'right';
  className?: string;
}
```

---

#### Select API

```tsx
interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

interface SelectProps {
  // Options
  options: SelectOption[];
  
  // Value control
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (value: string | number) => void;
  
  // Labels
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  
  // States
  disabled?: boolean;
  error?: boolean;
  required?: boolean;
  
  // Behavior
  searchable?: boolean; // Opcional MVP
  clearable?: boolean;
  
  // Styling
  className?: string;
  fullWidth?: boolean;
}
```

---

### 2.3 Design Tokens Usage

**Color Application:**
```css
/* Primary actions */
background: var(--color-primary-500);
border: 1px solid var(--color-primary-600);

/* Text */
color: var(--color-foreground);
color: var(--color-muted-foreground); /* secondary text */

/* Backgrounds */
background: var(--color-background);
background: var(--color-muted); /* subtle backgrounds */

/* States */
.error { color: var(--color-error-500); }
.success { color: var(--color-success-500); }
```

**Spacing Application:**
```css
/* Button padding */
padding: var(--spacing-2) var(--spacing-4); /* sm */
padding: var(--spacing-3) var(--spacing-6); /* md */
padding: var(--spacing-4) var(--spacing-8); /* lg */

/* Gaps */
gap: var(--spacing-2); /* tight */
gap: var(--spacing-4); /* normal */
gap: var(--spacing-6); /* relaxed */
```

---

### 2.4 Accessibility Patterns

**Focus Management:**
```css
.button:focus-visible {
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}
```

**ARIA Usage:**
```tsx
// Button loading state
<button aria-busy={loading} aria-label={loading ? 'Loading...' : label}>

// Input error state
<input aria-invalid={error} aria-describedby={error ? 'error-id' : undefined}>
<span id="error-id" role="alert">{errorMessage}</span>

// Select
<div role="combobox" aria-expanded={isOpen} aria-controls="listbox">
<ul id="listbox" role="listbox">
  <li role="option" aria-selected={selected}>
```

---

### 2.5 Testing Strategy

**Unit Tests (Vitest + React Testing Library):**
```tsx
describe('Button', () => {
  // Rendering
  it('renders with children')
  it('applies variant classes correctly')
  it('applies size classes correctly')
  
  // Interactions
  it('calls onClick when clicked')
  it('does not call onClick when disabled')
  it('is keyboard accessible (Enter/Space)')
  
  // States
  it('shows loading spinner when loading')
  it('is disabled when loading')
  
  // Accessibility
  it('has correct ARIA attributes')
  it('has visible focus indicator')
});
```

**Cobertura mínima:** 80% por componente

---

## Tasks

### 3.1 Pre-requisitos

**Antes de empezar:**
- [ ] Verificar que el setup está completo (Fase 0)
- [ ] `pnpm install` ejecutado sin errores
- [ ] `pnpm dev` inicia Storybook correctamente
- [ ] Tests corren: `pnpm test`

---

### 3.2 Task List - Button Component

**Estimación:** 3-4 horas

#### TASK-BTN-001: Generar estructura
```bash
pnpm create:comp Button
```

**Archivos generados:**
- `src/components/Button/Button.tsx`
- `src/components/Button/Button.module.css`
- `src/components/Button/Button.test.tsx`
- `src/components/Button/Button.stories.tsx`
- `src/components/Button/index.ts`

---

#### TASK-BTN-002: Implementar lógica del componente

**Archivo:** `src/components/Button/Button.tsx`

**Prompt para Claude:**
```
Implementa el componente Button según estas especificaciones:

- Props: children, variant (primary|secondary|outline|ghost), size (sm|md|lg), disabled, loading, leftIcon, rightIcon, onClick, type, className, fullWidth, ariaLabel
- Usar cn() helper para combinar clases
- Importar styles desde Button.module.css
- Si loading=true, mostrar spinner y deshabilitar onClick
- Soportar forwardRef para acceso al elemento button
- TypeScript estricto con JSDoc en props
- Manejar keyboard events (Enter, Space)

Estructura:
1. Interface ButtonProps con todos los props + JSDoc
2. Component Button con forwardRef
3. Lógica de clases con cn()
4. Renderizado condicional de iconos y spinner
5. Export del componente y types
```

**Output esperado:**
- Componente funcional completo
- Types exportados
- Lógica de loading implementada

---

#### TASK-BTN-003: Implementar estilos

**Archivo:** `src/components/Button/Button.module.css`

**Prompt para Claude:**
```
Crea los estilos CSS Modules para Button usando CSS Variables:

Base styles:
- font-family: var(--font-family-sans)
- border-radius: var(--radius-md)
- transition: var(--transition-base)
- cursor: pointer
- display: inline-flex, align-items: center, justify-content: center

Variants (primary, secondary, outline, ghost):
- Usar colores de var(--color-primary-*) y var(--color-secondary-*)
- Estados hover/active con tonos -600/-700

Sizes (sm, md, lg):
- sm: padding var(--spacing-2) var(--spacing-4), font-size var(--font-size-sm)
- md: padding var(--spacing-3) var(--spacing-6), font-size var(--font-size-base)
- lg: padding var(--spacing-4) var(--spacing-8), font-size var(--font-size-lg)

States:
- disabled: opacity 0.5, cursor not-allowed
- loading: cursor wait
- focus-visible: outline var(--color-ring)

Accessibility:
- Focus ring visible con outline-offset
```

**Output esperado:**
- CSS completo con todas las variantes
- Responsive a tema y dark mode
- Accesibilidad implementada

---

#### TASK-BTN-004: Crear tests

**Archivo:** `src/components/Button/Button.test.tsx`

**Prompt para Claude:**
```
Escribe tests completos para Button usando Vitest y React Testing Library:

Tests requeridos:
1. Rendering básico con children
2. Aplicación de clases por variant (primary, secondary, outline, ghost)
3. Aplicación de clases por size (sm, md, lg)
4. onClick se ejecuta al hacer click
5. onClick NO se ejecuta cuando disabled=true
6. onClick NO se ejecuta cuando loading=true
7. Spinner visible cuando loading=true
8. Navegación por teclado (Enter y Space ejecutan onClick)
9. ARIA attributes correctos (aria-busy, aria-label)
10. Focus visible después de Tab

Usar:
- describe/it/expect de Vitest
- render, screen, fireEvent, userEvent de RTL
- toBeInTheDocument, toHaveClass, toBeDisabled matchers
```

**Output esperado:**
- 10+ tests unitarios
- Cobertura >85%
- Tests pasando

---

#### TASK-BTN-005: Crear Storybook stories

**Archivo:** `src/components/Button/Button.stories.tsx`

**Prompt para Claude:**
```
Crea Storybook stories completas para Button:

Stories requeridas:
1. Primary (todas las variants)
2. Sizes (sm, md, lg)
3. WithIcons (leftIcon, rightIcon, both)
4. Loading (con spinner)
5. Disabled
6. FullWidth
7. Playground (con controls interactivos)

Configuración:
- Meta con title 'Components/Button'
- tags: ['autodocs']
- argTypes para controls
- Ejemplos visuales de cada variante

Extras:
- Documentación en Markdown
- Código de ejemplo copiable
```

**Output esperado:**
- 7+ stories documentados
- Controles interactivos
- Documentación clara

---

#### TASK-BTN-006: Exportar componente

**Archivo:** `src/index.ts`

**Acción:**
```tsx
// Agregar estas líneas
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';
```

---

#### TASK-BTN-007: Validación final

**Checklist:**
- [ ] `pnpm test` pasa todos los tests
- [ ] `pnpm lint` sin errores
- [ ] `pnpm typecheck` sin errores
- [ ] Storybook muestra todas las variantes
- [ ] Theme switcher funciona en Storybook
- [ ] Dark mode funciona correctamente
- [ ] Keyboard navigation funcional
- [ ] Screen reader friendly

---

### 3.3 Task List - Input Component

**Estimación:** 4-5 horas

#### TASK-INP-001: Generar estructura
```bash
pnpm create:comp Input
```

#### TASK-INP-002: Implementar componente

**Prompt para Claude:**
```
Implementa Input component con:
- Props: value, defaultValue, onChange, type, label, placeholder, helperText, errorMessage, disabled, required, error, success, leftIcon, rightIcon, className, fullWidth, name, id, autoComplete
- Componente controlado y no controlado
- Label asociado con htmlFor
- Helper text y error message condicionales
- Estados visuales (default, error, success)
- forwardRef para acceso al input nativo
```

#### TASK-INP-003: Implementar estilos

**Prompt para Claude:**
```
Estilos para Input:
- Container con label + input + helperText
- Input base: border var(--color-border), background var(--color-input)
- Focus: border-color var(--color-ring), box-shadow
- Error state: border-color var(--color-error-500)
- Success state: border-color var(--color-success-500)
- Disabled: opacity 0.6, cursor not-allowed
- Icons posicionados absolute left/right
```

#### TASK-INP-004: Crear tests
- Rendering con value
- onChange se ejecuta
- Label asociado correctamente
- Error message visible cuando error=true
- Disabled funcional

#### TASK-INP-005: Crear stories
- All types (text, email, password, etc.)
- With label
- With helper text
- Error state
- Success state
- With icons
- Disabled

#### TASK-INP-006: Exportar
```tsx
export { Input } from './components/Input';
export type { InputProps } from './components/Input';
```

---

### 3.4 Task List - Card Component

**Estimación:** 3-4 horas

#### TASK-CRD-001: Generar estructura
```bash
pnpm create:comp Card
```

#### TASK-CRD-002: Implementar componentes

**Prompt para Claude:**
```
Implementa Card con composición:
- Card (main component): variant, clickable, onClick, className
- CardHeader: children, avatar, action
- CardBody: children
- CardFooter: children, align

Patrón de composición:
<Card>
  <CardHeader />
  <CardBody />
  <CardFooter />
</Card>

Cada subcomponent debe ser exportado individualmente.
```

#### TASK-CRD-003: Implementar estilos

**Prompt para Claude:**
```
Estilos para Card:
- Variants:
  - elevated: box-shadow var(--shadow-md)
  - outlined: border 1px solid var(--color-border)
  - flat: sin sombra ni borde
- Clickable: cursor pointer, hover elevate shadow
- Border-radius: var(--radius-lg)
- Background: var(--color-background)
```

#### TASK-CRD-004: Crear tests
- Rendering de subcomponents
- Click event cuando clickable=true
- Clases de variant aplicadas

#### TASK-CRD-005: Crear stories
- Variants (elevated, outlined, flat)
- With image
- With actions
- Clickable
- Complex composition

#### TASK-CRD-006: Exportar
```tsx
export { Card, CardHeader, CardBody, CardFooter } from './components/Card';
export type { CardProps, CardHeaderProps, CardBodyProps, CardFooterProps } from './components/Card';
```

---

### 3.5 Task List - Typography Component

**Estimación:** 3-4 horas

#### TASK-TYP-001: Generar estructura
```bash
pnpm create:comp Typography
```

#### TASK-TYP-002: Implementar componentes

**Prompt para Claude:**
```
Implementa Typography system:
- Heading: level (1-6), size, weight, color, align, className
- Text: size, weight, color, align, className
- Label: htmlFor, required, className

Heading debe renderizar <h1> a <h6> según level (semántico).
size es visual y puede diferir de level.
```

#### TASK-TYP-003: Implementar estilos

**Prompt para Claude:**
```
Estilos Typography:
- Heading sizes: usar var(--font-size-xl) hasta var(--font-size-5xl)
- Text sizes: var(--font-size-sm) hasta var(--font-size-xl)
- Weights: var(--font-weight-normal), medium, semibold, bold
- Colors: foreground (default), muted, primary, secondary
- Line-heights: var(--line-height-tight) para headings, normal para text
- Font-family: var(--font-family-heading) para Heading, sans para Text
```

#### TASK-TYP-004: Crear tests
- Heading renderiza elemento correcto (h1-h6)
- Clases aplicadas por size/weight/color

#### TASK-TYP-005: Crear stories
- Heading levels (h1-h6)
- Text sizes
- Weights
- Colors
- Alignment

#### TASK-TYP-006: Exportar
```tsx
export { Heading, Text, Label } from './components/Typography';
export type { HeadingProps, TextProps, LabelProps } from './components/Typography';
```

---

### 3.6 Task List - Select Component

**Estimación:** 5-6 horas (más complejo)

#### TASK-SEL-001: Generar estructura
```bash
pnpm create:comp Select
```

#### TASK-SEL-002: Implementar componente

**Prompt para Claude:**
```
Implementa Select component:
- Componente controlado con value/onChange
- Dropdown con Portal (usar React Portal)
- Navegación por teclado:
  - Arrow Up/Down: navegar opciones
  - Enter: seleccionar
  - Esc: cerrar
  - Type: buscar (opcional)
- Click outside para cerrar
- Estados: open/closed, error, disabled
- Custom rendering de opciones (iconos)
```

**Nota:** Este es el más complejo, requiere:
- useRef para detectar click outside
- useState para manejo de open/closed
- useEffect para keyboard listeners
- Portal para renderizar dropdown

#### TASK-SEL-003: Implementar estilos

**Prompt para Claude:**
```
Estilos Select:
- Trigger (botón): similar a Input
- Dropdown: position absolute, z-index var(--z-dropdown)
- Options list: background var(--color-background), border, shadow
- Option hover: background var(--color-muted)
- Option selected: background var(--color-primary-50)
- Animaciones: fadeIn/fadeOut en dropdown
```

#### TASK-SEL-004: Crear tests
- Abre dropdown al click
- Cierra con Esc
- Selecciona opción con click
- Navegación con Arrow Up/Down
- onChange se ejecuta

#### TASK-SEL-005: Crear stories
- Basic select
- With search
- With icons
- Disabled
- Error state
- Groups (opcional)

#### TASK-SEL-006: Exportar
```tsx
export { Select } from './components/Select';
export type { SelectProps, SelectOption } from './components/Select';
```

---

### 3.7 Final Phase 1 Tasks

#### TASK-MVP-001: Build y verificación

```bash
pnpm build
pnpm typecheck
pnpm lint
pnpm test --run
```

**Checklist:**
- [ ] Build exitoso sin errores
- [ ] Bundle size total <50kb gzipped
- [ ] Todos los tests pasan
- [ ] 0 errores de TypeScript
- [ ] 0 errores de ESLint

---

#### TASK-MVP-002: Actualizar documentación

**Archivos a actualizar:**
- `README.md`: Agregar componentes disponibles
- `CHANGELOG.md`: Crear con v0.1.0 release notes

**Prompt para Claude:**
```
Actualiza README.md agregando:

## Componentes disponibles (MVP v0.1.0)

- ✅ Button - Botón interactivo con múltiples variantes
- ✅ Input - Campo de texto con validación
- ✅ Card - Contenedor de contenido
- ✅ Typography - Sistema tipográfico (Heading, Text, Label)
- ✅ Select - Dropdown de selección

Ver [Storybook](http://localhost:6006) para ejemplos interactivos.
```

---

#### TASK-MVP-003: Preparar release

```bash
# Actualizar version en package.json a 0.1.0
# Crear CHANGELOG.md

git add .
git commit -m "feat: MVP components (Button, Input, Card, Typography, Select)"
git tag v0.1.0
git push origin main --tags
```

**GitHub Actions automáticamente:**
- Ejecutará tests
- Creará build
- Publicará a GitHub Packages

---

## 📊 Summary

### Timeline estimado
- Button: 3-4h
- Input: 4-5h
- Card: 3-4h
- Typography: 3-4h
- Select: 5-6h
- Testing/Docs: 2-3h

**Total: 20-26 horas (~3-4 días de trabajo)**

### Dependencies entre tasks
```
Setup (Fase 0)
    ↓
Button → Input → Card → Typography → Select
    ↓         ↓      ↓         ↓         ↓
  Tests    Tests  Tests    Tests     Tests
    ↓         ↓      ↓         ↓         ↓
Stories  Stories Stories  Stories   Stories
    ↓         ↓      ↓         ↓         ↓
    ↓_________↓______↓_________↓_________↓
              Build & Release
```

### Success Metrics
- ✅ 5 componentes funcionales
- ✅ >80% test coverage
- ✅ 0 accessibility issues
- ✅ Publicado en GitHub Packages
- ✅ Documentación completa en Storybook

---

## 🎯 Next Steps

Después de completar Fase 1 MVP:
1. Recolectar feedback de equipo
2. Planificar Fase 2 (componentes intermedios)
3. Implementar mejoras basadas en uso real

---

**¿Listo para empezar con TASK-BTN-001?**
