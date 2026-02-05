<!--
Ruta: docs/SPECS-FASE-3-AVANZADA.md
Especificaciones técnicas - Fase 3: Avanzada
-->

# Especificaciones Técnicas - Fase 3: Avanzada

**Proyecto:** @oopart.cl/ui-componentes  
**Versión:** 1.0.0  
**Timeline:** Semanas 6-8 (post-Fase 2)  
**Objetivo:** Componentes enterprise-grade con funcionalidades complejas

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Design](#design)
3. [Tasks](#tasks)

---

## Requirements

### 1.1 Overview

Implementar 8 componentes avanzados que completan el design system con funcionalidades enterprise como tablas de datos, calendarios, formularios complejos, y visualizaciones.

**Pre-requisitos:** 
- Fase 1 MVP completada (Button, Input, Card, Typography, Select)
- Fase 2 Intermedia completada (Modal, Checkbox/Radio/Switch, Badge, Alert, Toast, Grid/Flex, Tabs, Accordion)

### 1.2 Functional Requirements

#### FR-014: DataTable Component

**Descripción:** Tabla de datos con sorting, filtering, paginación y selección de filas.

**Casos de uso:**
- UC-058: Usuario ve tabla con datos paginados
- UC-059: Usuario ordena columna con click en header (asc/desc)
- UC-060: Usuario filtra datos por columna
- UC-061: Usuario selecciona una o múltiples filas
- UC-062: Usuario exporta datos filtrados (CSV/JSON)
- UC-063: Usuario ve tabla responsive (colapsa a cards en mobile)
- UC-064: Usuario personaliza columnas visibles

**Criterios de aceptación:**
- ✅ Componentes: DataTable, DataTableColumn, DataTableHeader, DataTableBody, DataTableRow, DataTableCell
- ✅ Sorting: Click en header alterna asc/desc/none
- ✅ Filtering: Input por columna, debounce 300ms
- ✅ Pagination: Controles first/prev/next/last, items per page
- ✅ Selection: Checkbox en filas, select all
- ✅ Responsive: Mobile view como cards apiladas
- ✅ Loading state: Skeleton rows
- ✅ Empty state: Mensaje cuando sin datos
- ✅ Sticky header: Header fijo al scroll
- ✅ Custom cell renderers
- ✅ Accesibilidad: role="table", aria-sort, keyboard navigation
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-015: DatePicker Component

**Descripción:** Selector de fechas con calendario visual y validaciones.

**Casos de uso:**
- UC-065: Usuario abre calendario con click en input
- UC-066: Usuario selecciona fecha del calendario
- UC-067: Usuario navega meses/años con arrows
- UC-068: Usuario ingresa fecha manualmente (formato validado)
- UC-069: Usuario selecciona rango de fechas
- UC-070: Usuario ve fechas deshabilitadas (past dates, specific dates)
- UC-071: Usuario ve fecha destacada (today, selected)

**Criterios de aceptación:**
- ✅ Modos: single date, date range, multiple dates
- ✅ Formatos: YYYY-MM-DD, DD/MM/YYYY, MM/DD/YYYY (configurable)
- ✅ Navegación: Month/Year dropdowns, arrow buttons
- ✅ Validación: min/max date, disabled dates, disabled days of week
- ✅ Input manual con parsing y validación
- ✅ Portal rendering del calendario
- ✅ i18n: Locale para nombres de meses/días
- ✅ Keyboard navigation: Arrow keys, Enter, Esc
- ✅ Presets: Today, Yesterday, Last 7 days, etc.
- ✅ Accesibilidad: role="dialog", aria-label, keyboard completo
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-016: Autocomplete Component

**Descripción:** Input con sugerencias dinámicas y búsqueda.

**Casos de uso:**
- UC-072: Usuario escribe y ve sugerencias filtradas
- UC-073: Usuario selecciona sugerencia con click
- UC-074: Usuario selecciona sugerencia con teclado (Arrow + Enter)
- UC-075: Usuario ve loading mientras se cargan opciones async
- UC-076: Usuario crea nueva opción si no existe (freeSolo)
- UC-077: Usuario selecciona múltiples opciones (multi-select)

**Criterios de aceptación:**
- ✅ Modos: single select, multi-select, freeSolo
- ✅ Búsqueda: Local filtering, async remote search
- ✅ Debounce: 300ms para async search
- ✅ Highlighting: Match text destacado en sugerencias
- ✅ Loading state: Spinner mientras carga
- ✅ Empty state: Mensaje "No results"
- ✅ Custom rendering de opciones
- ✅ Keyboard navigation: Arrow Up/Down, Enter, Esc, Backspace
- ✅ Clear button: Limpiar selección
- ✅ Portal rendering del dropdown
- ✅ Accesibilidad: role="combobox", aria-autocomplete
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-017: Stepper/Wizard Component

**Descripción:** Flujo de pasos guiados para procesos complejos.

**Casos de uso:**
- UC-078: Usuario ve progreso visual de pasos
- UC-079: Usuario avanza al siguiente paso con botón
- UC-080: Usuario retrocede a paso anterior
- UC-081: Usuario salta a paso específico (si permitido)
- UC-082: Usuario ve validación de paso antes de avanzar
- UC-083: Usuario completa wizard y ejecuta acción final

**Criterios de aceptación:**
- ✅ Componentes: Stepper, Step, StepLabel, StepContent
- ✅ Orientación: horizontal, vertical
- ✅ Variantes: linear (secuencial), non-linear (navegación libre)
- ✅ Estados de step: active, completed, error, disabled
- ✅ Validación: onValidate callback por step
- ✅ Navegación: Botones Next/Back/Skip
- ✅ Indicador de progreso: Progress bar (opcional)
- ✅ Custom icons por step
- ✅ Mobile responsive: Collapsa a vertical
- ✅ Accesibilidad: role="navigation", aria-current
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-018: Drawer/Sidebar Component

**Descripción:** Panel lateral deslizable para navegación o contenido adicional.

**Casos de uso:**
- UC-084: Usuario abre drawer desde botón
- UC-085: Usuario cierra drawer con X, Esc, o overlay click
- UC-086: Usuario ve drawer persistente (siempre visible)
- UC-087: Usuario colapsa drawer a mini variant (solo iconos)
- UC-088: Usuario navega con drawer en mobile (overlay)
- UC-089: Usuario ancla drawer (push content vs overlay)

**Criterios de aceptación:**
- ✅ Posiciones: left, right, top, bottom
- ✅ Modos: temporary (overlay), persistent (push), permanent (siempre visible)
- ✅ Variantes: full, mini (colapsado)
- ✅ Anchos: sm (256px), md (320px), lg (400px), custom
- ✅ Animaciones: Slide in/out
- ✅ Overlay con backdrop
- ✅ Scroll lock cuando abierto (temporary)
- ✅ Focus trap (temporary mode)
- ✅ Responsive: Auto-collapse en mobile
- ✅ Accesibilidad: role="navigation" o role="complementary"
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-019: Tooltip/Popover Components

**Descripción:** Información contextual que aparece al hover o click.

**Casos de uso:**
- UC-090: Usuario hace hover y ve tooltip con info
- UC-091: Usuario hace click y ve popover con contenido rico
- UC-092: Usuario ve tooltip posicionado inteligentemente (evita overflow)
- UC-093: Usuario cierra popover con click fuera
- UC-094: Usuario ve arrow apuntando al trigger

**Criterios de aceptación:**

**Tooltip:**
- ✅ Trigger: hover, focus
- ✅ Posiciones: top, bottom, left, right (auto-adjust)
- ✅ Arrow: Apunta al elemento trigger
- ✅ Delay: Configurable (default 200ms)
- ✅ Solo texto simple (no HTML complejo)
- ✅ Max-width: 300px

**Popover:**
- ✅ Trigger: click, hover, manual
- ✅ Posiciones: top, bottom, left, right con auto-placement
- ✅ Contenido rico: React nodes, imágenes, botones
- ✅ Click outside para cerrar
- ✅ Arrow opcional
- ✅ Portal rendering

**Ambos:**
- ✅ Portal rendering
- ✅ Positioning con auto-adjustment (no overflow viewport)
- ✅ Z-index apropiado
- ✅ Animaciones fade in/out
- ✅ Accesibilidad: role="tooltip", aria-describedby
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-020: Form Component con validación

**Descripción:** Sistema de formularios con validación declarativa.

**Casos de uso:**
- UC-095: Usuario llena formulario con múltiples campos
- UC-096: Usuario ve errores de validación inline
- UC-097: Usuario ve resumen de errores al submit
- UC-098: Usuario ve campos requeridos marcados visualmente
- UC-099: Usuario ejecuta validación async (email exists)
- UC-100: Usuario ve estado de submit (loading, success, error)

**Criterios de aceptación:**
- ✅ Componentes: Form, FormField, FormLabel, FormControl, FormError, FormDescription
- ✅ Validación: Sync (required, email, min/max length, pattern)
- ✅ Validación async: Con debounce
- ✅ Timing: onChange, onBlur, onSubmit
- ✅ Estado global del form: values, errors, touched, isValid, isSubmitting
- ✅ Integración: Funciona con Input, Select, Checkbox, etc.
- ✅ Reset form: Limpiar valores y errores
- ✅ Submit handling: onSubmit con preventDefault
- ✅ Dirty state: Detectar cambios no guardados
- ✅ Field arrays: Campos dinámicos (agregar/remover)
- ✅ Accesibilidad: aria-invalid, aria-describedby
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-021: Chart Components (básicos)

**Descripción:** Visualizaciones de datos simples (wrapper de recharts).

**Casos de uso:**
- UC-101: Usuario ve gráfico de líneas con datos temporales
- UC-102: Usuario ve gráfico de barras comparativo
- UC-103: Usuario ve gráfico de pie/donut con porcentajes
- UC-104: Usuario hace hover y ve tooltip con valores
- UC-105: Usuario ve gráfico responsive (adapta a container)
- UC-106: Usuario ve leyenda con colores

**Criterios de aceptación:**
- ✅ Tipos: LineChart, BarChart, PieChart, AreaChart
- ✅ Wrapper de recharts (no implementar desde cero)
- ✅ Props simplificados y theming integrado
- ✅ Colores: Usar paleta del tema activo
- ✅ Responsive: ResponsiveContainer
- ✅ Tooltips: Styled según tema
- ✅ Leyenda: Customizable
- ✅ Animaciones: Smooth con prefers-reduced-motion
- ✅ Accesibilidad: title, description, ARIA labels
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

### 1.3 Non-Functional Requirements

#### NFR-009: Performance Avanzada
- DataTable: Virtualización para >1000 filas
- DatePicker: Lazy rendering de meses no visibles
- Autocomplete: Debounce 300ms en async search
- Charts: requestAnimationFrame para animaciones

#### NFR-010: Usabilidad
- Mobile-first en todos los componentes
- Touch gestures: Swipe para Drawer, DatePicker
- Loading states claros
- Error messages descriptivos

#### NFR-011: Internacionalización (i18n)
- DatePicker: Soporte de locales (es, en, pt)
- Números: Format según locale
- Fechas: Format según locale
- Strings: Externalizables para traducción

#### NFR-012: Extensibilidad
- Custom cell renderers (DataTable)
- Custom validators (Form)
- Plugin system para Charts
- Theme overrides por componente

---

## Design

### 2.1 Architecture Patterns

#### Virtualization Pattern (DataTable)

```tsx
// Para tablas con muchas filas, renderizar solo visible viewport
import { useVirtualizer } from '@tanstack/react-virtual';

function DataTable({ data }) {
  const parentRef = useRef();
  const rowVirtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50, // height de cada row
  });

  return (
    <div ref={parentRef} style={{ height: '400px', overflow: 'auto' }}>
      <div style={{ height: `${rowVirtualizer.getTotalSize()}px` }}>
        {rowVirtualizer.getVirtualItems().map((virtualRow) => (
          <Row key={virtualRow.index} data={data[virtualRow.index]} />
        ))}
      </div>
    </div>
  );
}
```

#### Positioning Pattern (Tooltip, Popover)

```tsx
// Auto-positioning con collision detection
import { computePosition, flip, shift, offset } from '@floating-ui/dom';

async function updatePosition(referenceEl, floatingEl) {
  const { x, y } = await computePosition(referenceEl, floatingEl, {
    placement: 'top',
    middleware: [
      offset(8),
      flip(), // Flip si no cabe
      shift({ padding: 8 }), // Ajustar para no salirse
    ],
  });
  
  floatingEl.style.left = `${x}px`;
  floatingEl.style.top = `${y}px`;
}
```

#### Form State Management Pattern

```tsx
// Controlled form state con validación
function useForm(initialValues, validationSchema) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = async (fieldName, value) => {
    // Validación según schema
  };

  const handleChange = (fieldName) => (event) => {
    setValues({ ...values, [fieldName]: event.target.value });
    if (touched[fieldName]) {
      validate(fieldName, event.target.value);
    }
  };

  const handleBlur = (fieldName) => () => {
    setTouched({ ...touched, [fieldName]: true });
    validate(fieldName, values[fieldName]);
  };

  return { values, errors, touched, handleChange, handleBlur };
}
```

---

### 2.2 Component APIs

#### DataTable API

```tsx
interface Column<T> {
  id: string;
  header: string | React.ReactNode;
  accessor: keyof T | ((row: T) => any);
  cell?: (props: { value: any; row: T }) => React.ReactNode;
  sortable?: boolean;
  filterable?: boolean;
  width?: number | string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  
  // Pagination
  pagination?: boolean;
  pageSize?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  
  // Sorting
  sortable?: boolean;
  defaultSort?: { column: string; direction: 'asc' | 'desc' };
  onSort?: (column: string, direction: 'asc' | 'desc') => void;
  
  // Filtering
  filterable?: boolean;
  onFilter?: (filters: Record<string, string>) => void;
  
  // Selection
  selectable?: boolean;
  selectedRows?: T[];
  onSelectionChange?: (selectedRows: T[]) => void;
  
  // States
  loading?: boolean;
  emptyMessage?: string;
  
  // Styling
  stickyHeader?: boolean;
  striped?: boolean;
  hoverable?: boolean;
  className?: string;
}
```

**Uso:**
```tsx
<DataTable
  data={users}
  columns={[
    { id: 'name', header: 'Name', accessor: 'name', sortable: true },
    { id: 'email', header: 'Email', accessor: 'email', filterable: true },
    { 
      id: 'status', 
      header: 'Status', 
      accessor: 'status',
      cell: ({ value }) => <Badge color={value === 'active' ? 'success' : 'error'}>{value}</Badge>
    },
  ]}
  pagination
  pageSize={10}
  selectable
  onSelectionChange={setSelectedUsers}
/>
```

---

#### DatePicker API

```tsx
interface DatePickerProps {
  // Value
  value?: Date | [Date, Date] | Date[]; // single, range, multiple
  defaultValue?: Date | [Date, Date] | Date[];
  onChange?: (value: Date | [Date, Date] | Date[]) => void;
  
  // Mode
  mode?: 'single' | 'range' | 'multiple';
  
  // Format
  format?: string; // 'YYYY-MM-DD', 'DD/MM/YYYY', etc.
  locale?: string; // 'es', 'en', 'pt'
  
  // Validation
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  disabledDaysOfWeek?: number[]; // 0-6 (Sunday-Saturday)
  
  // UI
  showToday?: boolean;
  showClear?: boolean;
  placeholder?: string;
  
  // Presets (para ranges)
  presets?: Array<{ label: string; value: [Date, Date] }>;
  
  // States
  disabled?: boolean;
  error?: boolean;
  
  // Styling
  className?: string;
}
```

---

#### Autocomplete API

```tsx
interface AutocompleteOption {
  value: string | number;
  label: string;
  disabled?: boolean;
  group?: string;
  data?: any; // Custom data
}

interface AutocompleteProps {
  // Options
  options: AutocompleteOption[];
  
  // Value
  value?: AutocompleteOption | AutocompleteOption[];
  defaultValue?: AutocompleteOption | AutocompleteOption[];
  onChange?: (value: AutocompleteOption | AutocompleteOption[]) => void;
  
  // Mode
  multiple?: boolean;
  freeSolo?: boolean; // Allow creating new options
  
  // Search
  filterOptions?: (options: AutocompleteOption[], inputValue: string) => AutocompleteOption[];
  onInputChange?: (value: string) => void;
  
  // Async
  loading?: boolean;
  onSearch?: (query: string) => Promise<AutocompleteOption[]>;
  
  // Rendering
  renderOption?: (option: AutocompleteOption) => React.ReactNode;
  renderTags?: (options: AutocompleteOption[]) => React.ReactNode;
  
  // UI
  placeholder?: string;
  noOptionsText?: string;
  loadingText?: string;
  clearable?: boolean;
  
  // States
  disabled?: boolean;
  error?: boolean;
  
  // Styling
  className?: string;
}
```

---

#### Stepper API

```tsx
interface StepProps {
  children: React.ReactNode;
  label?: string;
  description?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  error?: boolean;
  optional?: boolean;
}

interface StepperProps {
  children: React.ReactNode;
  
  // State
  activeStep: number;
  onStepChange?: (step: number) => void;
  
  // Behavior
  linear?: boolean; // Sequential navigation only
  
  // Validation
  onValidate?: (step: number) => boolean | Promise<boolean>;
  
  // UI
  orientation?: 'horizontal' | 'vertical';
  alternativeLabel?: boolean; // Label below icon (horizontal)
  
  // Styling
  className?: string;
}
```

**Uso:**
```tsx
<Stepper activeStep={activeStep} onStepChange={setActiveStep}>
  <Step label="Account Info">
    <FormFields />
  </Step>
  <Step label="Preferences" optional>
    <PreferencesForm />
  </Step>
  <Step label="Review">
    <ReviewSummary />
  </Step>
</Stepper>
```

---

#### Drawer API

```tsx
interface DrawerProps {
  // State
  open: boolean;
  onOpenChange: (open: boolean) => void;
  
  // Layout
  position?: 'left' | 'right' | 'top' | 'bottom';
  mode?: 'temporary' | 'persistent' | 'permanent';
  variant?: 'full' | 'mini';
  
  // Size
  width?: number | string; // left/right
  height?: number | string; // top/bottom
  
  // Behavior
  closeOnEsc?: boolean;
  closeOnOverlayClick?: boolean;
  
  // Content
  children: React.ReactNode;
  
  // Styling
  className?: string;
  overlayClassName?: string;
}
```

---

#### Tooltip/Popover APIs

```tsx
interface TooltipProps {
  children: React.ReactElement; // Trigger element
  content: string;
  
  // Positioning
  position?: 'top' | 'bottom' | 'left' | 'right';
  arrow?: boolean;
  
  // Behavior
  delay?: number; // ms
  
  // Styling
  className?: string;
}

interface PopoverProps {
  children: React.ReactElement; // Trigger element
  content: React.ReactNode;
  
  // Trigger
  trigger?: 'click' | 'hover' | 'manual';
  open?: boolean; // For manual trigger
  onOpenChange?: (open: boolean) => void;
  
  // Positioning
  position?: 'top' | 'bottom' | 'left' | 'right';
  arrow?: boolean;
  
  // Behavior
  closeOnClickOutside?: boolean;
  
  // Styling
  className?: string;
}
```

---

#### Form API

```tsx
interface FormProps {
  children: React.ReactNode;
  onSubmit: (values: any) => void | Promise<void>;
  initialValues?: Record<string, any>;
  validationSchema?: ValidationSchema; // Yup o Zod
  className?: string;
}

interface FormFieldProps {
  name: string;
  children: (props: {
    value: any;
    onChange: (value: any) => void;
    onBlur: () => void;
    error?: string;
    touched: boolean;
  }) => React.ReactNode;
}

interface FormControlProps {
  children: React.ReactNode;
  error?: string;
  required?: boolean;
}

interface FormLabelProps {
  children: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
}

interface FormErrorProps {
  children: React.ReactNode;
}
```

**Uso:**
```tsx
<Form
  initialValues={{ email: '', password: '' }}
  onSubmit={handleSubmit}
  validationSchema={schema}
>
  <FormField name="email">
    {({ value, onChange, error, touched }) => (
      <FormControl error={touched && error} required>
        <FormLabel>Email</FormLabel>
        <Input
          type="email"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          error={touched && !!error}
        />
        {touched && error && <FormError>{error}</FormError>}
      </FormControl>
    )}
  </FormField>
  
  <Button type="submit">Submit</Button>
</Form>
```

---

#### Chart API (simplificado)

```tsx
interface LineChartProps {
  data: Array<Record<string, any>>;
  xKey: string;
  yKey: string | string[]; // Multiple lines
  
  // Styling
  colors?: string[]; // Usa theme colors por default
  height?: number;
  
  // Features
  showGrid?: boolean;
  showTooltip?: boolean;
  showLegend?: boolean;
  
  // Customization
  xAxisLabel?: string;
  yAxisLabel?: string;
  
  className?: string;
}

// Similar para BarChart, PieChart, AreaChart
```

---

### 2.3 Advanced Patterns

#### Virtualization Implementation

```tsx
// DataTable con virtual scrolling
import { useVirtualizer } from '@tanstack/react-virtual';

function VirtualizedTable({ data, columns }) {
  const parentRef = useRef<HTMLDivElement>(null);
  
  const rowVirtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
    overscan: 5, // Render extra rows
  });

  return (
    <div ref={parentRef} style={{ height: '500px', overflow: 'auto' }}>
      <table style={{ height: `${rowVirtualizer.getTotalSize()}px` }}>
        <thead>...</thead>
        <tbody>
          {rowVirtualizer.getVirtualItems().map((virtualRow) => (
            <tr
              key={virtualRow.index}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              {/* Render cells */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

#### Date Utilities

```tsx
// Librería date-fns recomendada
import {
  format,
  parse,
  isValid,
  isBefore,
  isAfter,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
} from 'date-fns';
import { es, en, pt } from 'date-fns/locale';

// Generar días del mes para calendario
function getMonthDays(date: Date): Date[] {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  return eachDayOfInterval({ start, end });
}
```

#### Form Validation Schema (Zod ejemplo)

```tsx
import { z } from 'zod';

const userSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Mínimo 8 caracteres'),
  age: z.number().min(18, 'Debes ser mayor de edad'),
  terms: z.boolean().refine((val) => val === true, 'Debes aceptar los términos'),
});

