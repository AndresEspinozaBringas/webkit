# Fase 3: Componentes Avanzados - Especificación Completa

## 📋 Resumen Ejecutivo

Especificación completa para la Fase 3 del design system @oopart.cl/ui-componentes. Implementa 8 componentes avanzados enterprise-grade con funcionalidades complejas, accesibilidad WCAG 2.1 AA, performance optimizada y testing completo.

**Estado:** ✅ Especificación Aprobada  
**Documentos:** 3 (requirements.md, design.md, tasks.md)  
**Componentes:** 8 (DataTable, DatePicker, Autocomplete, Stepper, Drawer, Tooltip, Popover, Form, Charts)  
**Requisitos:** 25  
**Tareas:** ~130  
**Estimación:** 40-50 horas  
**Timeline:** Semanas 6-8

## 📁 Estructura de Documentos

### 1. requirements.md
**Requisitos funcionales y no-funcionales**

- 9 requisitos funcionales (1 por componente + Form)
- 16 requisitos no-funcionales (performance, usabilidad, i18n, accesibilidad, estilos, testing, dependencias, integración, versionado)
- Formato EARS (Event-driven, State-driven, Ubiquitous)
- Criterios de aceptación detallados
- User stories por requisito

**Requisitos clave:**
- Req 1-9: Componentes individuales
- Req 10-13: Performance, usabilidad, i18n, accesibilidad
- Req 14-15: Theming, arquitectura
- Req 16-19: Testing, dependencias, integración, versionado
- Req 20-25: Performance avanzada, usabilidad móvil, i18n, accesibilidad, estilos, versionado

### 2. design.md
**Diseño técnico y arquitectura**

- Overview y principios de diseño
- Arquitectura con 4 patrones clave:
  - Compound Components (Stepper, Form)
  - Virtualization (DataTable)
  - Positioning Inteligente (Tooltip, Popover, DatePicker)
  - Form State Management (Form)
- 9 componentes detallados con APIs
- Data Models
- 10 Correctness Properties (property-based testing)
- Error Handling
- Testing Strategy (unit + property tests)
- Performance Optimizations
- Integración con Fases 1-2

**Componentes diseñados:**
1. DataTable: Tabla con sorting, filtering, paginación, virtualization
2. DatePicker: Calendario con validaciones, i18n, range mode
3. Autocomplete: Input con búsqueda local/async, multi-select
4. Stepper: Flujo de pasos con validación
5. Drawer: Panel lateral deslizable
6. Tooltip: Información contextual simple
7. Popover: Información contextual rica
8. Form: Sistema de formularios con validación
9. Chart: Visualizaciones de datos (LineChart, BarChart, PieChart, AreaChart)

### 3. tasks.md
**Plan de implementación con tareas granulares**

- 10 secciones principales
- ~130 tareas con checkpoints
- Cada tarea referencia requisitos específicos
- Tareas opcionales marcadas con `*`
- Estimación por componente

**Estructura de tareas:**
- Sección 1: Setup de dependencias (2 tareas)
- Sección 2: DataTable (16 tareas)
- Sección 3: DatePicker (16 tareas)
- Sección 4: Autocomplete (16 tareas)
- Sección 5: Stepper (13 tareas)
- Sección 6: Drawer (14 tareas)
- Sección 7: Tooltip/Popover (14 tareas)
- Sección 8: Form (17 tareas)
- Sección 9: Charts (15 tareas)
- Sección 10: Integración/Finalización (9 tareas)

## 🎯 Componentes Implementados

### 1. DataTable
**Tabla de datos con funcionalidades enterprise**

- Sorting: Click en header alterna asc/desc/none
- Filtering: Debounce 300ms por columna
- Paginación: first/prev/next/last + items per page
- Selección: Checkbox por fila + select all
- Virtualization: >1000 filas con overscan: 5
- Responsive: Colapsa a cards en mobile
- Sticky header: Header fijo al scroll
- Custom cell renderers
- Loading/empty states
- Accesibilidad: role="table", aria-sort, keyboard nav

### 2. DatePicker
**Selector de fechas con calendario visual**

