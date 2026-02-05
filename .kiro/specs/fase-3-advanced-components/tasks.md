# Plan de Implementación - Fase 3: Componentes Avanzados

## Overview

Plan de implementación para los 8 componentes avanzados de Fase 3. Cada componente se implementa de forma incremental con tests y documentación integrados. El lenguaje de implementación es **TypeScript** con **React 18+**.

**Estimación total:** 40-50 horas  
**Timeline:** Semanas 6-8  
**Dependencias nuevas:** @tanstack/react-virtual, date-fns, @floating-ui/dom, zod, recharts

## Pre-requisitos

- [ ] Fase 1 MVP completada (5 componentes)
- [ ] Fase 2 Intermedia completada (8 componentes)
- [ ] v0.5.0 publicado en GitHub Packages
- [ ] Tests de Fase 1 y 2 pasando (>85% coverage)
- [ ] 0 errores de accesibilidad en audit

## Tareas de Implementación

### 1. Setup de Dependencias y Estructura

- [ ] 1.1 Instalar dependencias nuevas
  - Instalar @tanstack/react-virtual, date-fns, @floating-ui/dom, zod, recharts
  - Actualizar package.json y pnpm-lock.yaml
  - _Requirements: 17.1, 17.2, 17.3, 17.4, 17.5_

- [ ]* 1.2 Crear estructura de carpetas
  - Crear carpetas para 8 componentes en src/components/
  - Crear archivos base (ComponentName.tsx, .module.css, .test.tsx, .property.test.tsx, .stories.tsx, index.ts)
  - _Requirements: 15.1_

### 2. DataTable Component

- [ ] 2.1 Implementar DataTable base
  - Componentes: DataTable, DataTableHeader, DataTableBody, DataTableRow, DataTableCell
  - Props interface con TypeScript
  - Renderizado básico de tabla con data y columns
  - _Requirements: 1.1, 1.2, 1.3_

- [ ] 2.2 Implementar sorting
  - Click en header alterna asc/desc/none
  - Estado interno de sortColumn y sortDirection
  - Lógica de ordenamiento de data
  - _Requirements: 1.2_

- [ ]* 2.3 Write property test for DataTable sorting
  - **Property 1: DataTable Sorting Idempotence**
  - **Validates: Requirements 1.2**

- [ ] 2.4 Implementar filtering
  - Input por columna con debounce 300ms
  - Lógica de filtrado de data
  - Estado interno de filters
  - _Requirements: 1.3_

- [ ] 2.5 Implementar pagination
  - Controls first/prev/next/last
  - Items per page selector
  - Cálculos de totalPages, startIndex, endIndex
  - _Requirements: 1.7_

- [ ]* 2.6 Write property test for DataTable pagination
  - **Property 2: DataTable Pagination Invariant**
  - **Validates: Requirements 1.7**

- [ ] 2.7 Implementar selection
  - Checkbox por fila
  - Select all checkbox
  - Estado de selectedRows
  - _Requirements: 1.4, 1.5_

- [ ] 2.8 Implementar virtualization
  - Usar @tanstack/react-virtual
  - Renderizar solo filas visibles (overscan: 5)
  - Sticky header
  - _Requirements: 1.6, 1.11_

- [ ] 2.9 Implementar responsive
  - Media query @media (max-width: 768px)
  - Colapsar a vista de cards en mobile
  - _Requirements: 1.8, 21.1_

- [ ] 2.10 Implementar loading y empty states
  - Skeleton rows en loading
  - Mensaje en empty state
  - _Requirements: 1.9, 1.10_

- [ ] 2.11 Implementar custom cell renderers
  - Props cell renderer
  - Renderizar contenido custom en celdas
  - _Requirements: 1.12_

- [ ] 2.12 Implementar accesibilidad
  - role="table", role="row", role="columnheader"
  - aria-sort en headers
  - Keyboard navigation: Tab, Arrow keys, Enter
  - _Requirements: 23.1, 23.2_

- [ ] 2.13 Implementar estilos
  - CSS Modules con variables CSS
  - Soporte para temas (Default, Fintech, Healthcare)
  - Dark mode
  - _Requirements: 14.1, 14.2, 14.3, 24.1-24.10_

