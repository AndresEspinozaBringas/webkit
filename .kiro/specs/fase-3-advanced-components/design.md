# Diseño - Fase 3: Componentes Avanzados

## Overview

La Fase 3 implementa 8 componentes avanzados que completan el design system con funcionalidades enterprise. El diseño se basa en patrones probados (virtualization, compound components, positioning inteligente) y mantiene consistencia con Fases 1-2 en arquitectura, theming y accesibilidad.

**Principios de diseño:**
- Compound Components: Componentes que trabajan juntos (Stepper + Step, Form + FormField)
- Virtualization: Renderizado eficiente de listas grandes (DataTable >1000 filas)
- Positioning Inteligente: Auto-ajuste de posición (Tooltip, Popover, DatePicker)
- Validación Declarativa: Schemas de validación (Form con Zod)
- Accesibilidad Primero: WCAG 2.1 AA en todos los componentes
- CSS Variables: Todos los valores usando design tokens
- Memoization: Optimización de performance con React.memo, useMemo, useCallback

## Arquitectura

### Estructura de Carpetas

Cada componente sigue la estructura estándar del proyecto:

```
src/components/ComponentName/
├── ComponentName.tsx                    # Componente principal
├── ComponentName.module.css             # Estilos CSS Modules
├── ComponentName.test.tsx               # Tests unitarios (>85% coverage)
├── ComponentName.property.test.tsx      # Property tests (fast-check)
├── ComponentName.stories.tsx            # Storybook stories (5+ variantes)
└── index.ts                             # Exports públicos
```

### Patrones Arquitectónicos

#### 1. Compound Components (Stepper, Form)

```typescript
// Stepper + Step
<Stepper activeStep={0} onStepChange={setActiveStep}>
  <Step label="Info">Content 1</Step>
  <Step label="Confirm">Content 2</Step>
</Stepper>

// Form + FormField
<Form onSubmit={handleSubmit} validationSchema={schema}>
  <FormField name="email">
    {({ value, onChange, error }) => (
      <FormControl error={error}>
        <FormLabel>Email</FormLabel>
        <Input value={value} onChange={onChange} />
      </FormControl>
    )}
  </FormField>
</Form>
```

#### 2. Virtualization Pattern (DataTable)

```typescript
// Renderizar solo filas visibles en viewport
import { useVirtualizer } from '@tanstack/react-virtual';

const rowVirtualizer = useVirtualizer({
  count: data.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 50,
  overscan: 5, // Renderizar 5 filas extra
});
```

#### 3. Positioning Pattern (Tooltip, Popover, DatePicker)

```typescript
// Auto-positioning con collision detection
import { computePosition, flip, shift, offset } from '@floating-ui/dom';

const { x, y } = await computePosition(referenceEl, floatingEl, {
  placement: 'top',
  middleware: [
    offset(8),
    flip(), // Cambiar posición si no cabe
    shift({ padding: 8 }), // Ajustar para no salirse
  ],
});
```

#### 4. Form State Management (Form)

```typescript
// Controlled form state con validación
function useForm(initialValues, validationSchema) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  // Validación sync y async
  const validate = async (fieldName, value) => {
    // Validar con schema
  };
  
  return { values, errors, touched, handleChange, handleBlur };
}
```

## Componentes y Interfaces

### 1. DataTable Component

**Responsabilidad:** Tabla de datos con sorting, filtering, paginación, selección y virtualization.

**Componentes internos:**
- `DataTable`: Componente principal
- `DataTableHeader`: Headers con sorting controls
- `DataTableBody`: Cuerpo con virtualization
- `DataTableRow`: Fila individual
- `DataTableCell`: Celda con custom renderer

**Props principales:**
```typescript
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  pagination?: boolean;
  pageSize?: number;
  sortable?: boolean;
  filterable?: boolean;
  selectable?: boolean;
  loading?: boolean;
  stickyHeader?: boolean;
}
```

**Características:**
- Virtualization para >1000 filas (overscan: 5)
- Sorting: Click en header alterna asc/desc/none
- Filtering: Debounce 300ms por columna
- Pagination: first/prev/next/last + items per page
- Selection: Checkbox por fila + select all
- Responsive: Colapsa a cards en mobile (<768px)
- Sticky header: Header fijo al scroll
- Loading state: Skeleton rows
- Empty state: Mensaje cuando sin datos

