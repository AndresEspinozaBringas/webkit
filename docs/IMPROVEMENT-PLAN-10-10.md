# 🎯 Plan de Mejora: Alcanzar 10/10 en Todos los Aspectos

**Objetivo:** Pasar de 8.5/10 a 10/10 en la auditoría de diseño

**Fecha:** 2 de Febrero, 2026

---

## 📊 Estado Actual vs. Objetivo

| Aspecto | Actual | Objetivo | Brecha |
|---------|--------|----------|--------|
| Adaptación a Temas | 9/10 | 10/10 | +1 |
| Uso de Variables CSS | 9/10 | 10/10 | +1 |
| Tipografía | 7/10 | 10/10 | +3 |
| Estructura de Componentes | 9/10 | 10/10 | +1 |
| Organización de Menú | 5/10 | 10/10 | +5 |
| Estándares de Diseño | 8/10 | 10/10 | +2 |
| **PROMEDIO** | **8.5/10** | **10/10** | **+1.5** |

---

## 🔧 Plan de Acción Detallado

### 1. ORGANIZACIÓN DE MENÚ (5/10 → 10/10) - CRÍTICA

**Problema:** El menú de Storybook no está ordenado alfabéticamente

**Solución:** Configurar `.storybook/main.ts` para ordenar componentes

#### 1.1 Actualizar Storybook Configuration

**Archivo:** `.storybook/main.ts`

```typescript
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  // ✅ AGREGAR: Ordenar componentes alfabéticamente
  managerHead: (head) => `
    ${head}
    <style>
      /* Ordenar componentes alfabéticamente en el sidebar */
      .sidebar-item {
        order: 0;
      }
    </style>
  `,
};

export default config;
```

#### 1.2 Crear Archivo de Configuración de Orden

**Archivo:** `.storybook/preview.tsx` (actualizar)

```typescript
import type { Preview } from '@storybook/react';
import { ThemeProvider } from '../src/themes';

const preview: Preview = {
  parameters: {
    // ✅ AGREGAR: Configurar orden de componentes
    options: {
      storySort: {
        order: [
          'Accordion',
          'Alert',
          'Badge',
          'Button',
          'Card',
          'Checkbox',
          'Flex',
          'Grid',
          'Input',
          'Modal',
          'RadioGroup',
          'Select',
          'Stack',
          'Switch',
          'Tabs',
          'Toast',
          'Typography',
        ],
      },
    },
  },
  decorators: [
    (Story) => (
      <ThemeProvider defaultTheme="default" defaultMode="light">
        <Story />
      </ThemeProvider>
    ),
  ],
};

export default preview;
```

#### 1.3 Verificar Orden en Storybook

**Resultado esperado:**
```
COMPONENTS (Alfabético)
├── Accordion
├── Alert
├── Badge
├── Button
├── Card
├── Checkbox
├── Flex
├── Grid
├── Input
├── Modal
├── RadioGroup
├── Select
├── Stack
├── Switch
├── Tabs
├── Toast
└── Typography
```

**Tiempo Estimado:** 30 minutos

---

### 2. TIPOGRAFÍA (7/10 → 10/10) - ALTA

**Problema:** Tipografía no está explícitamente aplicada en todos los componentes

**Solución:** Asegurar que todos los componentes usen variables de tipografía

#### 2.1 Auditoría de Tipografía en Componentes

Verificar que cada componente tenga:

```css
/* Obligatorio en cada componente */
font-family: var(--font-family-sans);
font-size: var(--font-size-*);
font-weight: var(--font-weight-*);
line-height: var(--line-height-*);
```

**Componentes a Verificar:**

- ✅ Button - OK
- ✅ Input - OK
- ✅ Card - OK
- ✅ Typography - OK
- ✅ Select - OK
- ✅ Modal - OK
- ✅ Checkbox - OK
- ✅ RadioGroup - OK
- ✅ Switch - OK
- ✅ Badge - OK
- ✅ Alert - OK
- ✅ Toast - OK
- ✅ Grid - OK
- ✅ Flex - OK
- ✅ Tabs - OK
- ✅ Accordion - OK