- [ ]* 2.14 Write unit tests for DataTable
  - Tests de render, sorting, filtering, pagination, selection
  - Tests de virtualization
  - Tests de accesibilidad
  - Cobertura >85%
  - _Requirements: 16.1, 16.2_

- [ ]* 2.15 Write Storybook stories for DataTable
  - Default, Sortable, Filterable, Selectable, WithPagination, LargeDataset
  - Temas: Default, Fintech, Healthcare
  - Responsive: mobile, tablet, desktop
  - _Requirements: 16.4, 16.5, 16.6_

- [ ] 2.16 Checkpoint - DataTable complete
  - Todos los tests pasando
  - Storybook stories documentadas
  - Accesibilidad verificada

### 3. DatePicker Component

- [ ] 3.1 Implementar DatePicker base
  - Componentes: DatePicker, Calendar, CalendarHeader, CalendarDay
  - Props interface con TypeScript
  - Input con formato de fecha
  - _Requirements: 2.1, 2.2_

- [ ] 3.2 Implementar calendario
  - Calendar grid de días
  - Navegación de meses con arrows
  - Selección de día con click
  - _Requirements: 2.2, 2.3_

- [ ] 3.3 Implementar parsing y validación
  - Parsing de fecha manual del input
  - Validación de formato
  - Validación de rango (minDate, maxDate)
  - _Requirements: 2.4, 2.7, 2.8_

- [ ]* 3.4 Write property test for DatePicker range
  - **Property 3: DatePicker Range Validity**
  - **Validates: Requirements 2.5**

- [ ] 3.5 Implementar range mode
  - State: [startDate, endDate]
  - UI: Highlight rango visual
  - Lógica: Click 1 = start, Click 2 = end
  - _Requirements: 2.5_

- [ ] 3.6 Implementar multiple dates mode
  - State: Date[]
  - UI: Múltiples días destacados
  - _Requirements: 2.6_

- [ ] 3.7 Implementar disabled dates
  - disabledDates prop
  - disabledDaysOfWeek prop
  - Visualización de días deshabilitados
  - _Requirements: 2.8, 2.9_

- [ ] 3.8 Implementar i18n
  - Soporte de locales: es, en, pt (date-fns/locale)
  - Nombres de meses y días según locale
  - Formato de fecha según locale
  - _Requirements: 2.10, 22.1-22.4_

- [ ] 3.9 Implementar keyboard navigation
  - Arrow keys para navegar días
  - Enter para seleccionar
  - Esc para cerrar
  - _Requirements: 2.12, 2.13_

- [ ] 3.10 Implementar presets
  - Today, Yesterday, Last 7 days, etc.
  - Selección rápida de rangos
  - _Requirements: 2.14_

- [ ] 3.11 Implementar Portal rendering
  - Renderizar calendario en Portal
  - Posicionamiento inteligente con @floating-ui/dom
  - _Requirements: 2.1_

- [ ] 3.12 Implementar accesibilidad
  - role="dialog", aria-label
  - Keyboard navigation completa
  - Screen reader friendly
  - _Requirements: 23.3_

- [ ] 3.13 Implementar estilos
  - CSS Modules con variables CSS
  - Soporte para temas
  - Dark mode
  - _Requirements: 14.1-14.3, 24.1-24.10_

- [ ]* 3.14 Write unit tests for DatePicker
  - Tests de date selection, range mode, validation, keyboard nav
  - Tests de i18n
  - Cobertura >85%
  - _Requirements: 16.1, 16.2_

- [ ]* 3.15 Write Storybook stories for DatePicker
  - Default, Range, Multiple, WithConstraints, Locales
  - Temas: Default, Fintech, Healthcare
  - _Requirements: 16.4, 16.5_

- [ ] 3.16 Checkpoint - DatePicker complete
  - Todos los tests pasando
  - Storybook stories documentadas

### 4. Autocomplete Component

- [ ] 4.1 Implementar Autocomplete base
  - Input con dropdown de opciones
  - Props interface con TypeScript
  - Renderizado básico
  - _Requirements: 3.1, 3.2_

- [ ] 4.2 Implementar filtrado local
  - Filtrado de opciones mientras escribe
  - Highlighting de texto coincidente
  - _Requirements: 3.1_