**Accesibilidad:**
- role="table", role="row", role="columnheader"
- aria-sort en headers sortables
- Keyboard navigation: Tab, Arrow keys, Enter
- Focus management en filas

**CSS Variables:**
- --color-primary-500: Hover en header
- --color-border: Bordes de tabla
- --color-muted: Fondo de filas alternas
- --shadow-md: Sombra de sticky header
- --spacing-3, --spacing-4: Padding de celdas
- --radius-md: Border radius
- --transition-base: Animaciones

### 2. DatePicker Component

**Responsabilidad:** Selector de fechas con calendario visual, validaciones y soporte de locales.

**Componentes internos:**
- `DatePicker`: Componente principal
- `Calendar`: Renderiza grid de días
- `CalendarHeader`: Navegación de meses/años
- `CalendarDay`: Día individual clickeable

**Props principales:**
```typescript
interface DatePickerProps {
  value?: Date | [Date, Date] | Date[];
  onChange?: (value: Date | [Date, Date] | Date[]) => void;
  mode?: 'single' | 'range' | 'multiple';
  format?: string;
  locale?: string;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  disabledDaysOfWeek?: number[];
}
```

**Características:**
- Modos: single date, date range, multiple dates
- Formatos: YYYY-MM-DD, DD/MM/YYYY, MM/DD/YYYY (configurable)
- Navegación: Month/Year dropdowns, arrow buttons
- Validación: min/max date, disabled dates, disabled days
- Input manual con parsing y validación
- Portal rendering del calendario
- i18n: Locales es, en, pt (date-fns/locale)
- Presets: Today, Yesterday, Last 7 days, etc.
- Keyboard: Arrow keys, Enter, Esc

**Accesibilidad:**
- role="dialog", aria-label descriptivo
- Keyboard navigation completa
- Screen reader friendly

**CSS Variables:**
- --color-primary-500: Día seleccionado
- --color-primary-50: Rango de fechas
- --color-border: Bordes del calendario
- --color-muted: Días deshabilitados
- --shadow-lg: Sombra del calendario
- --spacing-2, --spacing-3: Padding
- --radius-md: Border radius

### 3. Autocomplete Component

**Responsabilidad:** Input con sugerencias dinámicas, búsqueda local/async y multi-select.

**Props principales:**
```typescript
interface AutocompleteProps {
  options: AutocompleteOption[];
  value?: AutocompleteOption | AutocompleteOption[];
  onChange?: (value: AutocompleteOption | AutocompleteOption[]) => void;
  multiple?: boolean;
  freeSolo?: boolean;
  onSearch?: (query: string) => Promise<AutocompleteOption[]>;
  loading?: boolean;
  renderOption?: (option: AutocompleteOption) => React.ReactNode;
}
```

**Características:**
- Filtrado local de opciones
- Búsqueda async con debounce 300ms
- Highlighting de texto coincidente
- Keyboard navigation: Arrow Up/Down, Enter, Esc
- Multi-select con tags visuales
- freeSolo: Crear nuevas opciones
- Loading state: Spinner mientras busca
- Empty state: Mensaje "No results"
- Portal rendering del dropdown
- Clear button: Limpiar selección

**Accesibilidad:**
- role="combobox", aria-autocomplete
- Keyboard navigation completa
- Screen reader friendly

**CSS Variables:**
- --color-primary-500: Opción destacada
- --color-border: Bordes del dropdown
- --color-muted: Fondo de opciones
- --shadow-lg: Sombra del dropdown
- --spacing-2, --spacing-3: Padding
- --radius-md: Border radius

### 4. Stepper Component

**Responsabilidad:** Flujo de pasos guiados para procesos complejos con validación.

**Componentes internos:**
- `Stepper`: Componente principal (context provider)
- `Step`: Paso individual
- `StepLabel`: Etiqueta del paso
- `StepContent`: Contenido del paso

**Props principales:**
```typescript
interface StepperProps {
  children: React.ReactNode;
  activeStep: number;
  onStepChange?: (step: number) => void;
  linear?: boolean;
  orientation?: 'horizontal' | 'vertical';
  onValidate?: (step: number) => boolean | Promise<boolean>;
}
```

**Características:**
- Orientación: horizontal, vertical
- Variantes: linear (secuencial), non-linear (navegación libre)
- Estados: active, completed, error, disabled
- Validación: onValidate callback por step
- Navegación: Botones Next/Back/Skip
- Indicador de progreso: Progress bar (opcional)
- Custom icons por step
- Mobile responsive: Collapsa a vertical