- Modos: single, range, multiple
- Formatos: YYYY-MM-DD, DD/MM/YYYY, MM/DD/YYYY
- Navegación: Month/Year dropdowns, arrows
- Validación: minDate, maxDate, disabledDates, disabledDaysOfWeek
- i18n: Locales es, en, pt (date-fns)
- Presets: Today, Yesterday, Last 7 days, etc.
- Keyboard: Arrow keys, Enter, Esc
- Portal rendering
- Accesibilidad: role="dialog", aria-label

### 3. Autocomplete
**Input con sugerencias dinámicas**

- Filtrado local de opciones
- Búsqueda async con debounce 300ms
- Highlighting de texto coincidente
- Keyboard navigation: Arrow Up/Down, Enter, Esc
- Multi-select con tags
- freeSolo: Crear nuevas opciones
- Loading state
- Empty state
- Portal rendering
- Accesibilidad: role="combobox", aria-autocomplete

### 4. Stepper
**Flujo de pasos guiados**

- Orientación: horizontal, vertical
- Variantes: linear (secuencial), non-linear
- Estados: active, completed, error, disabled
- Validación: onValidate callback
- Navegación: Next/Back/Skip
- Progress indicator
- Custom icons
- Mobile responsive
- Accesibilidad: role="navigation", aria-current

### 5. Drawer
**Panel lateral deslizable**

- Posiciones: left, right, top, bottom
- Modos: temporary (overlay), persistent (push), permanent
- Variantes: full, mini (colapsado)
- Animaciones: Slide in/out
- Overlay con backdrop
- Scroll lock
- Focus trap
- Responsive: Auto-collapse en mobile
- Accesibilidad: role="navigation"

### 6. Tooltip
**Información contextual simple**

- Trigger: hover, focus
- Posiciones: top, bottom, left, right (auto-adjust)
- Arrow apuntando al trigger
- Delay configurable (default 200ms)
- Max-width: 300px
- Portal rendering
- Accesibilidad: role="tooltip", aria-describedby

### 7. Popover
**Información contextual rica**

- Trigger: click, hover, manual
- Posiciones: top, bottom, left, right (auto-placement)
- Contenido rico: React nodes, imágenes, botones
- Click outside para cerrar
- Arrow opcional
- Portal rendering
- Accesibilidad: role="dialog", aria-label

### 8. Form
**Sistema de formularios con validación**

- Validación sync: required, email, min/max, pattern
- Validación async con debounce
- Timing: onChange, onBlur, onSubmit
- Estado global: values, errors, touched, isValid, isSubmitting, isDirty
- Integración con Input, Select, Checkbox, etc.
- Reset form
- Field arrays (dinámicos)
- Validación con Zod
- Accesibilidad: aria-invalid, aria-describedby

### 9. Chart
**Visualizaciones de datos**

- Tipos: LineChart, BarChart, PieChart, AreaChart
- Wrapper de recharts
- Props simplificados
- Theming integrado
- Responsive: ResponsiveContainer
- Tooltips styled
- Leyenda customizable
- Animaciones smooth
- Accesibilidad: title, description, ARIA labels

## 🏗️ Arquitectura

### Patrones Clave

1. **Compound Components**
   - Stepper + Step
   - Form + FormField + FormLabel + FormControl + FormError
   - Permite composición flexible

2. **Virtualization**
   - @tanstack/react-virtual
   - DataTable con >1000 filas
   - Overscan: 5 para mejor UX

3. **Positioning Inteligente**
   - @floating-ui/dom
   - Auto-adjust si no cabe
   - Tooltip, Popover, DatePicker

4. **Form State Management**
   - Controlled form state
   - Validación sync y async
   - Zod para schemas

### Estructura de Componentes

```
src/components/ComponentName/
├── ComponentName.tsx                    # Componente principal
├── ComponentName.module.css             # Estilos CSS Modules
├── ComponentName.test.tsx               # Tests unitarios (>85%)
├── ComponentName.property.test.tsx      # Property tests (fast-check)
├── ComponentName.stories.tsx            # Storybook stories (5+)
└── index.ts                             # Exports públicos
```