- [ ]* 4.3 Write property test for Autocomplete filtering
  - **Property 4: Autocomplete Filtering Monotonicity**
  - **Validates: Requirements 3.1**

- [ ] 4.4 Implementar keyboard navigation
  - Arrow Up/Down para navegar
  - Enter para seleccionar
  - Esc para cerrar
  - _Requirements: 3.3, 3.4, 3.5, 3.6_

- [ ] 4.5 Implementar async search
  - onSearch callback async
  - Debounce 300ms
  - Loading state
  - _Requirements: 3.7, 3.8_

- [ ] 4.6 Implementar multi-select
  - multiple prop
  - Tags visuales de seleccionados
  - Remove tag con X
  - _Requirements: 3.9_

- [ ] 4.7 Implementar freeSolo
  - Crear nuevas opciones
  - Agregar opción custom
  - _Requirements: 3.10_

- [ ] 4.8 Implementar clear button
  - Botón X para limpiar
  - Limpiar selección
  - _Requirements: 3.11_

- [ ] 4.9 Implementar empty state
  - Mensaje "No results"
  - _Requirements: 3.12_

- [ ] 4.10 Implementar custom rendering
  - renderOption prop
  - Custom rendering de opciones
  - _Requirements: 3.13_

- [ ] 4.11 Implementar Portal rendering
  - Dropdown en Portal
  - Click outside para cerrar
  - _Requirements: 3.14_

- [ ] 4.12 Implementar accesibilidad
  - role="combobox", aria-autocomplete
  - Keyboard navigation completa
  - _Requirements: 23.4_

- [ ] 4.13 Implementar estilos
  - CSS Modules con variables CSS
  - Soporte para temas
  - _Requirements: 14.1-14.3, 24.1-24.10_

- [ ]* 4.14 Write unit tests for Autocomplete
  - Tests de filtering, selection, keyboard, async search, multi-select
  - Cobertura >85%
  - _Requirements: 16.1, 16.2_

- [ ]* 4.15 Write Storybook stories for Autocomplete
  - Default, Async, MultiSelect, CustomRender
  - Temas: Default, Fintech, Healthcare
  - _Requirements: 16.4, 16.5_

- [ ] 4.16 Checkpoint - Autocomplete complete
  - Todos los tests pasando
  - Storybook stories documentadas

### 5. Stepper Component

- [ ] 5.1 Implementar Stepper base
  - Componentes: Stepper, Step, StepLabel, StepContent
  - Context provider para state
  - Props interface con TypeScript
  - _Requirements: 4.1_

- [ ] 5.2 Implementar navegación
  - Botones Next/Back
  - onStepChange callback
  - Actualizar activeStep
  - _Requirements: 4.2, 4.3_

- [ ] 5.3 Implementar linear mode
  - linear prop
  - Navegación secuencial solo
  - _Requirements: 4.4_

- [ ] 5.4 Implementar validación
  - onValidate callback
  - Ejecutar validación antes de avanzar
  - Bloquear navegación si falla
  - _Requirements: 4.6, 4.7_

- [ ]* 5.5 Write property test for Stepper linear
  - **Property 6: Stepper Linear Navigation**
  - **Validates: Requirements 4.4**

- [ ] 5.6 Implementar estados de step
  - active, completed, error, disabled
  - Indicadores visuales
  - _Requirements: 4.8, 4.12, 4.13_

- [ ] 5.7 Implementar orientación
  - horizontal, vertical
  - Responsive: collapsa a vertical en mobile
  - _Requirements: 4.9, 4.10, 4.11_

- [ ] 5.8 Implementar custom icons
  - icon prop por step
  - Renderizar custom icons
  - _Requirements: 4.14_

- [ ] 5.9 Implementar accesibilidad
  - role="navigation", aria-current
  - Keyboard navigation
  - _Requirements: 23.5_

- [ ] 5.10 Implementar estilos
  - CSS Modules con variables CSS
  - Soporte para temas
  - _Requirements: 14.1-14.3, 24.1-24.10_

- [ ]* 5.11 Write unit tests for Stepper
  - Tests de navigation, validation, linear mode
  - Cobertura >80%
  - _Requirements: 16.1, 16.2_