**Accesibilidad:**
- role="navigation", aria-current
- Keyboard navigation completa
- Screen reader friendly

**CSS Variables:**
- --color-primary-500: Step activo
- --color-success-500: Step completado
- --color-error-500: Step con error
- --color-border: Conectores
- --spacing-3, --spacing-4: Padding
- --radius-md: Border radius

### 5. Drawer Component

**Responsabilidad:** Panel lateral deslizable para navegación o contenido adicional.

**Props principales:**
```typescript
interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  position?: 'left' | 'right' | 'top' | 'bottom';
  mode?: 'temporary' | 'persistent' | 'permanent';
  variant?: 'full' | 'mini';
  width?: number | string;
  children: React.ReactNode;
}
```

**Características:**
- Posiciones: left, right, top, bottom
- Modos: temporary (overlay), persistent (push), permanent (siempre visible)
- Variantes: full, mini (colapsado)
- Animaciones: Slide in/out
- Overlay con backdrop
- Scroll lock cuando abierto (temporary)
- Focus trap (temporary mode)
- Responsive: Auto-collapse en mobile
- Swipe gesture para cerrar

**Accesibilidad:**
- role="navigation" o role="complementary"
- Keyboard: Esc para cerrar
- Focus trap en temporary mode
- Screen reader friendly

**CSS Variables:**
- --color-background: Fondo del drawer
- --color-border: Bordes
- --shadow-lg: Sombra
- --spacing-4, --spacing-6: Padding
- --transition-base: Animaciones

### 6. Tooltip Component

**Responsabilidad:** Información contextual simple que aparece al hover.

**Props principales:**
```typescript
interface TooltipProps {
  children: React.ReactElement;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  arrow?: boolean;
  delay?: number;
}
```

**Características:**
- Trigger: hover, focus
- Posiciones: top, bottom, left, right (auto-adjust)
- Arrow: Apunta al elemento trigger
- Delay: Configurable (default 200ms)
- Solo texto simple
- Max-width: 300px
- Portal rendering
- Animaciones fade in/out

**Accesibilidad:**
- role="tooltip", aria-describedby
- Keyboard: Tab para mostrar
- Screen reader friendly

**CSS Variables:**
- --color-background: Fondo
- --color-foreground: Texto
- --shadow-md: Sombra
- --spacing-2, --spacing-3: Padding
- --radius-md: Border radius

### 7. Popover Component

**Responsabilidad:** Información contextual rica que aparece al click/hover.

**Props principales:**
```typescript
interface PopoverProps {
  children: React.ReactElement;
  content: React.ReactNode;
  trigger?: 'click' | 'hover' | 'manual';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  position?: 'top' | 'bottom' | 'left' | 'right';
  arrow?: boolean;
}
```

**Características:**
- Trigger: click, hover, manual
- Posiciones: top, bottom, left, right (auto-placement)
- Contenido rico: React nodes, imágenes, botones
- Click outside para cerrar
- Arrow opcional
- Portal rendering
- Animaciones fade in/out

**Accesibilidad:**
- role="dialog", aria-label
- Keyboard: Esc para cerrar
- Focus management
- Screen reader friendly

**CSS Variables:**
- --color-background: Fondo
- --color-foreground: Texto
- --color-border: Bordes
- --shadow-xl: Sombra
- --spacing-3, --spacing-4: Padding
- --radius-lg: Border radius

### 8. Form Component

**Responsabilidad:** Sistema de formularios con validación declarativa.

**Componentes internos:**
- `Form`: Componente principal (context provider)
- `FormField`: Campo individual
- `FormLabel`: Etiqueta
- `FormControl`: Wrapper de control
- `FormError`: Mensaje de error
- `FormDescription`: Descripción

**Props principales:**
```typescript
interface FormProps {
  children: React.ReactNode;
  onSubmit: (values: any) => void | Promise<void>;
  initialValues?: Record<string, any>;
  validationSchema?: ValidationSchema;
}
```

**Características:**
- Validación: Sync (required, email, min/max, pattern)
- Validación async: Con debounce
- Timing: onChange, onBlur, onSubmit
- Estado global: values, errors, touched, isValid, isSubmitting
- Integración: Funciona con Input, Select, Checkbox, etc.
- Reset form: Limpiar valores y errores
- Dirty state: Detectar cambios no guardados
- Field arrays: Campos dinámicos (agregar/remover)
- Validación con Zod