// Usar en Form
<Form validationSchema={userSchema} onSubmit={...}>
```

---

### 2.4 Performance Optimizations

**DataTable:**
```tsx
// Memoizar rows para evitar re-renders
const MemoizedRow = React.memo(({ data, columns }) => {
  // Render row
}, (prev, next) => {
  // Solo re-render si data cambió
  return prev.data === next.data;
});
```

**Autocomplete:**
```tsx
// Debounce para async search
import { useDebouncedCallback } from 'use-debounce';

const debouncedSearch = useDebouncedCallback(
  (query) => fetchOptions(query),
  300
);
```

**Charts:**
```tsx
// Lazy load recharts (code splitting)
const LineChart = lazy(() => import('./charts/LineChart'));

<Suspense fallback={<Skeleton height={300} />}>
  <LineChart data={data} />
</Suspense>
```

---

## Tasks

### 3.1 Pre-requisitos

**Antes de empezar Fase 3:**
- [ ] Fase 1 MVP completada (5 componentes)
- [ ] Fase 2 Intermedia completada (8 componentes)
- [ ] v0.5.0 publicado en GitHub Packages
- [ ] Tests de Fase 1 y 2 pasando (>85% coverage)
- [ ] 0 errores de accesibilidad en audit

---

### 3.2 Task List - DataTable Component

**Estimación:** 8-10 horas

#### TASK-TBL-001: Setup de dependencias

```bash
# Instalar librerías para virtualization
pnpm add @tanstack/react-virtual
```

#### TASK-TBL-002: Generar estructura
```bash
pnpm create:comp DataTable
```

#### TASK-TBL-003: Implementar componente base

**Prompt para Claude:**
```
Implementa DataTable component complejo:

Componentes:
- DataTable (principal): data, columns, pagination, sortable, filterable, selectable
- DataTableHeader: Renderiza headers con sorting controls
- DataTableBody: Renderiza filas (con virtualization)
- DataTableRow: Fila individual
- DataTableCell: Celda con custom renderer

Funcionalidades core:
1. Renderizado básico de tabla con data y columns
2. Sorting: Click en header alterna asc/desc/none
3. Pagination: Controls first/prev/next/last + items per page
4. Selection: Checkbox por fila + select all
5. Responsive: Media query para mobile view (cards)

Estado interno:
- useState para: sortColumn, sortDirection, currentPage, selectedRows, filters
- Lógica de sorting y filtering local
- Cálculos de pagination (totalPages, startIndex, endIndex)

IMPORTANTE: Implementa versión sin virtualization primero.
Virtualization la agregaremos después.
```

#### TASK-TBL-004: Implementar virtualization

**Prompt para Claude:**
```
Agrega virtualization a DataTable usando @tanstack/react-virtual:

1. Wrap DataTableBody con virtualizer
2. Renderizar solo filas visibles (overscan: 5)
3. Calcular height total y positions
4. Sticky header (position: sticky)

Performance:
- Memoizar rows con React.memo
- useMemo para data filtrado/ordenado
- useCallback para handlers
```

#### TASK-TBL-005: Estilos

**Prompt para Claude:**
```
Estilos DataTable:

Base table:
- width: 100%, border-collapse: collapse
- border: 1px solid var(--color-border)

Headers:
- background: var(--color-muted)
- font-weight: var(--font-weight-semibold)
- padding: var(--spacing-3) var(--spacing-4)
- cursor: pointer si sortable
- Sortable icon: arrow up/down animado

Rows:
- border-bottom: 1px solid var(--color-border)
- hover: background var(--color-muted)
- selected: background var(--color-primary-50)

Cells:
- padding: var(--spacing-3) var(--spacing-4)

Responsive (mobile):
- @media (max-width: 768px): table -> cards
- Cada row es una card con label: value
```

#### TASK-TBL-006: Tests + Stories + Export

Tests: Sorting, filtering, pagination, selection, virtualization
Stories: Basic, sortable, filterable, selectable, large dataset (1000 rows)

---

### 3.3 Task List - DatePicker Component

**Estimación:** 7-9 horas

#### TASK-DTP-001: Setup de dependencias

```bash
pnpm add date-fns
```

#### TASK-DTP-002: Generar estructura
```bash
pnpm create:comp DatePicker
```

#### TASK-DTP-003: Implementar calendario

**Prompt para Claude:**
```
Implementa DatePicker con calendar UI:

Componentes internos:
- Calendar: Renderiza grid de días
- CalendarHeader: Month/Year navigation
- CalendarDay: Día individual clickeable

