<!--
Ruta: PROMPT-CONTEXTO-PROYECTO.md
Prompt de contexto para Claude - Úsalo al inicio de nuevas conversaciones
-->

# Contexto del Proyecto: @oopart.cl/ui-componentes

Hola Claude, soy Andrés, desarrollador senior fullstack. Estoy construyendo una librería de componentes UI en React + TypeScript con soporte multi-tema.

## 📁 Estructura actual del proyecto

```
ui-kit/
├── .github/workflows/ci.yml      # CI/CD automático
├── .storybook/                   # Configuración Storybook
│   ├── main.ts
│   ├── preview.tsx              # Theme switcher
│   └── manager.ts
├── docs/                         # Documentación
│   ├── SPECS-FASE-1-MVP.md      # ⭐ ESPECIFICACIONES FASE 1 (LEE ESTO)
│   ├── SPECS-FASE-2-INTERMEDIA.md
│   ├── SETUP-MAC.md
│   ├── SETUP-WINDOWS.md
│   └── THEMING.md
├── scripts/
│   └── create-component.js      # CLI: pnpm create:comp ComponentName
├── src/
│   ├── components/              # Componentes (VACÍO - aquí trabajaremos)
│   ├── styles/global.css        # Reset CSS + fuentes
│   ├── themes/                  # Sistema de theming
│   │   ├── tokens/
│   │   │   ├── base.css         # Variables globales
│   │   │   ├── default.css      # Tema corporativo (azul)
│   │   │   ├── fintech.css      # Tema fintech (verde)
│   │   │   ├── healthcare.css   # Tema healthcare (morado)
│   │   │   └── dark-mode.css    # Dark mode
│   │   ├── ThemeProvider.tsx
│   │   ├── useTheme.ts
│   │   └── types.ts
│   ├── utils/
│   │   └── cn.ts               # Helper para classNames
│   └── index.ts                # Exports públicos
├── templates/
│   └── Component.template.tsx  # Template para nuevos componentes
├── package.json                # Dependencias + scripts
├── vite.config.ts              # Build config
├── vitest.config.ts            # Testing config
├── tsconfig.json               # TypeScript config
└── README.md
```

## 🎯 Estado actual del proyecto

### ✅ FASE 0 - Setup (COMPLETADA - 100%)

**Infraestructura implementada:**

#### 1. Build & Tooling
- **Vite 5** configurado para build de librería (ESM + UMD)
- **TypeScript** con tipos estrictos
- **pnpm** como package manager
- **vite-plugin-dts** para generación automática de tipos
- Build output: `dist/ui-kit.es.js`, `dist/ui-kit.umd.js`, `dist/style.css`

#### 2. Sistema de Theming (COMPLETAMENTE FUNCIONAL)

**Archivos CSS implementados:**

`src/themes/tokens/base.css` - Design Tokens globales:
- Sistema de spacing (escala 4px): --spacing-1 a --spacing-20
- Border radius: --radius-sm a --radius-full
- Shadows: --shadow-sm a --shadow-xl
- Transitions: --transition-fast/base/slow
- Font sizes: --font-size-xs a --font-size-5xl
- Colors semánticos base (primary, secondary, success, warning, error, info, grays)
- Z-index system: --z-dropdown, --z-modal, --z-tooltip, etc.

`src/themes/tokens/default.css` - Tema Corporativo:
- Color primario: Azul #2563eb (paleta 50-900)
- Color secundario: Gris Slate (paleta 50-900)
- Fuente: Inter

`src/themes/tokens/fintech.css` - Tema Fintech:
- Color primario: Verde #10b981 (paleta 50-900)
- Color secundario: Naranja #f59e0b (paleta 50-900)
- Fuente: Roboto

`src/themes/tokens/healthcare.css` - Tema Healthcare:
- Color primario: Morado #8b5cf6 (paleta 50-900)
- Color secundario: Rosa #ec4899 (paleta 50-900)
- Fuente: Open Sans