**Accesibilidad:**
- aria-invalid en campos con error
- aria-describedby para mensajes de error
- Keyboard navigation completa
- Screen reader friendly

**CSS Variables:**
- --color-error-500: Bordes de error
- --color-error-50: Fondo de error
- --color-success-500: Bordes de éxito
- --spacing-2, --spacing-3: Padding
- --radius-md: Border radius

### 9. Chart Components

**Responsabilidad:** Visualizaciones de datos (wrapper de recharts).

**Componentes:**
- `LineChart`: Gráfico de líneas
- `BarChart`: Gráfico de barras
- `PieChart`: Gráfico de pie/donut
- `AreaChart`: Gráfico de área

**Props principales:**
```typescript
interface LineChartProps {
  data: Array<Record<string, any>>;
  xKey: string;
  yKey: string | string[];
  colors?: string[];
  height?: number;
  showGrid?: boolean;
  showTooltip?: boolean;
  showLegend?: boolean;
}
```

**Características:**
- Wrapper de recharts (no implementar desde cero)
- Props simplificados y theming integrado
- Colores: Usar paleta del tema activo
- Responsive: ResponsiveContainer
- Tooltips: Styled según tema
- Leyenda: Customizable
- Animaciones: Smooth con prefers-reduced-motion
- Accesibilidad: title, description, ARIA labels

**CSS Variables:**
- --color-primary-500, --color-secondary-500: Colores de series
- --color-border: Bordes del grid
- --color-muted: Fondo del grid
- --spacing-4: Padding
- --radius-md: Border radius

## Data Models

### DataTable Data Model

```typescript
interface Column<T> {
  id: string;
  header: string | React.ReactNode;
  accessor: keyof T | ((row: T) => any);
  cell?: (props: { value: any; row: T }) => React.ReactNode;
  sortable?: boolean;
  filterable?: boolean;
  width?: number | string;
}

interface DataTableState {
  sortColumn?: string;
  sortDirection?: 'asc' | 'desc' | 'none';
  currentPage: number;
  pageSize: number;
  selectedRows: any[];
  filters: Record<string, string>;
}
```

### DatePicker Data Model

```typescript
interface DateRange {
  start: Date;
  end: Date;
}

interface DatePickerState {
  selectedDate?: Date | DateRange | Date[];
  viewDate: Date; // Mes visible
  isOpen: boolean;
}
```

### Form Data Model

```typescript
interface FormState {
  values: Record<string, any>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  isValid: boolean;
  isSubmitting: boolean;
  isDirty: boolean;
}

interface ValidationSchema {
  validate: (values: any) => Promise<Record<string, string>>;
}
```

### Stepper Data Model

```typescript
interface StepperState {
  activeStep: number;
  completedSteps: Set<number>;
  errorSteps: Set<number>;
}
```

## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: DataTable Sorting Idempotence

**For any** DataTable with sortable columns, clicking the same column header twice should return to the original unsorted state (asc → desc → none).

**Validates: Requirements 1.2**

### Property 2: DataTable Pagination Invariant

**For any** DataTable with pagination, the total number of items across all pages should equal the original data length.

**Validates: Requirements 1.7**

### Property 3: DatePicker Range Validity

**For any** DatePicker in range mode, the end date should always be greater than or equal to the start date.

**Validates: Requirements 2.5**

### Property 4: Autocomplete Filtering Monotonicity

**For any** Autocomplete search query, the number of filtered results should be less than or equal to the total number of options.

**Validates: Requirements 3.1**

### Property 5: Form Validation Consistency

**For any** Form with validationSchema, validating the same values multiple times should produce the same errors.

**Validates: Requirements 8.3**

### Property 6: Stepper Linear Navigation

**For any** Stepper in linear mode, the user should only be able to navigate to the next step if the current step passes validation.

**Validates: Requirements 4.4**

### Property 7: Drawer Focus Trap

**For any** Drawer in temporary mode, focus should remain within the drawer when navigating with Tab key.

**Validates: Requirements 5.11**

### Property 8: Tooltip Positioning Bounds

**For any** Tooltip, the tooltip element should remain fully visible within the viewport bounds.