Funcionalidades:
1. Input con formato de fecha (usar date-fns)
2. Calendar popup (Portal) con fade animation
3. Navegación de meses con arrows
4. Selección de día con click
5. Parsing de fecha manual del input
6. Validación: minDate, maxDate, disabledDates

Estado:
- selectedDate, viewDate (mes visible), isOpen
- Parsing con date-fns parse/format
- Validación con isBefore, isAfter

Keyboard:
- Arrow keys para navegar días
- Enter para seleccionar
- Esc para cerrar
```

#### TASK-DTP-004: Implementar range mode

**Prompt para Claude:**
```
Agrega modo range al DatePicker:

- State: [startDate, endDate]
- UI: Highlight rango visual entre fechas
- Lógica: Click 1 = start, Click 2 = end
- Reset si click fuera de rango actual
```

#### TASK-DTP-005: i18n

**Prompt para Claude:**
```
Agrega soporte de locales usando date-fns/locale:

- Props: locale ('es' | 'en' | 'pt')
- Nombres de meses y días según locale
- Formato de fecha según locale
- Import dinámico de locales
```

#### TASK-DTP-006: Estilos + Tests + Stories + Export

Estilos: Calendar grid, day cells, range highlighting, responsive
Tests: Date selection, range mode, validation, keyboard nav
Stories: Single, range, with constraints, locales

---

### 3.4 Task List - Autocomplete Component

**Estimación:** 6-8 horas

#### TASK-ATC-001: Generar estructura
```bash
pnpm create:comp Autocomplete
```

#### TASK-ATC-002: Implementar componente

**Prompt para Claude:**
```
Implementa Autocomplete:

Base:
- Input con dropdown de opciones
- Filtering local de opciones mientras escribe
- Highlight de texto coincidente
- Keyboard navigation (Arrow Up/Down, Enter)

Estados:
- inputValue, selectedValue, filteredOptions, highlightedIndex, isOpen
- useDebounce para async search (300ms)

Funcionalidades:
1. Filtrado local: options.filter basado en inputValue
2. Navegación teclado: Arrow Up/Down mueve highlight, Enter selecciona
3. Clear button: X para limpiar
4. Portal rendering del dropdown

Multi-select:
- selectedValues array
- Tags visuales de seleccionados
- Remove tag con X
```

#### TASK-ATC-003: Async search

**Prompt para Claude:**
```
Agrega soporte async search:

- Props: onSearch callback async
- Loading state mientras fetch
- Debounce 300ms
- Manejo de errores
- Cancel request si input cambia (AbortController)
```

#### TASK-ATC-004: Estilos + Tests + Stories + Export

Estilos: Input + dropdown, highlighted option, tags (multi-select)
Tests: Filtering, selection, keyboard, async search, multi-select
Stories: Basic, async, multi-select, custom render

---

### 3.5 Task List - Stepper Component

**Estimación:** 5-6 horas

#### TASK-STP-001: Generar estructura
```bash
pnpm create:comp Stepper
```

#### TASK-STP-002: Implementar componente

**Prompt para Claude:**
```
Implementa Stepper con compound pattern:

Componentes:
- Stepper: activeStep, onStepChange, linear, orientation
- Step: label, description, icon, disabled, error, optional

Context:
- StepperContext: activeStep, goToStep, totalSteps

UI:
- Horizontal: Steps en fila con connectors
- Vertical: Steps en columna

Estados de step:
- completed (< activeStep)
- active (= activeStep)
- upcoming (> activeStep)
- error, disabled

