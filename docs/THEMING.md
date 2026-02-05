<!--
Ruta: docs/THEMING.md
Guía completa del sistema de Theming
-->

# Guía de Theming 🎨

Sistema completo de theming con soporte para múltiples temas y modo oscuro.

## 📚 Tabla de contenidos

- [Conceptos básicos](#conceptos-básicos)
- [Uso del ThemeProvider](#uso-del-themeprovider)
- [Hook useTheme](#hook-usetheme)
- [Temas predefinidos](#temas-predefinidos)
- [Crear un tema personalizado](#crear-un-tema-personalizado)
- [CSS Variables](#css-variables)
- [Dark Mode](#dark-mode)
- [Best Practices](#best-practices)

---

## Conceptos básicos

El sistema de theming usa **CSS Variables (Custom Properties)** para permitir cambios dinámicos de tema sin recargar la página.

**Arquitectura:**

```
Design Tokens (CSS Variables)
    ↓
ThemeProvider (React Context)
    ↓
useTheme Hook (Consumer)
    ↓
Componentes
```

## Uso del ThemeProvider

### Setup básico

```tsx
import { ThemeProvider } from '@oopart.cl/ui-componentes';
import '@oopart.cl/ui-componentes/styles';

function App() {
  return (
    <ThemeProvider defaultTheme="default" defaultMode="light">
      <YourApp />
    </ThemeProvider>
  );
}
```

### Props del ThemeProvider

```tsx
interface ThemeProviderProps {
  defaultTheme?: 'default' | 'fintech' | 'healthcare';  // Tema inicial
  defaultMode?: 'light' | 'dark';                       // Modo inicial
  storageKey?: string | false;                          // Key de localStorage
  children: React.ReactNode;
}
```

**Ejemplo con persistencia:**

```tsx
<ThemeProvider
  defaultTheme="fintech"
  defaultMode="dark"
  storageKey="mi-app-theme"  // Se guarda en localStorage
>
  <App />
</ThemeProvider>
```

**Deshabilitar persistencia:**

```tsx
<ThemeProvider storageKey={false}>
  <App />
</ThemeProvider>
```

## Hook useTheme

Accede y controla el tema desde cualquier componente.

### API completa

```tsx
const {
  theme,        // 'default' | 'fintech' | 'healthcare'
  mode,         // 'light' | 'dark'
  setTheme,     // (theme: ThemeName) => void
  setMode,      // (mode: ColorMode) => void
  toggleMode,   // () => void
} = useTheme();
```

### Ejemplos de uso

**Selector de tema:**

```tsx
import { useTheme } from '@oopart.cl/ui-componentes';

function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  return (
    <select value={theme} onChange={(e) => setTheme(e.target.value)}>
      <option value="default">Corporativo</option>
      <option value="fintech">Fintech</option>
      <option value="healthcare">Healthcare</option>
    </select>
  );
}
```

**Toggle dark mode:**

```tsx
function DarkModeToggle() {
  const { mode, toggleMode } = useTheme();

  return (
    <button onClick={toggleMode}>
      {mode === 'light' ? '🌙' : '☀️'}
    </button>
  );
}
```

**Componente reactivo al tema:**

```tsx
function ThemedComponent() {
  const { theme, mode } = useTheme();

  return (
    <div className={`component theme-${theme} mode-${mode}`}>
      Usando tema: {theme} en modo {mode}
    </div>
  );
}
```

## Temas predefinidos

### Default (Corporativo)

**Características:**
- Color primario: Azul #2563eb
- Color secundario: Gris Slate
- Fuente: Inter
- Uso: Aplicaciones empresariales, dashboards

**Preview:**

```tsx
<ThemeProvider defaultTheme="default">
  <Button variant="primary">Corporativo</Button>
</ThemeProvider>
```

### Fintech

**Características:**
- Color primario: Verde #10b981
- Color secundario: Naranja #f59e0b
- Fuente: Roboto
- Uso: Apps financieras, crypto, banking

**Preview:**

```tsx
<ThemeProvider defaultTheme="fintech">
  <Button variant="primary">Fintech</Button>
</ThemeProvider>
```

### Healthcare

**Características:**
- Color primario: Morado #8b5cf6
- Color secundario: Rosa #ec4899
- Fuente: Open Sans
- Uso: Apps médicas, salud, wellness

**Preview:**

```tsx
<ThemeProvider defaultTheme="healthcare">
  <Button variant="primary">Healthcare</Button>
</ThemeProvider>
```

## Crear un tema personalizado

### Paso 1: Crear archivo de tokens

Crea `src/themes/tokens/mi-tema.css`:

```css
/**
 * Tema: Mi Tema Personalizado
 * Paleta: Tus colores
 * Fuente: Tu fuente
 */

[data-theme='mi-tema'] {
  /* COLORES PRIMARIOS */
  --color-primary-50: #fef2f2;
  --color-primary-100: #fee2e2;
  --color-primary-200: #fecaca;
  --color-primary-300: #fca5a5;
  --color-primary-400: #f87171;
  --color-primary-500: #ef4444;  /* Color principal */
  --color-primary-600: #dc2626;
  --color-primary-700: #b91c1c;
  --color-primary-800: #991b1b;
  --color-primary-900: #7f1d1d;

  /* COLORES SECUNDARIOS */
  --color-secondary-50: #fffbeb;
  --color-secondary-100: #fef3c7;
  --color-secondary-200: #fde68a;
  --color-secondary-300: #fcd34d;
  --color-secondary-400: #fbbf24;
  --color-secondary-500: #f59e0b;  /* Color secundario */
  --color-secondary-600: #d97706;
  --color-secondary-700: #b45309;
  --color-secondary-800: #92400e;
  --color-secondary-900: #78350f;

  /* FUENTES */
  --font-family-sans: 'Poppins', sans-serif;
  --font-family-heading: 'Poppins', sans-serif;

  /* COLORES SEMÁNTICOS (opcional - sobreescribir) */
  --color-background: #ffffff;
  --color-foreground: #0f172a;
  --color-border: #e2e8f0;
}
```

### Paso 2: Importar en ThemeProvider

Edita `src/themes/ThemeProvider.tsx`:

```tsx
// Agregar import
import './tokens/mi-tema.css';
```

### Paso 3: Actualizar types

Edita `src/themes/types.ts`:

```tsx
export type ThemeName = 'default' | 'fintech' | 'healthcare' | 'mi-tema';
```

Actualiza validación en `ThemeProvider.tsx`:

```tsx
function isValidTheme(theme: string): boolean {
  return ['default', 'fintech', 'healthcare', 'mi-tema'].includes(theme);
}
```

### Paso 4: Usar el nuevo tema

```tsx
<ThemeProvider defaultTheme="mi-tema">
  <App />
</ThemeProvider>
```

## CSS Variables

### Variables principales

**Colores de marca:**

```css
/* Escala de 9 tonos (50-900) */
var(--color-primary-500)    /* Color primario principal */
var(--color-secondary-500)  /* Color secundario principal */
```

**Colores semánticos:**

```css
var(--color-success-500)    /* Verde - acciones exitosas */
var(--color-warning-500)    /* Naranja - advertencias */
var(--color-error-500)      /* Rojo - errores */
var(--color-info-500)       /* Azul - información */
```

**Colores de UI:**

```css
var(--color-background)         /* Fondo principal */
var(--color-foreground)         /* Texto principal */
var(--color-muted)              /* Fondo suave */
var(--color-muted-foreground)   /* Texto secundario */
var(--color-border)             /* Bordes */
```

**Spacing (sistema 4px):**

```css
var(--spacing-1)   /* 4px */
var(--spacing-2)   /* 8px */
var(--spacing-4)   /* 16px */
var(--spacing-8)   /* 32px */
```

**Border radius:**

```css
var(--radius-sm)   /* 4px */
var(--radius-md)   /* 6px */
var(--radius-lg)   /* 8px */
var(--radius-full) /* 9999px - circular */
```

**Shadows:**

```css
var(--shadow-sm)
var(--shadow-md)
var(--shadow-lg)
var(--shadow-xl)
```

**Fuentes:**

```css
var(--font-family-sans)
var(--font-family-heading)
var(--font-size-base)    /* 16px */
var(--font-weight-medium)
```

### Usar variables en componentes

**CSS Modules:**

```css
/* Button.module.css */
.button {
  background: var(--color-primary-500);
  color: white;
  padding: var(--spacing-2) var(--spacing-4);
  border-radius: var(--radius-md);
  font-family: var(--font-family-sans);
  transition: var(--transition-base);
}

.button:hover {
  background: var(--color-primary-600);
}
```

**Inline styles (no recomendado):**

```tsx
<div style={{ 
  color: 'var(--color-primary-500)',
  padding: 'var(--spacing-4)'
}}>
  Contenido
</div>
```

## Dark Mode

### Cómo funciona

El dark mode sobrescribe colores semánticos automáticamente:

```css
/* Light mode (default) */
--color-background: #ffffff;
--color-foreground: #0f172a;

/* Dark mode */
[data-mode='dark'] {
  --color-background: #0f172a;
  --color-foreground: #f1f5f9;
}
```

### Ajustes por tema en dark mode

```css
/* Ajustar color primario en dark para mejor contraste */
[data-theme='default'][data-mode='dark'] {
  --color-primary-500: #60a5fa; /* Azul más brillante */
}
```

### Detectar preferencia del sistema

```tsx
function App() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  return (
    <ThemeProvider defaultMode={prefersDark ? 'dark' : 'light'}>
      <YourApp />
    </ThemeProvider>
  );
}
```

## Best Practices

### ✅ DO

```css
/* Usar variables semánticas */
background: var(--color-background);
color: var(--color-foreground);

/* Usar tokens de spacing */
padding: var(--spacing-4);

/* Transiciones suaves */
transition: var(--transition-base);
```

### ❌ DON'T

```css
/* No usar colores hardcodeados */
background: #ffffff;  ❌
color: #000000;       ❌

/* No usar valores arbitrarios */
padding: 17px;        ❌

/* No sobrescribir variables directamente en componentes */
--color-primary-500: red; ❌
```

### Contraste accesible

Usa herramientas para verificar contraste WCAG AA:
- https://webaim.org/resources/contrastchecker/
- Ratio mínimo: **4.5:1** para texto normal

### Consistencia

- Usa la escala de tonos (50-900) consistentemente
- Prefiere `-500` como tono principal
- `-600` para hover
- `-700` para active

---

## 🎨 Herramientas útiles

**Generadores de paletas:**
- https://coolors.co/
- https://paletton.com/
- https://mycolor.space/

**Verificar accesibilidad:**
- https://webaim.org/resources/contrastchecker/
- https://contrast-ratio.com/

**Google Fonts:**
- https://fonts.google.com/

---

¿Preguntas sobre theming? Abre un [Discussion](https://github.com/TU_USUARIO/ui-kit/discussions) 🚀