### CSS Variables

Todos los componentes usan variables CSS:
- Colores: --color-primary-500, --color-border, etc.
- Spacing: --spacing-1 a --spacing-20
- Border radius: --radius-sm, --radius-md, --radius-lg
- Shadows: --shadow-sm, --shadow-md, --shadow-lg
- Tipografía: --font-family-sans, --font-size-base
- Transiciones: --transition-base, --duration-fast

### Theming

Soporte para 3 temas:
- **Default**: Corporativo (Azul #2563eb)
- **Fintech**: Moderno (Verde #10b981)
- **Healthcare**: Accesible (Morado #8b5cf6)

Dark mode automático con prefers-color-scheme

## ✅ Correctness Properties

10 propiedades para property-based testing:

1. **DataTable Sorting Idempotence**: Clicking same column twice returns to original state
2. **DataTable Pagination Invariant**: Total items across pages = original data length
3. **DatePicker Range Validity**: End date >= start date
4. **Autocomplete Filtering Monotonicity**: Filtered results <= total options
5. **Form Validation Consistency**: Same values = same errors
6. **Stepper Linear Navigation**: Can only advance if current step passes validation
7. **Drawer Focus Trap**: Focus remains within drawer in temporary mode
8. **Tooltip Positioning Bounds**: Tooltip remains fully visible in viewport
9. **Chart Data Consistency**: Rendered data points = provided data points
10. **Form Dirty State Accuracy**: isDirty = true iff at least one field differs from initial

## 📊 Métricas de Calidad

### Testing
- Unit tests: >85% coverage por componente
- Property tests: Mínimo 100 iteraciones
- Accesibilidad: WCAG 2.1 AA
- Total tests: ~500+ (estimado)

### Documentación
- Storybook: 5+ stories por componente
- JSDoc: Todos los componentes documentados
- README: Ejemplos de uso
- Changelog: Detallado

### Performance
- DataTable: Virtualization para >1000 filas
- Autocomplete: Debounce 300ms
- Form: Validación async con debounce
- Charts: Code splitting y lazy loading

### Accesibilidad
- WCAG 2.1 AA en todos los componentes
- Keyboard navigation completa
- ARIA attributes apropiados
- Screen reader friendly

## 🚀 Dependencias Nuevas

```json
{
  "@tanstack/react-virtual": "^3.0.0",
  "date-fns": "^2.30.0",
  "@floating-ui/dom": "^1.5.0",
  "zod": "^3.22.0",
  "recharts": "^2.10.0"
}
```

## 📅 Timeline

- **Semana 6**: Setup + DataTable + DatePicker
- **Semana 7**: Autocomplete + Stepper + Drawer
- **Semana 8**: Tooltip/Popover + Form + Charts + Integración

**Estimación:** 40-50 horas

## 🎓 Cómo Usar Esta Especificación

1. **Revisar requirements.md**: Entender qué se debe construir
2. **Revisar design.md**: Entender cómo se debe construir
3. **Revisar tasks.md**: Ejecutar tareas en orden
4. **Ejecutar tareas**: Abrir tasks.md y hacer click en "Start task"
5. **Validar**: Ejecutar tests, auditoría de accesibilidad, Storybook

## ✨ Características Destacadas

- ✅ 8 componentes avanzados enterprise-grade
- ✅ Accesibilidad WCAG 2.1 AA completa
- ✅ Performance optimizada (virtualization, debounce, memoization)
- ✅ Internacionalización (i18n) con date-fns
- ✅ Theming dinámico (3 temas + dark mode)
- ✅ Testing completo (unit + property tests)
- ✅ Documentación exhaustiva (Storybook + JSDoc)
- ✅ Integración perfecta con Fases 1-2
- ✅ CSS Modules con variables CSS
- ✅ TypeScript types completos

## 📞 Contacto

Para preguntas sobre la especificación, abrir un Discussion en GitHub.

---

**Especificación creada:** 2 de Febrero, 2026  
**Versión:** 1.0  
**Estado:** ✅ Aprobada  
**Autor:** Kiro AI Assistant