`src/themes/tokens/dark-mode.css` - Dark Mode:
- Sobrescribe colores semánticos para modo oscuro
- Ajustes específicos por tema en dark mode
- Sombras ajustadas para mejor contraste

**Componentes React implementados:**

`src/themes/ThemeProvider.tsx`:
```tsx
// Provider con Context API
- Props: defaultTheme, defaultMode, storageKey, children
- Aplica data-theme y data-mode al html element
- Persistencia en localStorage
- Hook de estado para theme y mode
```

`src/themes/useTheme.ts`:
```tsx
// Hook personalizado
- Retorna: { theme, mode, setTheme, setMode, toggleMode }
- Throw error si usado fuera de ThemeProvider
```

`src/themes/types.ts`:
```tsx
// TypeScript types
- ThemeName = 'default' | 'fintech' | 'healthcare'
- ColorMode = 'light' | 'dark'
- ThemeConfig, ThemeContextValue, ThemeProviderProps
```

**Ejemplo de uso del sistema de theming:**
```tsx
import { ThemeProvider, useTheme } from '@oopart.cl/ui-componentes';

function App() {
  return (
    <ThemeProvider defaultTheme="fintech" defaultMode="dark">
      <MyApp />
    </ThemeProvider>
  );
}

function ThemeSwitcher() {
  const { theme, setTheme, mode, toggleMode } = useTheme();
  return (
    <button onClick={() => setTheme('healthcare')}>Switch Theme</button>
  );
}
```

#### 3. Utilidades implementadas

`src/utils/cn.ts` - Utility para combinar classNames:
```tsx
// Función similar a clsx pero sin dependencias
export function cn(...inputs: ClassValue[]): string;

// Ejemplo de uso:
cn('base-class', isActive && 'active', { disabled: isDisabled })
// => 'base-class active disabled'
```

**IMPORTANTE:** Siempre usa `cn()` en tus componentes para combinar clases.

#### 4. Estilos Globales

`src/styles/global.css`:
- CSS Reset básico
- Font imports de Google Fonts (Inter, Roboto, Open Sans)
- Variables de fuentes globales
- Box-sizing, smooth font rendering

#### 5. Testing Setup

`src/test/setup.ts`:
- Integración de @testing-library/jest-dom
- Matchers extendidos para Vitest
- Cleanup automático después de cada test

**Vitest configurado con:**
- Environment: jsdom
- Coverage provider: v8
- Cobertura excluye: node_modules, tests, stories, types

#### 6. Storybook 8 Configurado

`.storybook/main.ts`:
- Framework: @storybook/react-vite
- Addons: essentials, interactions, links
- Autodocs habilitado
- Path aliases configurados

`.storybook/preview.tsx`:
- **Theme Switcher en toolbar** (globalTypes)
- Decorador con ThemeProvider automático
- Background adaptativo según tema
- Opciones: default, fintech, healthcare + light/dark

`.storybook/manager.ts`:
- Customización de UI de Storybook
- Branding: @oopart.cl/ui-componentes
- Theme personalizado (colores, fuentes)

**Al correr `pnpm dev`:**
- Storybook abre en http://localhost:6006
- Theme switcher visible en toolbar superior
- Cambio de tema en tiempo real

#### 7. CI/CD GitHub Actions

`.github/workflows/ci.yml`:
- **Job test:** TypeScript check, lint, tests, build
- **Job publish:** Publica a GitHub Packages en tags v*
- **Job storybook:** Build de Storybook en main branch

#### 8. Scripts de Generación

`scripts/create-component.js`:
- CLI: `pnpm create:comp ComponentName`
- Genera estructura completa: .tsx, .module.css, .test.tsx, .stories.tsx, index.ts
- Soporta subdirectorios: `pnpm create:comp Input --dir forms`