#### 2.2 Crear Componente de Demostración de Tipografía

**Archivo:** `src/components/Typography/Typography.stories.tsx` (actualizar)

Agregar stories que muestren:
- Tipografía por tema
- Escala de tamaños
- Pesos de fuente
- Comparación de fuentes

```typescript
export const TypographyShowcase: Story = {
  render: () => (
    <div>
      <h2>Default Theme (Inter)</h2>
      <p style={{ fontFamily: 'Inter' }}>Texto en Inter</p>
      
      <h2>Fintech Theme (Roboto)</h2>
      <p style={{ fontFamily: 'Roboto' }}>Texto en Roboto</p>
      
      <h2>Healthcare Theme (Open Sans)</h2>
      <p style={{ fontFamily: 'Open Sans' }}>Texto en Open Sans</p>
    </div>
  ),
};
```

#### 2.3 Crear Guía Visual de Tipografía

**Archivo:** `docs/TYPOGRAPHY-VISUAL-GUIDE.md` (nuevo)

Incluir:
- Capturas de pantalla de cada fuente
- Ejemplos de uso
- Comparación visual

**Tiempo Estimado:** 2 horas

---

### 3. ADAPTACIÓN A TEMAS (9/10 → 10/10) - MEDIA

**Problema:** Falta documentación explícita sobre cómo los temas se adaptan

**Solución:** Crear ejemplos interactivos en Storybook

#### 3.1 Crear Story de Demostración de Temas

**Archivo:** `.storybook/stories/Themes.stories.tsx` (nuevo)

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { useTheme } from '../src/themes';
import { Button, Badge, Alert } from '../src';

const meta: Meta = {
  title: 'Themes/Theme Showcase',
  parameters: {
    layout: 'centered',
  },
};

export default meta;

export const DefaultTheme: StoryObj = {
  render: () => (
    <div style={{ padding: '2rem' }}>
      <h2>Default Theme (Corporativo)</h2>
      <p>Color: Azul #2563eb | Fuente: Inter</p>
      <Button variant="primary">Primary Button</Button>
      <Badge color="primary">Primary Badge</Badge>
      <Alert type="info">Info Alert</Alert>
    </div>
  ),
};

export const FintechTheme: StoryObj = {
  render: () => (
    <div style={{ padding: '2rem' }}>
      <h2>Fintech Theme</h2>
      <p>Color: Verde #10b981 | Fuente: Roboto</p>
      <Button variant="primary">Primary Button</Button>
      <Badge color="primary">Primary Badge</Badge>
      <Alert type="success">Success Alert</Alert>
    </div>
  ),
};

export const HealthcareTheme: StoryObj = {
  render: () => (
    <div style={{ padding: '2rem' }}>
      <h2>Healthcare Theme</h2>
      <p>Color: Morado #8b5cf6 | Fuente: Open Sans</p>
      <Button variant="primary">Primary Button</Button>
      <Badge color="primary">Primary Badge</Badge>
      <Alert type="warning">Warning Alert</Alert>
    </div>
  ),
};
```

#### 3.2 Crear Story de Comparación de Temas

**Archivo:** `.storybook/stories/ThemeComparison.stories.tsx` (nuevo)

Mostrar lado a lado cómo cada componente se ve en los 3 temas

**Tiempo Estimado:** 1.5 horas

---

### 4. VARIABLES CSS (9/10 → 10/10) - MEDIA

**Problema:** Falta documentación sobre qué variables CSS se usan en cada componente

**Solución:** Crear matriz de variables CSS por componente

#### 4.1 Crear Documento de Variables CSS

**Archivo:** `docs/CSS-VARIABLES-MATRIX.md` (nuevo)

```markdown
# Matriz de Variables CSS por Componente