**Validates: Requirements 6.4**

### Property 9: Chart Data Consistency

**For any** Chart component, the number of data points rendered should equal the number of data points provided.

**Validates: Requirements 9.1**

### Property 10: Form Dirty State Accuracy

**For any** Form, the isDirty flag should be true if and only if at least one field value differs from its initial value.

**Validates: Requirements 8.10**

## Error Handling

### DataTable Error Handling

- **Empty data:** Mostrar mensaje "No data available"
- **Invalid column accessor:** Log error y renderizar celda vacía
- **Sorting error:** Mantener estado anterior, mostrar toast de error
- **Filtering error:** Mantener estado anterior, mostrar toast de error
- **Virtualization error:** Fallback a renderizado normal

### DatePicker Error Handling

- **Invalid date format:** Mostrar error inline en input
- **Date out of range:** Deshabilitar visualmente, mostrar tooltip
- **Parsing error:** Mostrar error inline, mantener valor anterior
- **Locale not found:** Fallback a 'en'

### Autocomplete Error Handling

- **Async search error:** Mostrar "Error loading options", retry button
- **Invalid option:** Mostrar error inline
- **Timeout:** Mostrar "Search timeout", retry button

### Form Error Handling

- **Validation error:** Mostrar error inline en campo
- **Async validation error:** Mostrar error inline, retry automático
- **Submit error:** Mostrar toast de error, mantener valores
- **Schema error:** Log error, mostrar "Validation error"

### Stepper Error Handling

- **Validation error:** Mostrar error en step, bloquear navegación
- **Invalid step index:** Log error, mantener step actual
- **Async validation timeout:** Mostrar "Validation timeout", retry button

### Drawer Error Handling

- **Portal error:** Fallback a renderizado en DOM
- **Focus trap error:** Log error, permitir navegación normal
- **Scroll lock error:** Log error, permitir scroll

### Tooltip/Popover Error Handling

- **Positioning error:** Fallback a posición default
- **Portal error:** Fallback a renderizado en DOM
- **Content error:** Mostrar contenido vacío

### Chart Error Handling

- **Invalid data:** Mostrar "Invalid data", log error
- **Rendering error:** Mostrar "Chart error", log error
- **Resize error:** Log error, mantener tamaño anterior

## Testing Strategy

### Unit Testing Approach

**Cobertura mínima:** >85% por componente

**Categorías de tests:**
1. **Render tests:** Verificar que el componente se renderiza correctamente
2. **Interaction tests:** Verificar que el componente responde a interacciones
3. **State tests:** Verificar que el estado se actualiza correctamente
4. **Edge case tests:** Verificar comportamiento en casos extremos
5. **Accessibility tests:** Verificar WCAG 2.1 AA compliance
6. **Integration tests:** Verificar integración con otros componentes

**Ejemplo - DataTable:**
```typescript
describe('DataTable', () => {
  it('renders table with data', () => {
    render(<DataTable data={mockData} columns={mockColumns} />);
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('sorts column on header click', () => {
    render(<DataTable data={mockData} columns={mockColumns} sortable />);
    fireEvent.click(screen.getByText('Name'));
    expect(screen.getByRole('table')).toHaveAttribute('data-sort', 'asc');
  });

  it('filters rows on input change', () => {
    render(<DataTable data={mockData} columns={mockColumns} filterable />);
    fireEvent.change(screen.getByPlaceholderText('Filter...'), { target: { value: 'test' } });
    expect(screen.getAllByRole('row')).toHaveLength(2); // Header + 1 filtered row
  });

  it('has accessible table structure', () => {
    render(<DataTable data={mockData} columns={mockColumns} />);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader')).toHaveLength(mockColumns.length);
  });
});
```

### Property-Based Testing Approach

**Librería:** fast-check (Vitest)

**Configuración:** Mínimo 100 iteraciones por test

**Patrón:** Generar datos aleatorios, ejecutar operación, verificar propiedad