`templates/Component.template.tsx`:
- Template con placeholders {{ComponentName}}
- Estructura base con props interface
- Imports de cn() y CSS modules
- forwardRef preparado

#### 9. Configuraciones

**package.json** - Scripts disponibles:
```json
{
  "dev": "storybook dev -p 6006",
  "build": "tsc && vite build",
  "test": "vitest",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest --coverage",
  "lint": "eslint . --ext ts,tsx",
  "lint:fix": "eslint . --ext ts,tsx --fix",
  "format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
  "typecheck": "tsc --noEmit",
  "create:comp": "node scripts/create-component.js"
}
```

**vite.config.ts:**
- Library mode habilitado
- External: react, react-dom
- CSS Modules con scoped names
- Path aliases: @, @/components, @/themes, @/utils

**tsconfig.json:**
- Target: ES2020
- Module: ESNext
- Strict mode activado
- Path aliases configurados
- JSX: react-jsx

**Publicación:**
- Scope: @oopart.cl
- Registry: GitHub Packages (npm.pkg.github.com)
- Exports: ESM + UMD + types

### ❌ FASE 1 - MVP (PENDIENTE - 0% completado)

**5 componentes por implementar:**
1. Button (~3-4h)
2. Input (~4-5h)
3. Card (~3-4h)
4. Typography (~3-4h)
5. Select (~5-6h)

**Estimación total:** 20-26 horas

**Estado:** Infraestructura lista, ningún componente implementado aún.

## 📋 Tu tarea

### 1. LEE PRIMERO estas especificaciones:

**Archivo principal:** `docs/SPECS-FASE-1-MVP.md`

Este documento contiene:
- **Requirements:** Casos de uso y criterios de aceptación de cada componente
- **Design:** APIs completas con props, patrones de diseño, guías de accesibilidad
- **Tasks:** Pasos específicos con prompts listos para ti

### 2. Workflow recomendado:

Para cada componente (ejemplo: Button):

**Paso 1 - Generar estructura:**
```bash
pnpm create:comp Button
```

Esto crea automáticamente:
- `src/components/Button/Button.tsx`
- `src/components/Button/Button.module.css`
- `src/components/Button/Button.test.tsx`
- `src/components/Button/Button.stories.tsx`
- `src/components/Button/index.ts`

**Paso 2 - Implementar según specs:**

Abre `docs/SPECS-FASE-1-MVP.md` y busca la sección del componente.

Cada tarea tiene un **prompt específico** que debes seguir, ejemplo:

```
TASK-BTN-002: Implementar lógica del componente

Prompt para Claude:
"Implementa el componente Button según estas especificaciones:
- Props: children, variant (primary|secondary|outline|ghost), size (sm|md|lg)...
- Usar cn() helper para combinar clases
- [más instrucciones detalladas]"
```

**Paso 3 - Implementar estilos:**

Usa **CSS Modules** + **CSS Variables** del sistema de theming:

```css
/* Button.module.css */
.button {
  font-family: var(--font-family-sans);
  color: var(--color-foreground);
  background: var(--color-primary-500);
  padding: var(--spacing-3) var(--spacing-6);
  border-radius: var(--radius-md);
  transition: var(--transition-base);
}

.button:hover {
  background: var(--color-primary-600);
}
```

**Variables disponibles:** Ver `src/themes/tokens/base.css`

**Paso 4 - Tests:**

Usa Vitest + React Testing Library:

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