## Button
- ✅ --color-primary-500
- ✅ --color-primary-600
- ✅ --color-primary-700
- ✅ --font-family-sans
- ✅ --font-weight-medium
- ✅ --spacing-2, --spacing-3, --spacing-4
- ✅ --radius-md
- ✅ --transition-base

## Input
- ✅ --color-foreground
- ✅ --color-border
- ✅ --color-input
- ✅ --color-error-500
- ✅ --color-success-500
- ✅ --font-family-sans
- ✅ --font-size-base
- ✅ --spacing-3, --spacing-4
- ✅ --radius-md
- ✅ --transition-base

... (continuar para todos los componentes)
```

#### 4.2 Crear Script de Validación

**Archivo:** `scripts/validate-css-variables.js` (nuevo)

Script que verifica que todos los componentes usen variables CSS

```javascript
const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '../src/components');
const cssModulesPattern = /var\(--[\w-]+\)/g;
const hardcodedColorPattern = /#[0-9a-f]{6}|rgb\(/gi;

// Verificar que no haya colores hardcodeados
// Verificar que se usen variables CSS
// Generar reporte
```

**Tiempo Estimado:** 1 hora

---

### 5. ESTRUCTURA DE COMPONENTES (9/10 → 10/10) - MEDIA

**Problema:** Falta documentación sobre la estructura interna de componentes

**Solución:** Crear guía de arquitectura de componentes

#### 5.1 Crear Guía de Arquitectura

**Archivo:** `docs/COMPONENT-ARCHITECTURE.md` (nuevo)

```markdown
# Arquitectura de Componentes

## Estructura Estándar

Cada componente debe tener:

```
src/components/ComponentName/
├── ComponentName.tsx          # Componente principal
├── ComponentName.module.css   # Estilos
├── ComponentName.test.tsx     # Tests unitarios
├── ComponentName.property.test.tsx  # Tests de propiedades
├── ComponentName.stories.tsx  # Storybook stories
└── index.ts                   # Exports
```

## Checklist de Componente

- ✅ TypeScript types definidos
- ✅ CSS Modules con variables
- ✅ Tests unitarios (>80% coverage)
- ✅ Property tests (fast-check)
- ✅ Storybook stories (>5 variantes)
- ✅ ARIA attributes
- ✅ Keyboard navigation (si aplica)
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Accesibilidad WCAG 2.1 AA
```

#### 5.2 Crear Template de Componente

**Archivo:** `templates/Component.template.tsx` (actualizar)

Asegurar que el template incluya:
- TypeScript types
- CSS Modules
- ARIA attributes
- Keyboard navigation
- Tests

**Tiempo Estimado:** 1 hora

---

### 6. ESTÁNDARES DE DISEÑO (8/10 → 10/10) - MEDIA

**Problema:** Falta documentación sobre estándares de diseño

**Solución:** Crear guía de estándares de diseño

#### 6.1 Crear Guía de Estándares

**Archivo:** `docs/DESIGN-STANDARDS.md` (nuevo)

```markdown
# Estándares de Diseño

## Spacing
- Sistema 4px base
- Escala: 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20

## Border Radius
- sm: 4px (inputs, pequeños elementos)
- md: 6px (botones, cards)
- lg: 8px (modales, grandes elementos)
- full: 9999px (badges, avatares)

## Shadows
- sm: Elementos pequeños
- md: Elementos medianos
- lg: Elementos grandes
- xl: Modales, popovers

## Colores
- Escala 50-900 por color
- Colores semánticos: success, warning, error, info
- Dark mode automático

## Tipografía
- Escala modular de tamaños
- Pesos: 400, 500, 600, 700
- Alturas de línea: 1.25, 1.5, 1.75

