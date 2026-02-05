# 🎨 Estándares de Diseño

**Documento:** Guía de estándares visuales y de diseño  
**Fecha:** 2 de Febrero, 2026  
**Versión:** 1.0

---

## 📑 Tabla de Contenidos

1. [Spacing System](#spacing-system)
2. [Border Radius](#border-radius)
3. [Shadows](#shadows)
4. [Colores](#colores)
5. [Tipografía](#tipografía)
6. [Animaciones](#animaciones)
7. [Responsive Design](#responsive-design)
8. [Accesibilidad](#accesibilidad)

---

## Spacing System

Sistema de spacing basado en múltiplos de 4px.

### Escala de Spacing

| Variable | Valor | Uso |
|----------|-------|-----|
| `--spacing-0` | 0px | Sin espaciado |
| `--spacing-1` | 4px | Gaps muy pequeños, bordes internos |
| `--spacing-2` | 8px | Gaps pequeños, padding pequeño |
| `--spacing-3` | 12px | Padding estándar pequeño |
| `--spacing-4` | 16px | Padding estándar, gaps medianos |
| `--spacing-5` | 20px | Padding mediano |
| `--spacing-6` | 24px | Padding mediano-grande |
| `--spacing-8` | 32px | Padding grande, gaps grandes |
| `--spacing-10` | 40px | Padding muy grande |
| `--spacing-12` | 48px | Padding extra grande |
| `--spacing-16` | 64px | Secciones grandes |
| `--spacing-20` | 80px | Secciones muy grandes |

### Uso en Componentes

```css
/* Botón pequeño */
.button-sm {
  padding: var(--spacing-2) var(--spacing-3);
}

/* Botón mediano */
.button-md {
  padding: var(--spacing-3) var(--spacing-4);
}

/* Botón grande */
.button-lg {
  padding: var(--spacing-4) var(--spacing-6);
}

/* Card */
.card {
  padding: var(--spacing-6);
  gap: var(--spacing-4);
}

/* Modal */
.modal {
  padding: var(--spacing-8);
}
```

### Reglas de Spacing

- ✅ Usar siempre variables CSS
- ✅ Mantener consistencia visual
- ✅ Usar múltiplos de 4px
- ✅ Aumentar spacing en pantallas grandes
- ❌ No usar valores hardcodeados
- ❌ No mezclar sistemas de spacing

---

## Border Radius

Radios de borde para diferentes componentes.

### Escala de Border Radius

| Variable | Valor | Uso |
|----------|-------|-----|
| `--radius-none` | 0px | Sin redondeo |
| `--radius-sm` | 4px | Inputs, elementos pequeños |
| `--radius-md` | 6px | Botones, cards pequeñas |
| `--radius-lg` | 8px | Modales, cards grandes |
| `--radius-xl` | 12px | Elementos destacados |
| `--radius-2xl` | 16px | Elementos muy grandes |
| `--radius-full` | 9999px | Badges, avatares, pills |

### Uso en Componentes

```css
/* Input */
.input {
  border-radius: var(--radius-md);
}

/* Button */
.button {
  border-radius: var(--radius-md);
}

/* Card */
.card {
  border-radius: var(--radius-lg);
}

/* Badge */
.badge {
  border-radius: var(--radius-full);
}

/* Modal */
.modal {
  border-radius: var(--radius-lg);
}

/* Avatar */
.avatar {
  border-radius: var(--radius-full);
}
```

### Reglas de Border Radius

- ✅ Usar siempre variables CSS
- ✅ Mantener consistencia visual
- ✅ Usar `--radius-full` para elementos circulares
- ✅ Usar `--radius-md` para elementos estándar
- ❌ No usar valores hardcodeados
- ❌ No mezclar radios en el mismo componente

---

## Shadows

Sombras para profundidad y jerarquía visual.

### Escala de Shadows

| Variable | Valor | Uso |
|----------|-------|-----|
| `--shadow-sm` | 0 1px 2px 0 rgb(0 0 0 / 0.05) | Elementos sutiles |
| `--shadow-md` | 0 4px 6px -1px rgb(0 0 0 / 0.1) | Elementos medianos |
| `--shadow-lg` | 0 10px 15px -3px rgb(0 0 0 / 0.1) | Elementos grandes |
| `--shadow-xl` | 0 20px 25px -5px rgb(0 0 0 / 0.1) | Modales, popovers |

### Uso en Componentes

```css
/* Card sutil */
.card-subtle {
  box-shadow: var(--shadow-sm);
}

/* Card estándar */
.card {
  box-shadow: var(--shadow-md);
}

/* Card destacada */
.card-elevated {
  box-shadow: var(--shadow-lg);
}

/* Modal */
.modal {
  box-shadow: var(--shadow-xl);
}

/* Dropdown */
.dropdown {
  box-shadow: var(--shadow-lg);
}

/* Tooltip */
.tooltip {
  box-shadow: var(--shadow-md);
}
```

### Reglas de Shadows

- ✅ Usar siempre variables CSS
- ✅ Aumentar sombra con profundidad
- ✅ Usar `--shadow-xl` para modales
- ✅ Usar `--shadow-md` para elementos estándar
- ❌ No usar múltiples sombras
- ❌ No usar sombras muy oscuras

---

## Colores

Sistema de colores con escala 50-900 y colores semánticos.

### Colores Primarios por Tema

| Tema | Color | Hex | Uso |
|------|-------|-----|-----|
| **Default** | Azul | #2563eb | Botones, links, acciones |
| **Fintech** | Verde | #10b981 | Botones, links, acciones |
| **Healthcare** | Morado | #8b5cf6 | Botones, links, acciones |

### Escala de Colores (50-900)

```css
/* Escala de color primario */
--color-primary-50:   #eff6ff  /* Muy claro */
--color-primary-100:  #dbeafe
--color-primary-200:  #bfdbfe
--color-primary-300:  #93c5fd
--color-primary-400:  #60a5fa
--color-primary-500:  #3b82f6  /* Base */
--color-primary-600:  #2563eb  /* Hover */
--color-primary-700:  #1d4ed8  /* Active */
--color-primary-800:  #1e40af
--color-primary-900:  #1e3a8a  /* Muy oscuro */
```

### Colores Semánticos

| Variable | Uso | Luz | Oscuro |
|----------|-----|------|--------|
| `--color-success-500` | Éxito, confirmación | Verde #10b981 | Verde #059669 |
| `--color-warning-500` | Advertencia | Naranja #f59e0b | Naranja #d97706 |
| `--color-error-500` | Error, peligro | Rojo #ef4444 | Rojo #dc2626 |
| `--color-info-500` | Información | Azul #3b82f6 | Azul #2563eb |

### Colores Neutrales

| Variable | Uso | Luz | Oscuro |
|----------|-----|------|--------|
| `--color-foreground` | Texto principal | Negro #000000 | Blanco #ffffff |
| `--color-muted-foreground` | Texto secundario | Gris #6b7280 | Gris #d1d5db |
| `--color-background` | Fondo | Blanco #ffffff | Negro #000000 |
| `--color-border` | Bordes | Gris claro #e5e7eb | Gris oscuro #374151 |
| `--color-input` | Inputs | Blanco #ffffff | Gris #1f2937 |
| `--color-muted` | Elementos deshabilitados | Gris claro #f3f4f6 | Gris oscuro #111827 |

### Uso en Componentes

```css
/* Botón primario */
.button-primary {
  background-color: var(--color-primary-500);
  color: white;
}

.button-primary:hover {
  background-color: var(--color-primary-600);
}

.button-primary:active {
  background-color: var(--color-primary-700);
}

/* Alert de éxito */
.alert-success {
  background-color: var(--color-success-50);
  border-color: var(--color-success-500);
  color: var(--color-success-700);
}

/* Input con error */
.input-error {
  border-color: var(--color-error-500);
  background-color: var(--color-error-50);
}

/* Texto muted */
.text-muted {
  color: var(--color-muted-foreground);
}
```

### Reglas de Colores

- ✅ Usar siempre variables CSS
- ✅ Usar escala 50-900 para variaciones
- ✅ Usar colores semánticos para estados
- ✅ Mantener contraste WCAG AA (4.5:1)
- ✅ Respetar dark mode automático
- ❌ No usar valores hardcodeados
- ❌ No crear nuevos colores sin documentar

---

## Tipografía

Sistema tipográfico con escala modular.

### Familias de Fuentes por Tema

| Tema | Fuente | Uso |
|------|--------|-----|
| **Default** | Inter | Corporativo, profesional |
| **Fintech** | Roboto | Moderno, limpio |
| **Healthcare** | Open Sans | Accesible, legible |

### Escala Tipográfica

| Variable | Tamaño | Uso |
|----------|--------|-----|
| `--font-size-xs` | 12px | Helper text, labels pequeños |
| `--font-size-sm` | 14px | Labels, texto pequeño |
| `--font-size-base` | 16px | Body text, inputs |
| `--font-size-lg` | 18px | Subtítulos, texto destacado |
| `--font-size-xl` | 20px | Títulos pequeños |
| `--font-size-2xl` | 24px | Títulos medianos |
| `--font-size-3xl` | 30px | Títulos grandes |
| `--font-size-4xl` | 36px | Títulos muy grandes |
| `--font-size-5xl` | 48px | Títulos hero |

### Pesos de Fuente

| Variable | Peso | Uso |
|----------|------|-----|
| `--font-weight-normal` | 400 | Body text, contenido |
| `--font-weight-medium` | 500 | Labels, botones |
| `--font-weight-semibold` | 600 | Subtítulos, énfasis |
| `--font-weight-bold` | 700 | Títulos, énfasis fuerte |

### Alturas de Línea

| Variable | Valor | Uso |
|----------|-------|-----|
| `--line-height-tight` | 1.25 | Títulos, texto compacto |
| `--line-height-normal` | 1.5 | Body text, contenido |
| `--line-height-relaxed` | 1.75 | Texto largo, legibilidad |

### Combinaciones Recomendadas

#### Título Principal
```css
.heading-1 {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  color: var(--color-foreground);
}
```

#### Subtítulo
```css
.heading-2 {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-tight);
  color: var(--color-foreground);
}
```

#### Body Text
```css
.body {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-normal);
  color: var(--color-foreground);
}
```

#### Label
```css
.label {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-normal);
  color: var(--color-foreground);
}
```

#### Helper Text
```css
.helper {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-normal);
  color: var(--color-muted-foreground);
}
```

### Reglas de Tipografía

- ✅ Usar siempre variables CSS
- ✅ Mantener escala modular
- ✅ Usar pesos apropiados para jerarquía
- ✅ Respetar alturas de línea
- ✅ Mantener contraste de color
- ❌ No usar fuentes custom sin documentar
- ❌ No mezclar escalas tipográficas

---

## Animaciones

Transiciones y animaciones suaves.

### Duraciones

| Variable | Valor | Uso |
|----------|-------|-----|
| `--duration-fast` | 150ms | Hover, cambios rápidos |
| `--duration-base` | 250ms | Transiciones estándar |
| `--duration-slow` | 350ms | Animaciones complejas |

### Easing Functions

| Variable | Valor | Uso |
|----------|-------|-----|
| `--ease-in-out` | cubic-bezier(0.4, 0, 0.2, 1) | Transiciones suaves |
| `--ease-out` | cubic-bezier(0, 0, 0.2, 1) | Entrada suave |
| `--ease-in` | cubic-bezier(0.4, 0, 1, 1) | Salida suave |

### Transiciones Comunes

```css
/* Transición de color */
.button {
  transition: background-color var(--duration-base) var(--ease-in-out);
}

/* Transición de transform */
.card {
  transition: transform var(--duration-base) var(--ease-in-out);
}

/* Transición múltiple */
.input {
  transition: 
    border-color var(--duration-base) var(--ease-in-out),
    box-shadow var(--duration-base) var(--ease-in-out);
}

/* Transición rápida */
.hover-effect {
  transition: all var(--duration-fast) var(--ease-in-out);
}
```

### Respeto a Preferencias de Usuario

```css
/* Respetar prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Reglas de Animaciones

- ✅ Usar siempre variables CSS
- ✅ Mantener duraciones consistentes
- ✅ Respetar `prefers-reduced-motion`
- ✅ Usar easing apropiado
- ✅ No animar propiedades costosas (width, height)
- ❌ No usar animaciones innecesarias
- ❌ No usar duraciones muy largas

---

## Responsive Design

Diseño adaptable a diferentes tamaños de pantalla.

### Breakpoints

| Nombre | Ancho | Uso |
|--------|-------|-----|
| `xs` | 320px | Móviles pequeños |
| `sm` | 640px | Móviles |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Desktops grandes |

### Media Queries

```css
/* Mobile first */
.container {
  padding: var(--spacing-4);
}

/* Tablets */
@media (min-width: 640px) {
  .container {
    padding: var(--spacing-6);
  }
}

/* Laptops */
@media (min-width: 1024px) {
  .container {
    padding: var(--spacing-8);
  }
}

/* Desktops */
@media (min-width: 1280px) {
  .container {
    padding: var(--spacing-12);
  }
}
```

### Reglas de Responsive

- ✅ Mobile first approach
- ✅ Usar media queries con min-width
- ✅ Aumentar spacing en pantallas grandes
- ✅ Ajustar tipografía por pantalla
- ✅ Probar en múltiples dispositivos
- ❌ No usar breakpoints arbitrarios
- ❌ No hardcodear valores de pantalla

---

## Accesibilidad

Estándares de accesibilidad WCAG 2.1 AA.

### Contraste de Color

- ✅ Texto normal: mínimo 4.5:1
- ✅ Texto grande: mínimo 3:1
- ✅ Elementos gráficos: mínimo 3:1

### Tamaño de Fuente

- ✅ Mínimo 12px para body text
- ✅ Mínimo 14px para labels
- ✅ Permitir zoom hasta 200%

### Interactividad

- ✅ Área mínima de click: 44x44px
- ✅ Focus visible en todos los elementos
- ✅ Keyboard navigation completa
- ✅ ARIA labels cuando sea necesario

### Animaciones

- ✅ Respetar `prefers-reduced-motion`
- ✅ No usar animaciones que causen mareos
- ✅ Permitir pausar animaciones

### Colores

- ✅ No usar solo color para comunicar
- ✅ Usar iconos + color
- ✅ Usar texto + color
- ✅ Mantener contraste suficiente

### Reglas de Accesibilidad

- ✅ Usar HTML semántico
- ✅ Usar ARIA cuando sea necesario
- ✅ Probar con screen readers
- ✅ Probar con teclado
- ✅ Probar con zoom
- ❌ No usar solo color para información
- ❌ No usar elementos no interactivos como botones

---

## 📋 Checklist de Estándares

- [ ] Spacing: Usar variables CSS
- [ ] Border Radius: Usar variables CSS
- [ ] Shadows: Usar variables CSS
- [ ] Colores: Usar variables CSS
- [ ] Tipografía: Usar variables CSS
- [ ] Animaciones: Usar variables CSS
- [ ] Responsive: Mobile first
- [ ] Accesibilidad: WCAG AA
- [ ] Dark mode: Automático
- [ ] Tests: Pasando

---

## 🎯 Conclusión

Seguir estos estándares garantiza:
- ✅ Consistencia visual
- ✅ Accesibilidad
- ✅ Responsividad
- ✅ Mantenibilidad
- ✅ Experiencia de usuario

---

**Documento creado:** 2 de Febrero, 2026  
**Versión:** 1.0  
**Estado:** Completo