**Paso 5 - Storybook stories:**

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
  },
};
```

**Paso 6 - Exportar:**

Agregar en `src/index.ts`:
```tsx
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';
```

**Paso 7 - Validar:**
```bash
pnpm test        # Tests pasan
pnpm lint        # Sin errores
pnpm typecheck   # TypeScript OK
pnpm dev         # Ver en Storybook
```

### 3. Orden recomendado de implementación:

1. **Button** (3-4h) - Más simple, establece patrones
2. **Input** (4-5h) - Form element básico
3. **Card** (3-4h) - Layout component
4. **Typography** (3-4h) - Sistema tipográfico
5. **Select** (5-6h) - Más complejo, requiere dropdown

## 🎨 Sistema de Theming - Cómo Usarlo

### Variables CSS Disponibles (ya implementadas)

**IMPORTANTE:** Todos los componentes DEBEN usar estas variables en lugar de valores hardcodeados.

#### Colores (se adaptan automáticamente al tema y dark mode)

```css
/* Colores de marca (cambian según tema) */
var(--color-primary-50) a var(--color-primary-900)   /* Paleta primaria */
var(--color-secondary-50) a var(--color-secondary-900) /* Paleta secundaria */

/* Colores de estado (consistentes en todos los temas) */
var(--color-success-500)   /* Verde #22c55e */
var(--color-warning-500)   /* Naranja #f59e0b */
var(--color-error-500)     /* Rojo #ef4444 */
var(--color-info-500)      /* Azul #3b82f6 */

/* Colores semánticos de UI (se adaptan a dark mode) */
var(--color-background)         /* Fondo principal */
var(--color-foreground)         /* Texto principal */
var(--color-muted)              /* Fondo suave/sutil */
var(--color-muted-foreground)   /* Texto secundario */
var(--color-border)             /* Bordes */
var(--color-input)              /* Background de inputs */
var(--color-ring)               /* Focus ring (outline) */

/* Grises (se invierten en dark mode) */
var(--color-gray-50) a var(--color-gray-900)
```

#### Spacing (sistema 4px base)

```css
var(--spacing-0)   /* 0 */
var(--spacing-1)   /* 4px */
var(--spacing-2)   /* 8px */
var(--spacing-3)   /* 12px */
var(--spacing-4)   /* 16px */
var(--spacing-5)   /* 20px */
var(--spacing-6)   /* 24px */
var(--spacing-8)   /* 32px */
var(--spacing-10)  /* 40px */
var(--spacing-12)  /* 48px */
var(--spacing-16)  /* 64px */
var(--spacing-20)  /* 80px */
```

#### Typography

```css
/* Font families (cambian según tema) */
var(--font-family-sans)     /* Inter/Roboto/Open Sans según tema */
var(--font-family-heading)  /* Igual que sans */
var(--font-family-mono)     /* Monospace */

/* Font sizes */
var(--font-size-xs)    /* 12px */
var(--font-size-sm)    /* 14px */
var(--font-size-base)  /* 16px */
var(--font-size-lg)    /* 18px */
var(--font-size-xl)    /* 20px */
var(--font-size-2xl)   /* 24px */
var(--font-size-3xl)   /* 30px */
var(--font-size-4xl)   /* 36px */
var(--font-size-5xl)   /* 48px */

/* Font weights */
var(--font-weight-normal)    /* 400 */
var(--font-weight-medium)    /* 500 */
var(--font-weight-semibold)  /* 600 */
var(--font-weight-bold)      /* 700 */

/* Line heights */
var(--line-height-tight)    /* 1.25 */
var(--line-height-normal)   /* 1.5 */
var(--line-height-relaxed)  /* 1.75 */
```

#### Border Radius

```css
var(--radius-none)  /* 0 */
var(--radius-sm)    /* 4px */
var(--radius-md)    /* 6px */
var(--radius-lg)    /* 8px */
var(--radius-xl)    /* 12px */
var(--radius-2xl)   /* 16px */
var(--radius-full)  /* 9999px - circular */
```

#### Shadows

```css
var(--shadow-sm)   /* Sombra sutil */
var(--shadow-md)   /* Sombra mediana */
var(--shadow-lg)   /* Sombra grande */
var(--shadow-xl)   /* Sombra extra grande */
```

#### Transitions

```css
var(--transition-fast)  /* 150ms cubic-bezier(0.4, 0, 0.2, 1) */
var(--transition-base)  /* 250ms cubic-bezier(0.4, 0, 0.2, 1) */
var(--transition-slow)  /* 350ms cubic-bezier(0.4, 0, 0.2, 1) */
```

#### Z-index

```css
var(--z-base)           /* 0 */
var(--z-dropdown)       /* 1000 */
var(--z-sticky)         /* 1100 */
var(--z-fixed)          /* 1200 */
var(--z-modal-backdrop) /* 1300 */
var(--z-modal)          /* 1400 */
var(--z-popover)        /* 1500 */
var(--z-tooltip)        /* 1600 */
```

### Ejemplo completo de componente usando el sistema

```tsx
// Button.tsx
import React from 'react';
import { cn } from '@/utils';
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        styles.button,
        styles[`button--${variant}`],
        styles[`button--${size}`],
        disabled && styles['button--disabled'],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