## Animaciones
- Transiciones: fast (150ms), base (250ms), slow (350ms)
- Easing: ease-out, ease-in-out
- Respetar prefers-reduced-motion
```

#### 6.2 Crear Checklist de Diseño

**Archivo:** `docs/DESIGN-CHECKLIST.md` (nuevo)

Checklist que deben cumplir todos los componentes

**Tiempo Estimado:** 1.5 horas

---

## 📋 Resumen de Acciones

### Prioridad 1: CRÍTICA (Hacer Hoy)

| # | Tarea | Archivo | Tiempo |
|---|-------|---------|--------|
| 1 | Configurar orden alfabético en Storybook | `.storybook/main.ts`, `.storybook/preview.tsx` | 30 min |
| 2 | Verificar tipografía en componentes | Auditoría | 30 min |

**Total Prioridad 1:** 1 hora

### Prioridad 2: ALTA (Hacer Mañana)

| # | Tarea | Archivo | Tiempo |
|---|-------|---------|--------|
| 3 | Crear stories de tipografía | `src/components/Typography/Typography.stories.tsx` | 1 hora |
| 4 | Crear stories de temas | `.storybook/stories/Themes.stories.tsx` | 1.5 horas |
| 5 | Crear guía de variables CSS | `docs/CSS-VARIABLES-MATRIX.md` | 1 hora |

**Total Prioridad 2:** 3.5 horas

### Prioridad 3: MEDIA (Próxima Semana)

| # | Tarea | Archivo | Tiempo |
|---|-------|---------|--------|
| 6 | Crear guía de arquitectura | `docs/COMPONENT-ARCHITECTURE.md` | 1 hora |
| 7 | Crear guía de estándares | `docs/DESIGN-STANDARDS.md` | 1.5 horas |
| 8 | Crear script de validación | `scripts/validate-css-variables.js` | 1 hora |
| 9 | Crear guía visual de tipografía | `docs/TYPOGRAPHY-VISUAL-GUIDE.md` | 1 hora |

**Total Prioridad 3:** 4.5 horas

---

## 🎯 Resultado Esperado

### Después de Implementar

| Aspecto | Antes | Después | Mejora |
|---------|-------|---------|--------|
| Adaptación a Temas | 9/10 | 10/10 | +1 |
| Uso de Variables CSS | 9/10 | 10/10 | +1 |
| Tipografía | 7/10 | 10/10 | +3 |
| Estructura de Componentes | 9/10 | 10/10 | +1 |
| Organización de Menú | 5/10 | 10/10 | +5 |
| Estándares de Diseño | 8/10 | 10/10 | +2 |
| **PROMEDIO** | **8.5/10** | **10/10** | **+1.5** |

---

## ✅ Checklist de Implementación

### Fase 1: Orden Alfabético (Hoy)

- [ ] Actualizar `.storybook/main.ts`
- [ ] Actualizar `.storybook/preview.tsx`
- [ ] Verificar orden en Storybook
- [ ] Ejecutar tests
- [ ] Hacer commit

### Fase 2: Tipografía (Mañana)

- [ ] Auditoría de tipografía en componentes
- [ ] Crear stories de tipografía
- [ ] Crear stories de temas
- [ ] Crear matriz de variables CSS
- [ ] Ejecutar tests
- [ ] Hacer commit

### Fase 3: Documentación (Próxima Semana)

- [ ] Crear guía de arquitectura
- [ ] Crear guía de estándares
- [ ] Crear script de validación
- [ ] Crear guía visual
- [ ] Actualizar README
- [ ] Hacer commit

---

## 📊 Impacto Estimado

**Tiempo Total:** ~9 horas  
**Complejidad:** Media  
**Riesgo:** Bajo  
**Beneficio:** Alto (10/10 en todos los aspectos)

---

## 🚀 Próximos Pasos

1. **Hoy:** Implementar orden alfabético en Storybook
2. **Mañana:** Crear stories de tipografía y temas
3. **Próxima Semana:** Crear documentación completa
4. **Resultado:** 10/10 en todos los aspectos

---

**Documento creado:** 2 de Febrero, 2026  
**Versión:** 1.0  
**Estado:** Listo para implementar