- [ ]* 5.12 Write Storybook stories for Stepper
  - Horizontal, Vertical, WithValidation, Linear
  - Temas: Default, Fintech, Healthcare
  - _Requirements: 16.4, 16.5_

- [ ] 5.13 Checkpoint - Stepper complete
  - Todos los tests pasando
  - Storybook stories documentadas

### 6. Drawer Component

- [ ] 6.1 Implementar Drawer base
  - Props interface con TypeScript
  - open/onOpenChange props
  - Renderizado básico
  - _Requirements: 5.1, 5.2_

- [ ] 6.2 Implementar posiciones
  - position prop: left, right, top, bottom
  - Animaciones slide in/out
  - _Requirements: 5.7, 5.8_

- [ ] 6.3 Implementar modos
  - temporary (overlay), persistent (push), permanent
  - Comportamiento diferente por modo
  - _Requirements: 5.4, 5.5, 5.6_

- [ ] 6.4 Implementar variantes
  - full, mini (colapsado)
  - Ancho configurable
  - _Requirements: 5.9_

- [ ] 6.5 Implementar overlay y backdrop
  - Backdrop con click outside para cerrar
  - Scroll lock cuando abierto
  - _Requirements: 5.4, 5.10_

- [ ] 6.6 Implementar focus trap
  - Focus trap en temporary mode
  - Keyboard navigation dentro del drawer
  - _Requirements: 5.11_

- [ ]* 6.7 Write property test for Drawer focus trap
  - **Property 7: Drawer Focus Trap**
  - **Validates: Requirements 5.11**

- [ ] 6.8 Implementar keyboard
  - Esc para cerrar
  - Tab navigation dentro del drawer
  - _Requirements: 5.3_

- [ ] 6.9 Implementar responsive
  - Auto-collapse a overlay en mobile
  - _Requirements: 5.12, 21.3_

- [ ] 6.10 Implementar accesibilidad
  - role="navigation" o role="complementary"
  - Keyboard navigation
  - _Requirements: 23.6_

- [ ] 6.11 Implementar estilos
  - CSS Modules con variables CSS
  - Soporte para temas
  - _Requirements: 14.1-14.3, 24.1-24.10_

- [ ]* 6.12 Write unit tests for Drawer
  - Tests de open/close, modes, focus trap
  - Cobertura >85%
  - _Requirements: 16.1, 16.2_

- [ ]* 6.13 Write Storybook stories for Drawer
  - Temporary, Persistent, Permanent, Mini
  - Posiciones: left, right, top, bottom
  - Temas: Default, Fintech, Healthcare
  - _Requirements: 16.4, 16.5_

- [ ] 6.14 Checkpoint - Drawer complete
  - Todos los tests pasando
  - Storybook stories documentadas

### 7. Tooltip y Popover Components

- [x] 7.1 Implementar Tooltip base
  - Props interface con TypeScript
  - Trigger: hover, focus
  - Renderizado básico
  - _Requirements: 6.1, 6.2_

- [ ] 7.2 Implementar Tooltip positioning
  - Posiciones: top, bottom, left, right
  - Auto-adjust si no cabe
  - Arrow apuntando al trigger
  - _Requirements: 6.4, 6.5, 6.6_

- [ ] 7.3 Implementar Tooltip delay
  - delay prop (default 200ms)
  - Mostrar después de delay
  - _Requirements: 6.3_

- [ ] 7.4 Implementar Tooltip accesibilidad
  - role="tooltip", aria-describedby
  - _Requirements: 23.7_

- [ ]* 7.5 Write property test for Tooltip positioning
  - **Property 8: Tooltip Positioning Bounds**
  - **Validates: Requirements 6.4**

- [x] 7.6 Implementar Popover base
  - Props interface con TypeScript
  - trigger: click, hover, manual
  - Renderizado básico
  - _Requirements: 7.1, 7.2_

- [x] 7.7 Implementar Popover positioning
  - Posiciones: top, bottom, left, right
  - Auto-placement
  - Arrow opcional
  - _Requirements: 7.6, 7.7, 7.8_