```

```css
/* Button.module.css */
.button {
  /* Base - SIEMPRE usar variables */
  font-family: var(--font-family-sans);
  font-weight: var(--font-weight-medium);
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  transition: var(--transition-base);
  
  /* Display */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
}

/* Variants - colores adaptativos */
.button--primary {
  background: var(--color-primary-500);
  color: white;
}

.button--primary:hover {
  background: var(--color-primary-600);
}

.button--primary:active {
  background: var(--color-primary-700);
}

.button--secondary {
  background: var(--color-secondary-500);
  color: white;
}

.button--secondary:hover {
  background: var(--color-secondary-600);
}

/* Sizes - spacing consistente */
.button--sm {
  padding: var(--spacing-2) var(--spacing-4);
  font-size: var(--font-size-sm);
  gap: var(--spacing-1);
}

.button--md {
  padding: var(--spacing-3) var(--spacing-6);
  font-size: var(--font-size-base);
  gap: var(--spacing-2);
}

.button--lg {
  padding: var(--spacing-4) var(--spacing-8);
  font-size: var(--font-size-lg);
  gap: var(--spacing-3);
}

/* States */
.button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Focus - accesibilidad */
.button:focus-visible {
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}
```

### Temas disponibles:
- **default:** Azul corporativo + Inter
- **fintech:** Verde + Roboto
- **healthcare:** Morado + Open Sans

### Cómo funciona automáticamente:

```tsx
// Usuario cambia tema en Storybook o app
<ThemeProvider defaultTheme="fintech" defaultMode="dark">
  <App />
</ThemeProvider>

// HTML resultante
<html data-theme="fintech" data-mode="dark">

// CSS Variables se aplican automáticamente
.button--primary {
  background: var(--color-primary-500); 
  /* Verde #10b981 en fintech */
  /* Azul #2563eb en default */
  /* Morado #8b5cf6 en healthcare */
}
```

### ✅ Reglas de oro para componentes:

1. **NUNCA uses colores hardcodeados:**
   ```css
   ❌ background: #2563eb;
   ✅ background: var(--color-primary-500);
   ```

2. **NUNCA uses valores de spacing arbitrarios:**
   ```css
   ❌ padding: 12px 24px;
   ✅ padding: var(--spacing-3) var(--spacing-6);
   ```

3. **SIEMPRE usa variables de fuente:**
   ```css
   ❌ font-family: 'Inter', sans-serif;
   ✅ font-family: var(--font-family-sans);
   ```

4. **SIEMPRE usa cn() helper:**
   ```tsx
   ✅ className={cn(styles.base, isActive && styles.active, className)}
   ```

5. **Focus visible para accesibilidad:**
   ```css
   ✅ .component:focus-visible {
     outline: 2px solid var(--color-ring);
     outline-offset: 2px;
   }
   ```

## 📏 Estándares de código

### Naming:
- Componentes: `PascalCase` (Button, InputField)
- Archivos: `PascalCase.tsx` para componentes
- CSS classes: `kebab-case` (button, input-field)
- CSS variables: `--kebab-case` (--color-primary-500)

### Props API consistente:
```tsx
interface ComponentProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  // ... HTML props con spread
}
```

### Accesibilidad:
- ARIA attributes apropiados
- Keyboard navigation
- Focus visible
- Contraste WCAG AA (4.5:1)

## 🧪 Testing

Cobertura mínima: **80%** por componente

Tests requeridos:
- Rendering básico
- Props aplicadas correctamente
- Interacciones (click, keyboard)
- Estados (disabled, loading)
- Accesibilidad (ARIA)

## 📚 Documentación de referencia

Si necesitas más contexto:
- **Theming:** `docs/THEMING.md`
- **Contribución:** `CONTRIBUTING.md`
- **Setup:** `docs/SETUP-MAC.md` o `docs/SETUP-WINDOWS.md`

## 🚀 Comandos útiles

```bash
# Desarrollo
pnpm install           # Instalar dependencias
pnpm dev              # Storybook en http://localhost:6006
pnpm create:comp Name # Generar nuevo componente