Validación:
- onValidate callback antes de avanzar
- Block navigation si validación falla en linear mode
```

#### TASK-STP-003: Estilos + Tests + Stories + Export

Estilos: Step indicators, connectors, responsive (collapsa a vertical en mobile)
Tests: Navigation, validation, linear mode
Stories: Horizontal, vertical, with validation

---

### 3.6 Task List - Drawer Component

**Estimación:** 5-6 horas

#### TASK-DRW-001: Generar estructura
```bash
pnpm create:comp Drawer
```

#### TASK-DRW-002: Implementar componente

**Prompt para Claude:**
```
Implementa Drawer:

Modes:
- temporary: Overlay + backdrop, cierra con click outside/Esc
- persistent: Push content, toggle open/close
- permanent: Siempre visible

Positions: left, right, top, bottom

Animaciones:
- Slide in/out desde posición
- Backdrop fade

Focus management:
- Focus trap en temporary mode
- Scroll lock en temporary mode

Variant mini:
- Colapsado mostrando solo iconos
- Expand on hover (opcional)
```

#### TASK-DRW-003: Estilos + Tests + Stories + Export

Estilos: Slide animations, backdrop, responsive (auto-collapse mobile)
Tests: Open/close, modes, focus trap, keyboard
Stories: All modes, all positions, mini variant

---

### 3.7 Task List - Tooltip/Popover Components

**Estimación:** 6-7 horas

#### TASK-TTP-001: Setup dependencies

```bash
pnpm add @floating-ui/dom
```

#### TASK-TTP-002: Generar estructura
```bash
pnpm create:comp Tooltip
pnpm create:comp Popover
```

#### TASK-TTP-003: Implementar positioning logic

**Prompt para Claude:**
```
Crea custom hook useFloating usando @floating-ui/dom:

Hook: useFloating(referenceEl, floatingEl, options)
- Calcula posición con computePosition
- Middleware: offset, flip, shift, arrow
- Auto-update on scroll/resize
- Return: { x, y, placement, middlewareData }

Usar en Tooltip y Popover
```

#### TASK-TTP-004: Implementar Tooltip

**Prompt para Claude:**
```
Implementa Tooltip:

- Trigger: onMouseEnter/onMouseLeave en children
- Delay: 200ms antes de mostrar
- Portal rendering
- Positioning con useFloating
- Arrow apuntando a trigger
- Max-width: 300px
```

#### TASK-TTP-005: Implementar Popover

Similar a Tooltip pero:
- Trigger: click (default), hover, manual
- Contenido rico (React nodes)
- Click outside para cerrar
- No delay

#### TASK-TTP-006: Estilos + Tests + Stories + Export

Estilos: Arrow positioning, fade animations
Tests: Show/hide, positioning, click outside
Stories: All positions, with arrow, rich content

---

### 3.8 Task List - Form Component

**Estimación:** 7-8 horas

#### TASK-FRM-001: Setup dependencies

```bash
pnpm add zod  # O yup si prefieres
```

#### TASK-FRM-002: Generar estructura
```bash
pnpm create:comp Form
```

#### TASK-FRM-003: Implementar Form context

**Prompt para Claude:**
```
Implementa sistema de Form con Context:

FormContext:
- values: Record<string, any>
- errors: Record<string, string>
- touched: Record<string, boolean>
- isSubmitting: boolean
- setValue, setError, setTouched
- handleSubmit

Form component:
- Provider de context
- onSubmit handler con preventDefault
- Validación con schema (Zod)
- Reset form

FormField:
- Register field en context
- Render prop pattern
- Validación on change/blur
```

#### TASK-FRM-004: Implementar validación

**Prompt para Claude:**
```
Agrega validación robusta:

Sync validation:
- Ejecutar en onChange (si touched)
- Ejecutar en onBlur (marcar touched)
- Ejecutar en onSubmit

Async validation:
- Debounce 500ms
- Loading state por field
- Cancel pending validations

Schema validation:
- Integración con Zod
- Parse y extraer errores
- Field-level y form-level errors
```

#### TASK-FRM-005: Estilos + Tests + Stories + Export

Tests: Validation, submit, field registration, async validation
Stories: Login form, signup form, with async validation

---

### 3.9 Task List - Chart Components

**Estimación:** 5-6 horas

#### TASK-CHR-001: Setup dependencies

```bash
pnpm add recharts
```

#### TASK-CHR-002: Generar estructuras
```bash
pnpm create:comp LineChart
pnpm create:comp BarChart
pnpm create:comp PieChart
```

#### TASK-CHR-003: Implementar wrappers

**Prompt para Claude:**
```
Crea wrappers de recharts con theming:

LineChart wrapper:
- Props simplificados (data, xKey, yKey)
- Colors: Extraer de tema activo (var(--color-primary-500))
- ResponsiveContainer automático
- Tooltip styled según tema
- Grid, legend opcionales

Similar para BarChart, PieChart

IMPORTANTE: Son wrappers simples, no reimplementar charts desde cero.
```

#### TASK-CHR-004: Theme integration

**Prompt para Claude:**
```
Integra charts con sistema de theming:

- useTheme() para obtener theme actual
- Map theme colors a chart colors:
  - primary: color[0]
  - secondary: color[1]
  - success/warning/error: color[2-4]