- [x] 7.8 Implementar Popover triggers
  - click, hover, manual
  - open/onOpenChange para manual
  - _Requirements: 7.4, 7.5_

- [x] 7.9 Implementar Popover close
  - Click outside para cerrar
  - Esc para cerrar
  - _Requirements: 7.2, 7.3_

- [x] 7.10 Implementar Popover accesibilidad
  - role="dialog", aria-label
  - Focus management
  - _Requirements: 23.8_

- [x] 7.11 Implementar estilos
  - CSS Modules con variables CSS
  - Soporte para temas
  - _Requirements: 14.1-14.3, 24.1-24.10_

- [x]* 7.12 Write unit tests for Tooltip y Popover
  - Tests de positioning, triggers, close
  - Cobertura >80%
  - _Requirements: 16.1, 16.2_

- [x]* 7.13 Write Storybook stories for Tooltip y Popover
  - Tooltip: Default, Positions, WithArrow
  - Popover: Default, Triggers, Rich Content
  - Temas: Default, Fintech, Healthcare
  - _Requirements: 16.4, 16.5_

- [x] 7.14 Checkpoint - Tooltip y Popover complete
  - Todos los tests pasando
  - Storybook stories documentadas

### 8. Form Component

- [x] 8.1 Implementar Form base
  - Componentes: Form, FormField, FormLabel, FormControl, FormError, FormDescription
  - Context provider para state
  - Props interface con TypeScript
  - _Requirements: 8.1_

- [x] 8.2 Implementar form state
  - values, errors, touched, isValid, isSubmitting, isDirty
  - useState para state management
  - _Requirements: 8.2, 8.10_

- [x] 8.3 Implementar validación sync
  - required, email, min/max length, pattern
  - Validación con Zod
  - _Requirements: 8.3_

- [ ]* 8.4 Write property test for Form validation
  - **Property 5: Form Validation Consistency**
  - **Validates: Requirements 8.3**

- [x] 8.5 Implementar validación async
  - onValidate callback async
  - Debounce para async validation
  - _Requirements: 8.8_

- [x] 8.6 Implementar timing de validación
  - onChange, onBlur, onSubmit
  - Validar según timing
  - _Requirements: 8.5, 8.6_

- [x] 8.7 Implementar touched state
  - Marcar campo como touched en blur
  - Mostrar errores solo si touched
  - _Requirements: 8.5_

- [x] 8.8 Implementar reset
  - reset() function
  - Limpiar valores y errores
  - _Requirements: 8.9_

- [ ] 8.9 Implementar field arrays
  - Campos dinámicos (agregar/remover)
  - Manejo de arrays de campos
  - _Requirements: 8.11_

- [x] 8.10 Implementar submit
  - onSubmit callback
  - preventDefault automático
  - isSubmitting state
  - _Requirements: 8.6_

- [ ]* 8.11 Write property test for Form dirty state
  - **Property 10: Form Dirty State Accuracy**
  - **Validates: Requirements 8.10**

- [x] 8.12 Implementar integración con Input/Select/Checkbox
  - Funcionar con componentes de Fase 1-2
  - _Requirements: 18.1, 18.2, 18.3_

- [x] 8.13 Implementar accesibilidad
  - aria-invalid en campos con error
  - aria-describedby para mensajes
  - _Requirements: 23.9_

- [x] 8.14 Implementar estilos
  - CSS Modules con variables CSS
  - Soporte para temas
  - _Requirements: 14.1-14.3, 24.1-24.10_

- [x]* 8.15 Write unit tests for Form
  - Tests de validation, state, submit, field arrays
  - Cobertura >85%
  - _Requirements: 16.1, 16.2_

- [x]* 8.16 Write Storybook stories for Form
  - Default, WithValidation, MultiStep, FieldArrays
  - Temas: Default, Fintech, Healthcare
  - _Requirements: 16.4, 16.5_

- [x] 8.17 Checkpoint - Form complete
  - Todos los tests pasando
  - Storybook stories documentadas

### 9. Chart Components

- [ ] 9.1 Implementar LineChart
  - Wrapper de recharts
  - Props simplificados
  - Renderizado básico
  - _Requirements: 9.1_

- [ ] 9.2 Implementar BarChart
  - Wrapper de recharts
  - Props simplificados
  - _Requirements: 9.2_