**Ejemplo - DatePicker Range Validity:**
```typescript
describe('DatePicker - Property Tests', () => {
  it('range end date >= start date', () => {
    fc.assert(
      fc.property(
        fc.date(),
        fc.date(),
        (startDate, endDate) => {
          const { result } = renderHook(() => useDatePicker({
            mode: 'range',
            value: [startDate, endDate],
          }));
          
          const [start, end] = result.current.value;
          expect(end.getTime()).toBeGreaterThanOrEqual(start.getTime());
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Storybook Stories

**Mínimo 5 stories por componente:**
1. **Default:** Variante por defecto
2. **Variants:** Diferentes variantes (size, color, etc.)
3. **States:** Estados (hover, active, disabled, error, loading)
4. **Themes:** Comparación de temas (Default, Fintech, Healthcare)
5. **Responsive:** Comportamiento en mobile, tablet, desktop

**Ejemplo - DataTable Stories:**
```typescript
export default {
  title: 'DataTable',
  component: DataTable,
} as Meta<typeof DataTable>;

export const Default: StoryObj<typeof DataTable> = {
  args: {
    data: mockData,
    columns: mockColumns,
  },
};

export const Sortable: StoryObj<typeof DataTable> = {
  args: {
    data: mockData,
    columns: mockColumns,
    sortable: true,
  },
};

export const WithPagination: StoryObj<typeof DataTable> = {
  args: {
    data: mockData,
    columns: mockColumns,
    pagination: true,
    pageSize: 10,
  },
};

export const Selectable: StoryObj<typeof DataTable> = {
  args: {
    data: mockData,
    columns: mockColumns,
    selectable: true,
  },
};

export const LargeDataset: StoryObj<typeof DataTable> = {
  args: {
    data: generateMockData(1000),
    columns: mockColumns,
    pagination: true,
    pageSize: 50,
  },
};
```

### Accessibility Testing

**Herramientas:**
- axe-core (automated)
- Manual testing con screen reader (NVDA, JAWS)
- Keyboard navigation testing
- Color contrast verification

**Checklist:**
- [ ] role attributes correctos
- [ ] aria-label/aria-describedby presentes
- [ ] Keyboard navigation completa
- [ ] Focus visible en todos los elementos
- [ ] Color contrast WCAG AA (4.5:1)
- [ ] Screen reader friendly
- [ ] prefers-reduced-motion respetado

## Performance Optimizations

### DataTable Performance

- **Virtualization:** @tanstack/react-virtual con overscan: 5
- **Memoization:** React.memo para rows, useMemo para data filtrado
- **Callbacks:** useCallback para handlers
- **Lazy loading:** Code splitting para componentes pesados

### DatePicker Performance

- **Lazy rendering:** Meses no visibles no se renderizan
- **Memoization:** useMemo para días del mes
- **Debounce:** Input manual con debounce 300ms

### Autocomplete Performance

- **Debounce:** Async search con debounce 300ms
- **Memoization:** useMemo para opciones filtradas
- **Virtualization:** Dropdown con >100 opciones

### Form Performance

- **Debounce:** Validación async con debounce
- **Memoization:** useMemo para errores validados
- **Lazy validation:** Validar solo campos touched

### Chart Performance

- **Lazy loading:** Code splitting de recharts
- **Memoization:** useMemo para datos procesados
- **requestAnimationFrame:** Animaciones suaves

## Integración con Fases 1-2

### Componentes Reutilizados

- **Button:** En DataTable (pagination), Form (submit), Stepper (navigation)
- **Input:** En DataTable (filtering), Form (fields), Autocomplete (base)
- **Select:** En Form (fields), DataTable (column selection)
- **Checkbox/Radio/Switch:** En Form (fields), DataTable (selection)
- **Badge:** En DataTable (cell rendering), Form (field status)
- **Alert:** En Form (error summary), DataTable (empty state)
- **Toast:** En Form (submit feedback), DataTable (action feedback)
- **Modal:** En Form (confirmation), DataTable (detail view)
- **Card:** En DataTable (mobile view), Form (sections)
- **Tabs:** En Form (multi-step), DataTable (column groups)
- **Accordion:** En Form (sections), DataTable (detail rows)

### Theming Consistency

- Todos los componentes usan ThemeProvider
- CSS variables consistentes con Fases 1-2
- Soporte para temas: Default, Fintech, Healthcare
- Dark mode automático

### Accesibilidad Consistency

- WCAG 2.1 AA en todos los componentes
- Keyboard navigation completa
- ARIA attributes estándar
- Screen reader friendly

## Conclusión

El diseño de Fase 3 mantiene consistencia con Fases 1-2 mientras introduce patrones avanzados (virtualization, compound components, positioning inteligente) necesarios para componentes enterprise. La arquitectura es escalable, accesible y performante.