# Validación
pnpm test             # Tests en watch mode
pnpm test --run       # Tests una vez
pnpm lint             # ESLint
pnpm lint:fix         # Fix automático
pnpm typecheck        # TypeScript check
pnpm build            # Build de librería

# Formateo
pnpm format           # Prettier write
pnpm format:check     # Prettier check
```

## 💬 Cómo comunicarte conmigo (Andrés)

### Flujo de trabajo que prefiero:

1. **Muéstrame qué vas a hacer ANTES de hacerlo:**
   - Lista de archivos a modificar/crear
   - Resumen breve de cambios
   - Espera mi OK

2. **Paso a paso:**
   - No generes todo de una vez
   - Hazlo incrementalmente
   - Espera mi aprobación en cada paso

3. **Sé breve:**
   - Explicaciones concisas
   - Evita postámbulos largos
   - Código primero, explicaciones después

### ❌ NO hagas esto:
- Generar código completo sin mi confirmación
- Respuestas muy largas que expiren la sesión
- Crear múltiples componentes a la vez

### ✅ SÍ haz esto:
- Preguntas aclaratorias si hay ambigüedad
- Mostrar plan antes de ejecutar
- Seguir estrictamente las specs del documento
- Reutilizar código existente (ver otros componentes)

## 🎯 Objetivo inmediato

**Tu primera tarea:**

1. Confirma que entendiste el contexto
2. Lee `docs/SPECS-FASE-1-MVP.md` (sección Button)
3. Proponme el plan para implementar Button:
   - Archivos a crear
   - Orden de implementación
   - Espera mi OK

**Pregunta inicial para ti:**
*"He leído el contexto del proyecto. ¿Quieres que empecemos con el componente Button según las especificaciones de SPECS-FASE-1-MVP.md? Primero te mostraré el plan antes de generar código."*

---

## 📝 Notas adicionales

- Estoy en **Santiago, Chile** (GMT-3)
- Trabajo en **Mac**
- Uso **pnpm** como package manager
- Node version: **18.18.0**
- El proyecto usa **GitHub Packages** para distribución
- Equipo: 3 personas con experiencia intermedia en design systems

---

**¿Listo para empezar? Primero lee las specs y proponme el plan para Button.**

---

## 🔧 Código Existente que DEBES Reutilizar

### 1. Helper cn() - SIEMPRE úsalo para classNames

```tsx
import { cn } from '@/utils';

// En tu componente:
<div className={cn(
  styles.base,
  variant === 'primary' && styles.primary,
  disabled && styles.disabled,
  className // Permite override desde props
)} />
```

### 2. ThemeProvider y useTheme - Ya implementados

```tsx
// Ya existe en src/themes/
import { ThemeProvider, useTheme } from '@/themes';