- [ ] 9.3 Implementar PieChart
  - Wrapper de recharts
  - Props simplificados
  - _Requirements: 9.3_

- [ ] 9.4 Implementar AreaChart
  - Wrapper de recharts
  - Props simplificados
  - _Requirements: 9.4_

- [ ]* 9.5 Write property test for Chart data
  - **Property 9: Chart Data Consistency**
  - **Validates: Requirements 9.1**

- [ ] 9.6 Implementar theming
  - Colores del tema activo
  - Tooltips styled según tema
  - _Requirements: 9.7, 9.8_

- [ ] 9.7 Implementar responsive
  - ResponsiveContainer
  - Redimensionarse con viewport
  - _Requirements: 9.5_

- [ ] 9.8 Implementar leyenda
  - showLegend prop
  - Customizable
  - _Requirements: 9.9_

- [ ] 9.9 Implementar grid
  - showGrid prop
  - _Requirements: 9.9_

- [ ] 9.10 Implementar animaciones
  - Smooth animations
  - Respetar prefers-reduced-motion
  - _Requirements: 9.10_

- [ ] 9.11 Implementar accesibilidad
  - title, description
  - ARIA labels
  - _Requirements: 23.10_

- [ ] 9.12 Implementar estilos
  - CSS Modules con variables CSS
  - Soporte para temas
  - _Requirements: 14.1-14.3, 24.1-24.10_

- [ ]* 9.13 Write unit tests for Charts
  - Tests de render, data, theming
  - Cobertura >75%
  - _Requirements: 16.1, 16.2_

- [ ]* 9.14 Write Storybook stories for Charts
  - LineChart, BarChart, PieChart, AreaChart
  - Temas: Default, Fintech, Healthcare
  - _Requirements: 16.4, 16.5_

- [ ] 9.15 Checkpoint - Charts complete
  - Todos los tests pasando
  - Storybook stories documentadas

### 10. Integración y Finalización

- [ ] 10.1 Exportar todos los componentes
  - Agregar exports en src/index.ts
  - Agregar types en src/types/
  - _Requirements: 15.9_

- [ ] 10.2 Auditoría de accesibilidad
  - Ejecutar axe-core
  - Manual testing con screen reader
  - Verificar WCAG 2.1 AA
  - _Requirements: 16.8, 16.9, 16.10_

- [ ] 10.3 Auditoría de performance
  - Verificar virtualization en DataTable
  - Verificar debounce en Autocomplete/Form
  - Verificar memoization
  - _Requirements: 20.1-20.8_

- [ ] 10.4 Auditoría de tests
  - Verificar >85% coverage en todos los componentes
  - Verificar todos los tests pasando
  - Verificar property tests (100+ iteraciones)
  - _Requirements: 16.1, 16.2, 16.3_

- [ ] 10.5 Auditoría de Storybook
  - Verificar 5+ stories por componente
  - Verificar stories de temas
  - Verificar stories responsive
  - _Requirements: 16.4, 16.5, 16.6_

- [ ] 10.6 Documentación
  - README con ejemplos de uso
  - JSDoc en componentes
  - Comentarios en código complejo
  - _Requirements: 16.7_

- [ ] 10.7 Versionado
  - Actualizar version a 1.0.0
  - Crear changelog
  - Crear migration guide desde Fase 2
  - _Requirements: 19.1, 19.2, 19.3_

- [ ] 10.8 Publicación
  - Publicar en GitHub Packages
  - Incluir TypeScript types
  - Incluir documentación
  - _Requirements: 19.1, 19.4, 19.5, 19.6_

- [ ] 10.9 Final checkpoint
  - Auditoría de diseño 10/10
  - 100% de tests pasando
  - Documentación completa
  - _Requirements: 19.7, 19.8_

## Notas

- Tareas marcadas con `*` son opcionales para MVP rápido
- Cada componente tiene checkpoint de validación
- Property tests usan fast-check con mínimo 100 iteraciones
- Todos los componentes usan CSS Modules con variables CSS
- Todos los componentes soportan temas: Default, Fintech, Healthcare
- Todos los componentes tienen accesibilidad WCAG 2.1 AA
