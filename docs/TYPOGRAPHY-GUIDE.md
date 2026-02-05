# 📝 Guía de Tipografía

Sistema de tipografía adaptable por tema con soporte para múltiples familias de fuentes.

---

## 📑 Tabla de Contenidos

1. [Visión General](#visión-general)
2. [Fuentes por Tema](#fuentes-por-tema)
3. [Escala Tipográfica](#escala-tipográfica)
4. [Pesos de Fuente](#pesos-de-fuente)
5. [Alturas de Línea](#alturas-de-línea)
6. [Uso en Componentes](#uso-en-componentes)
7. [Personalización](#personalización)
8. [Mejores Prácticas](#mejores-prácticas)

---

## Visión General

El sistema de tipografía está diseñado para ser **flexible y adaptable** a cada tema, permitiendo que la identidad visual cambie automáticamente sin modificar componentes.

### Arquitectura

```
Design Tokens (CSS Variables)
    ↓
Temas (Default, Fintech, Healthcare)
    ↓
Componentes (heredan automáticamente)
    ↓
Aplicación (cambio dinámico de tema)
```

### Ventajas

✅ **Consistencia:** Todos los componentes usan la misma fuente dentro de un tema  
✅ **Flexibilidad:** Cambiar de tema cambia automáticamente la tipografía  
✅ **Mantenibilidad:** Un solo lugar para actualizar fuentes  
✅ **Accesibilidad:** Fuentes seleccionadas por legibilidad  
✅ **Performance:** Fuentes cargadas desde Google Fonts  

---

## Fuentes por Tema

### 1. Tema Default (Corporativo)

**Fuente Principal:** Inter  
**Fuente Alternativa:** -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

```css
[data-theme='default'] {
  --font-family-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-family-heading: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

**Características:**
- Profesional y limpio
- Excelente legibilidad en pantalla
- Ideal para aplicaciones empresariales
- Pesos disponibles: 400, 500, 600, 700

**Ejemplo Visual:**

```
ABCDEFGHIJKLMNOPQRSTUVWXYZ
abcdefghijklmnopqrstuvwxyz
0123456789
```

---

### 2. Tema Fintech

**Fuente Principal:** Roboto  
**Fuente Alternativa:** -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

```css
[data-theme='fintech'] {
  --font-family-sans: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-family-heading: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

**Características:**
- Moderno y dinámico
- Excelente para interfaces financieras
- Muy legible en tamaños pequeños
- Pesos disponibles: 400, 500, 700

**Ejemplo Visual:**

```
ABCDEFGHIJKLMNOPQRSTUVWXYZ
abcdefghijklmnopqrstuvwxyz
0123456789
```

---

### 3. Tema Healthcare

**Fuente Principal:** Open Sans  
**Fuente Alternativa:** -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

```css
[data-theme='healthcare'] {
  --font-family-sans: 'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-family-heading: 'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

**Características:**
- Cálida y accesible
- Excelente para contenido médico
- Muy legible en todos los tamaños
- Pesos disponibles: 400, 600, 700

**Ejemplo Visual:**

```
ABCDEFGHIJKLMNOPQRSTUVWXYZ
abcdefghijklmnopqrstuvwxyz
0123456789
```

---

## Escala Tipográfica

Sistema de escala modular basado en 16px (1rem).

### Tamaños Disponibles

```css
:root {
  --font-size-xs: 0.75rem;    /* 12px */
  --font-size-sm: 0.875rem;   /* 14px */
  --font-size-base: 1rem;     /* 16px */
  --font-size-lg: 1.125rem;   /* 18px */
  --font-size-xl: 1.25rem;    /* 20px */
  --font-size-2xl: 1.5rem;    /* 24px */
  --font-size-3xl: 1.875rem;  /* 30px */
  --font-size-4xl: 2.25rem;   /* 36px */
  --font-size-5xl: 3rem;      /* 48px */
}
```

### Tabla de Referencia

| Variable | Tamaño | Uso |
|----------|--------|-----|
| `--font-size-xs` | 12px | Labels pequeños, hints |
| `--font-size-sm` | 14px | Helper text, captions |
| `--font-size-base` | 16px | Body text, inputs |
| `--font-size-lg` | 18px | Subtítulos, labels |
| `--font-size-xl` | 20px | Títulos pequeños |
| `--font-size-2xl` | 24px | Títulos medianos |
| `--font-size-3xl` | 30px | Títulos grandes |
| `--font-size-4xl` | 36px | Títulos muy grandes |
| `--font-size-5xl` | 48px | Títulos hero |

### Ejemplo de Uso

```css
/* Label */
.label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

/* Body text */
.body {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
}

/* Heading */
.heading {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-semibold);
}
```

---

## Pesos de Fuente

### Pesos Disponibles

```css
:root {
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

### Tabla de Referencia

| Variable | Peso | Uso |
|----------|------|-----|
| `--font-weight-normal` | 400 | Body text, párrafos |
| `--font-weight-medium` | 500 | Labels, botones |
| `--font-weight-semibold` | 600 | Subtítulos, énfasis |
| `--font-weight-bold` | 700 | Títulos, headings |

### Ejemplo de Uso

```css
/* Body text */
.body {
  font-weight: var(--font-weight-normal);
}

/* Label */
.label {
  font-weight: var(--font-weight-medium);
}

/* Heading */
.heading {
  font-weight: var(--font-weight-semibold);
}

/* Strong emphasis */
.strong {
  font-weight: var(--font-weight-bold);
}
```

---

## Alturas de Línea

### Alturas Disponibles

```css
:root {
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;
}
```

### Tabla de Referencia

| Variable | Valor | Uso |
|----------|-------|-----|
| `--line-height-tight` | 1.25 | Títulos, headings |
| `--line-height-normal` | 1.5 | Body text, párrafos |
| `--line-height-relaxed` | 1.75 | Contenido largo, artículos |

### Ejemplo de Uso

```css
/* Heading */
.heading {
  line-height: var(--line-height-tight);
}

/* Body text */
.body {
  line-height: var(--line-height-normal);
}

/* Long form content */
.article {
  line-height: var(--line-height-relaxed);
}
```

---

## Uso en Componentes

### Cómo los Componentes Usan Tipografía

Todos los componentes heredan automáticamente la tipografía del tema:

```css
/* Button */
.button {
  font-family: var(--font-family-sans);
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-base);
  line-height: var(--line-height-tight);
}

/* Input */
.input {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-base);
  line-height: var(--line-height-normal);
}

/* Label */
.label {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-normal);
}
```

### Cambio Automático de Tema

Cuando cambias de tema, la tipografía se actualiza automáticamente:

```tsx
import { useTheme } from '@oopart.cl/ui-componentes';

function App() {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <button onClick={() => setTheme('default')}>
        Default (Inter)
      </button>
      <button onClick={() => setTheme('fintech')}>
        Fintech (Roboto)
      </button>
      <button onClick={() => setTheme('healthcare')}>
        Healthcare (Open Sans)
      </button>
      
      {/* Todos los componentes aquí cambiarán de fuente */}
      <Button>Click me</Button>
      <Input placeholder="Type here" />
    </div>
  );
}
```

---

## Personalización

### Crear un Tema con Tipografía Personalizada

#### Paso 1: Crear archivo de tokens

Crea `src/themes/tokens/mi-tema.css`:

```css
/**
 * Tema: Mi Tema Personalizado
 * Fuente: Poppins
 */

[data-theme='mi-tema'] {
  /* COLORES */
  --color-primary-500: #ef4444;
  --color-secondary-500: #f59e0b;
  
  /* TIPOGRAFÍA PERSONALIZADA */
  --font-family-sans: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-family-heading: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  
  /* COLORES SEMÁNTICOS */
  --color-background: #ffffff;
  --color-foreground: #111827;
  --color-border: #e5e7eb;
}
```

#### Paso 2: Importar en ThemeProvider

Edita `src/themes/ThemeProvider.tsx`:

```tsx
// Agregar import
import './tokens/mi-tema.css';
```

#### Paso 3: Actualizar types

Edita `src/themes/types.ts`:

```tsx
export type ThemeName = 'default' | 'fintech' | 'healthcare' | 'mi-tema';
```

#### Paso 4: Usar el nuevo tema

```tsx
<ThemeProvider defaultTheme="mi-tema">
  <App />
</ThemeProvider>
```

### Cambiar Tipografía en Runtime

```tsx
import { useTheme } from '@oopart.cl/ui-componentes';

function App() {
  const { theme, setTheme } = useTheme();

  const handleFontChange = (font) => {
    // Cambiar a tema con esa fuente
    if (font === 'inter') setTheme('default');
    if (font === 'roboto') setTheme('fintech');
    if (font === 'opensans') setTheme('healthcare');
  };

  return (
    <div>
      <select onChange={(e) => handleFontChange(e.target.value)}>
        <option value="inter">Inter (Default)</option>
        <option value="roboto">Roboto (Fintech)</option>
        <option value="opensans">Open Sans (Healthcare)</option>
      </select>
    </div>
  );
}
```

---

## Mejores Prácticas

### ✅ DO

```css
/* Usar variables de tipografía */
font-family: var(--font-family-sans);
font-size: var(--font-size-base);
font-weight: var(--font-weight-medium);
line-height: var(--line-height-normal);

/* Usar escala modular */
.heading { font-size: var(--font-size-2xl); }
.body { font-size: var(--font-size-base); }
.small { font-size: var(--font-size-sm); }

/* Combinar peso y tamaño */
.label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}
```

### ❌ DON'T

```css
/* No usar fuentes hardcodeadas */
font-family: 'Inter', sans-serif;  ❌

/* No usar tamaños arbitrarios */
font-size: 17px;  ❌

/* No usar pesos no estándar */
font-weight: 550;  ❌

/* No mezclar sistemas */
font-size: 1.2em;  ❌
```

### Contraste Accesible

Asegúrate de que el contraste sea suficiente:

```css
/* Buen contraste */
color: var(--color-foreground);        /* #111827 */
background: var(--color-background);   /* #ffffff */
/* Ratio: 16.5:1 ✅ */

/* Contraste insuficiente */
color: var(--color-muted-foreground);  /* #6b7280 */
background: var(--color-muted);        /* #f3f4f6 */
/* Ratio: 4.5:1 ⚠️ Límite mínimo */
```

### Responsive Typography

```css
/* Base */
.heading {
  font-size: var(--font-size-2xl);
  line-height: var(--line-height-tight);
}

/* Mobile */
@media (max-width: 640px) {
  .heading {
    font-size: var(--font-size-xl);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .heading {
    font-size: var(--font-size-3xl);
  }
}
```

---

## Herramientas Útiles

**Verificar Contraste:**
- https://webaim.org/resources/contrastchecker/
- https://contrast-ratio.com/

**Fuentes Google:**
- https://fonts.google.com/

**Tipografía:**
- https://type-scale.com/
- https://www.modularscale.com/

---

## Resumen

| Aspecto | Default | Fintech | Healthcare |
|---------|---------|---------|------------|
| Fuente | Inter | Roboto | Open Sans |
| Carácter | Profesional | Moderno | Cálido |
| Uso | Empresarial | Financiero | Médico |
| Pesos | 400-700 | 400-700 | 400-700 |

**Conclusión:** El sistema de tipografía está diseñado para ser flexible, accesible y consistente en todos los temas.

---

**Última actualización:** 2026-02-02  
**Versión:** 1.0