- Dark mode: Ajustar grid color, axis color
```

#### TASK-CHR-005: Estilos + Tests + Stories + Export

Tests: Rendering, data updates, responsive
Stories: Line, bar, pie, with theme switching

---

### 3.10 Final Phase 3 Tasks

#### TASK-ADV-001: Performance audit

```bash
# Bundle size analysis
pnpm build
npx vite-bundle-visualizer

# Lighthouse audit
# Chrome DevTools -> Lighthouse -> Run
```

**Verificar:**
- [ ] Bundle total <150kb gzipped
- [ ] Code splitting efectivo (Charts lazy loaded)
- [ ] No memory leaks en DataTable virtualization
- [ ] Lighthouse score >90

---

#### TASK-ADV-002: Accessibility audit

```bash
pnpm add -D @axe-core/react
```

**Audit completo:**
- [ ] axe DevTools en Storybook
- [ ] WAVE extension
- [ ] Screen reader testing (VoiceOver/NVDA)
- [ ] Keyboard navigation 100% funcional
- [ ] ARIA patterns correctos

---

#### TASK-ADV-003: Actualizar documentación

**Crear:**
- `docs/COMPONENTS.md` - Guía de todos los componentes
- `docs/ADVANCED-PATTERNS.md` - Patrones complejos
- `docs/PERFORMANCE.md` - Guía de optimización

**Actualizar:**
- `README.md` - Agregar componentes Fase 3
- `CHANGELOG.md` - v1.0.0 release notes

---

#### TASK-ADV-004: Preparar release v1.0.0

```bash
# Actualizar version en package.json a 1.0.0
# Crear CHANGELOG completo

git add .
git commit -m "feat: Fase 3 advanced components - v1.0.0"
git tag v1.0.0
git push origin main --tags
```

**GitHub Actions automáticamente:**
- Tests completos
- Build producción
- Publicación a GitHub Packages

**Crear GitHub Release:**
- Release notes detallados
- Breaking changes (si aplica)
- Migration guide desde v0.5.0

---

## 📊 Summary

### Timeline estimado por componente

| Componente | Complejidad | Horas | Prioridad |
|------------|-------------|-------|-----------|
| DataTable | Alta | 8-10h | Alta |
| DatePicker | Alta | 7-9h | Alta |
| Autocomplete | Media | 6-8h | Media |
| Stepper | Media | 5-6h | Baja |
| Drawer | Media | 5-6h | Media |
| Tooltip/Popover | Media | 6-7h | Alta |
| Form | Alta | 7-8h | Alta |
| Charts | Baja | 5-6h | Baja |
| Integration/Audit | - | 4-5h | Alta |

**Total: 53-65 horas (~7-9 días de trabajo)**

### Dependencies entre tasks

```
Fase 2 Complete
    ↓
├─ DataTable (independiente) ─────┐
├─ DatePicker (independiente) ────┤
├─ Autocomplete (independiente) ──┤
├─ Stepper (independiente) ───────┤
├─ Drawer (independiente) ────────├─→ Integration Testing
├─ Tooltip/Popover (shared logic)─┤
├─ Form (independiente) ──────────┤
└─ Charts (independiente) ────────┘
    ↓
  Performance Audit
    ↓
  Accessibility Audit
    ↓
  Documentation
    ↓
  Release v1.0.0
```

### Orden recomendado de implementación

**Semana 6:**
1. Tooltip/Popover (base para otros)
2. Form (crítico para UX)
3. Autocomplete

**Semana 7:**
4. DatePicker
5. DataTable (más complejo)
6. Drawer

**Semana 8:**
7. Stepper
8. Charts (wrappers simples)
9. Integration + Audits
10. Release

### Success Metrics

- ✅ 8 componentes enterprise funcionales
- ✅ >85% test coverage global (>90% ideal)
- ✅ Bundle <150kb gzipped
- ✅ Lighthouse score >90
- ✅ 0 critical accessibility issues
- ✅ WCAG 2.1 AA compliant
- ✅ Publicado como v1.0.0 stable
- ✅ Documentación exhaustiva

### External Dependencies

**Nuevas librerías:**
- `@tanstack/react-virtual` - Virtualization
- `date-fns` - Date utilities
- `@floating-ui/dom` - Positioning
- `zod` - Validation schema
- `recharts` - Charts

**Total bundle impact:** ~40-50kb adicionales

---

## 🎯 Post v1.0.0 Considerations

**Después de Fase 3:**
1. **User feedback:** Recolectar de 3+ proyectos en producción
2. **Performance monitoring:** Real-world metrics
3. **Migration guides:** Para usuarios upgrading desde v0.x
4. **Community:** Considerar open source (GitHub Discussions)
5. **Maintenance:** Bug fixes, security patches
6. **Roadmap v2.0:** Nuevas features basadas en feedback

**Posibles v1.x features:**
- Drag & Drop utilities
- Rich Text Editor
- File Upload con preview
- Virtual keyboard (mobile)
- Advanced animations library
- Theme builder visual

---

**¿Listo para empezar Fase 3 después de completar Fase 1 y 2?**