// Usar en componentes que necesiten acceso al tema
function MyComponent() {
  const { theme, mode, setTheme, toggleMode } = useTheme();
  // ...
}
```

### 3. CSS Variables - Tabla de referencia rápida

**Más usados en componentes:**
```css
/* Colores */
var(--color-primary-500)      /* Color principal del tema */
var(--color-foreground)       /* Texto */
var(--color-background)       /* Fondo */
var(--color-border)           /* Bordes */
var(--color-ring)             /* Focus outline */

/* Spacing comunes */
var(--spacing-2) var(--spacing-4)  /* Padding small */
var(--spacing-3) var(--spacing-6)  /* Padding medium */
var(--spacing-4) var(--spacing-8)  /* Padding large */

/* Typography */
var(--font-family-sans)       /* Fuente del tema */
var(--font-size-sm)           /* 14px */
var(--font-size-base)         /* 16px */
var(--font-size-lg)           /* 18px */

/* Otros */
var(--radius-md)              /* Border radius normal */
var(--transition-base)        /* Transiciones */
var(--shadow-md)              /* Sombras */
```

### 4. Estructura de archivos generados por CLI

Cuando ejecutas `pnpm create:comp Button`, se genera:

```
src/components/Button/
├── Button.tsx          ← Implementa lógica aquí
├── Button.module.css   ← Estilos con CSS Variables
├── Button.test.tsx     ← Tests (Vitest + RTL)
├── Button.stories.tsx  ← Storybook stories
└── index.ts            ← Exports (no modificar)
```

### 5. Template base generado (referencia)

```tsx
// Estructura base que genera el CLI
import React from 'react';
import { cn } from '@/utils';
import styles from './Component.module.css';

export interface ComponentProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function Component({
  children,
  variant = 'primary',
  className,
  ...props
}: ComponentProps) {
  return (
    <div
      className={cn(
        styles.component,
        styles[`component--${variant}`],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
```

### 6. Tests base (referencia)

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Component } from './Component';

describe('Component', () => {
  it('renders without crashing', () => {
    render(<Component>Test</Component>);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
  
  // Más tests según specs...
});
```

### 7. Story base (referencia)

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Component } from './Component';

const meta = {
  title: 'Components/Component',
  component: Component,
  tags: ['autodocs'],
} satisfies Meta<typeof Component>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Component Example',
  },
};
```

### 8. Exports en src/index.ts

```tsx
// Después de implementar cada componente, agregar:
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';

// Este patrón para TODOS los componentes
```

---

## 📋 Checklist de validación (úsala después de cada componente)

```bash
# Antes de considerar un componente "completo":

✅ pnpm test           # Tests pasan (>80% coverage)
✅ pnpm lint           # 0 errores ESLint
✅ pnpm typecheck      # 0 errores TypeScript
✅ pnpm build          # Build exitoso
✅ pnpm dev            # Visible en Storybook

# En Storybook verificar:
✅ Theme switcher funciona (default, fintech, healthcare)
✅ Dark mode funciona
✅ Todas las variantes visibles
✅ No console errors
✅ Accesibilidad (Tab navigation, focus visible)
```

---

## 🎯 Recordatorios Finales

**Al implementar componentes:**
1. ✅ Lee SPECS-FASE-1-MVP.md sección del componente
2. ✅ Usa `pnpm create:comp ComponentName`
3. ✅ Sigue el prompt específico del componente
4. ✅ Usa SIEMPRE CSS Variables (nunca hardcodear)
5. ✅ Usa SIEMPRE cn() helper
6. ✅ Tests >80% coverage
7. ✅ ARIA attributes apropiados
8. ✅ Valida con checklist arriba

**Workflow conmigo (Andrés):**
1. 📋 Muéstrame plan ANTES de generar código
2. ⏸️ Espera mi OK
3. 🔨 Implementa paso a paso
4. ✅ Valida con checklist

---

**¿Listo para empezar? Primero lee las specs y proponme el plan para Button.**
