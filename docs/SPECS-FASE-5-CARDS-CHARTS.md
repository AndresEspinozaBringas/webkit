<!--
Ruta: docs/SPECS-FASE-5-CARDS-CHARTS.md
Especificaciones técnicas - Fase 5: Cards Especializadas & Gráficos Avanzados
-->

# Especificaciones Técnicas - Fase 5: Cards & Gráficos Avanzados

**Proyecto:** @oopart.cl/ui-componentes  
**Versión:** 2.0.0  
**Timeline:** Semanas 12-14 (post-Fase 4)  
**Objetivo:** Componentes visuales de alto impacto para dashboards y analytics

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Design](#design)
3. [Tasks](#tasks)

---

## Requirements

### 1.1 Overview

Implementar 16 componentes especializados enfocados en visualización de datos y presentación de información. Estos componentes son fundamentales para dashboards, analytics y aplicaciones data-driven.

**Pre-requisitos:** 
- Fase 1-4 completadas
- Recharts ya instalado (de Fase 3)

### 1.2 Functional Requirements - Cards Especializadas

#### FR-039: StatCard Component

**Descripción:** Card especializada para mostrar métricas con trends y mini-charts.

**Casos de uso:**
- UC-184: Usuario ve métrica principal con número grande
- UC-185: Usuario ve trend indicator (+12.6% o -8.3%)
- UC-186: Usuario ve mini chart (sparkline) de tendencia
- UC-187: Usuario ve comparación vs periodo anterior
- UC-188: Usuario hace click en card para ver detalles

**Criterios de aceptación:**
- ✅ Estructura: Icon/Color + Title + Value + Trend + MiniChart
- ✅ Value: Número grande con formato (1.2K, 1.2M)
- ✅ Trend: Porcentaje con arrow up/down y color (green/red)
- ✅ Mini chart: Sparkline opcional (line o bar)
- ✅ Comparison: "vs last month" text
- ✅ Colors: Background y border por tipo (success, warning, error, info)
- ✅ Clickable: onClick para drill-down
- ✅ Loading state: Skeleton
- ✅ Animaciones: CountUp en value, trend arrow bounce
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-040: AnalyticsCard Component

**Descripción:** Card compleja con múltiples métricas y visualización integrada.

**Casos de uso:**
- UC-189: Usuario ve card con título y chart principal
- UC-190: Usuario ve múltiples sub-metrics (Sessions, Leads, Conversions)
- UC-191: Usuario ve ilustración decorativa
- UC-192: Usuario interactúa con chart integrado
- UC-193: Usuario cambia periodo (Last 7 days, Last month)

**Criterios de aceptación:**
- ✅ Estructura: Header + Chart/Illustration + Metrics Grid + Footer
- ✅ Header: Title + Subtitle + Actions (dropdown filter)
- ✅ Chart: Integración de LineChart, BarChart, o AreaChart
- ✅ Metrics: Grid de 2-4 métricas (label + value + trend)
- ✅ Illustration: Imagen decorativa opcional
- ✅ Footer: Optional CTA o link
- ✅ Responsive: Stack en mobile
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-041: InfoCard Component

**Descripción:** Card simple con icono, título, descripción y acción.

**Casos de uso:**
- UC-194: Usuario ve card informativa con icono
- UC-195: Usuario lee descripción breve
- UC-196: Usuario hace click en botón de acción
- UC-197: Usuario ve card en grid layout (3-4 cols)

**Criterios de aceptación:**
- ✅ Estructura: Icon + Title + Description + Action
- ✅ Icon: Grande, colorido, con background suave
- ✅ Title: Bold, prominente
- ✅ Description: 2-3 líneas, secundario
- ✅ Action: Button o Link
- ✅ Variants: default, outlined, elevated
- ✅ Hover effect: Elevate shadow
- ✅ Tests >70% cobertura
- ✅ Storybook stories documentados

---

#### FR-042: ActionCard Component

**Descripción:** Card con múltiples acciones en footer.

**Casos de uso:**
- UC-198: Usuario ve card con contenido y acciones
- UC-199: Usuario ejecuta acción primaria
- UC-200: Usuario ejecuta acción secundaria
- UC-201: Usuario ve menú de más opciones (3 dots)

**Criterios de aceptación:**
- ✅ Estructura: Header + Body + Footer (actions)
- ✅ Header: Title + Subtitle + Menu dropdown
- ✅ Body: Flexible content slot
- ✅ Footer: Primary + Secondary buttons, aligned right
- ✅ Menu: Dropdown con opciones (Edit, Delete, Share)
- ✅ States: Loading, disabled
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-043: ImageCard Component

**Descripción:** Card con imagen destacada (product card, article card).

**Casos de uso:**
- UC-202: Usuario ve card de producto con imagen
- UC-203: Usuario ve badge sobre imagen (Sale, New)
- UC-204: Usuario hace hover y ve overlay con acciones
- UC-205: Usuario ve precio y rating
- UC-206: Usuario agrega a carrito desde card

**Criterios de aceptación:**
- ✅ Estructura: Image + Badge + Content + Actions
- ✅ Image: Cover, maintain aspect ratio
- ✅ Badge: Positioned absolute sobre imagen
- ✅ Overlay: Aparece en hover con acciones
- ✅ Content: Title + Description + Metadata (price, rating)
- ✅ Actions: Botones en footer o overlay
- ✅ Aspect ratios: 1:1, 4:3, 16:9
- ✅ Lazy loading: Imagen
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-044: HorizontalCard Component

**Descripción:** Card con layout horizontal (imagen + contenido lado a lado).

**Casos de uso:**
- UC-207: Usuario ve lista de items en cards horizontales
- UC-208: Usuario ve imagen thumbnail a la izquierda
- UC-209: Usuario ve acciones alineadas a la derecha
- UC-210: Usuario ve card responsive (stack en mobile)

**Criterios de aceptación:**
- ✅ Layout: Flex row (imagen + contenido + acciones)
- ✅ Image: Fixed width, cover
- ✅ Content: Flex grow, title + description
- ✅ Actions: Alineados verticalmente a la derecha
- ✅ Variants: image-left, image-right
- ✅ Responsive: Stack en mobile (<768px)
- ✅ Hover: Whole card clickeable
- ✅ Tests >70% cobertura
- ✅ Storybook stories documentados

---

### 1.3 Functional Requirements - Gráficos Avanzados

**Nota:** Todos los charts extienden los básicos de Fase 3 (recharts) con customización avanzada y theming.

#### FR-045: DonutChart Component

**Descripción:** Gráfico circular con centro vacío, ideal para porcentajes.

**Casos de uso:**
- UC-211: Usuario ve distribución porcentual con donut
- UC-212: Usuario ve valor total en centro del donut
- UC-213: Usuario hace hover y ve tooltip con detalle
- UC-214: Usuario ve leyenda con colores

**Criterios de aceptación:**
- ✅ Data: Array de { name, value }
- ✅ Center label: Número total o texto custom
- ✅ Colors: Automáticos desde tema o custom array
- ✅ Legend: Configurable (top, bottom, right, none)
- ✅ Tooltip: Con porcentaje y valor
- ✅ Animations: Fade in al cargar
- ✅ Responsive: Adapta tamaño a container
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-046: AreaChart Component (mejorado)

**Descripción:** Gráfico de área con gradiente y múltiples series.

**Casos de uso:**
- UC-215: Usuario ve tendencia temporal con área rellena
- UC-216: Usuario ve múltiples series apiladas (stacked)
- UC-217: Usuario ve gradiente en área
- UC-218: Usuario ve grid y ejes customizados

**Criterios de aceptación:**
- ✅ Data: Array de objetos con múltiples keys
- ✅ Series: Múltiples áreas simultáneas
- ✅ Gradient: Linear gradient fill
- ✅ Stacked: Opción para áreas apiladas
- ✅ Grid: Customizable (lines, color)
- ✅ Axes: Labels, format, hide/show
- ✅ Tooltip: Multi-series
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-047: RadarChart Component

**Descripción:** Gráfico radial multi-eje para comparaciones.

**Casos de uso:**
- UC-219: Usuario compara múltiples métricas (Skills radar)
- UC-220: Usuario ve comparación entre entidades (Product A vs B)
- UC-221: Usuario ve rating en múltiples dimensiones

**Criterios de aceptación:**
- ✅ Data: Array de { subject, value1, value2, ... }
- ✅ Axes: Múltiples ejes radiales (3-8)
- ✅ Series: Múltiples polígonos superpuestos
- ✅ Grid: Círculos concéntricos
- ✅ Legend: Para identificar series
- ✅ Tooltip: On hover sobre puntos
- ✅ Colors: Transparencia para overlapping
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-048: GaugeChart Component

**Descripción:** Indicador tipo velocímetro (semi-círculo).

**Casos de uso:**
- UC-222: Usuario ve progreso como velocímetro
- UC-223: Usuario ve zonas de color (verde, amarillo, rojo)
- UC-224: Usuario ve aguja apuntando a valor actual
- UC-225: Usuario ve porcentaje en centro

**Criterios de aceptación:**
- ✅ Value: 0-100 o rango custom
- ✅ Ranges: Zonas de color (0-30 red, 30-70 yellow, 70-100 green)
- ✅ Needle: Animada a posición correcta
- ✅ Center label: Valor o porcentaje
- ✅ Variants: semi-circle, three-quarters, full-circle
- ✅ Thresholds: Marcadores visuales
- ✅ Animation: Spring effect al cambiar valor
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-049: Heatmap Component

**Descripción:** Mapa de calor con grid de colores por intensidad.

**Casos de uso:**
- UC-226: Usuario ve actividad por día/hora (GitHub-style)
- UC-227: Usuario ve correlación entre variables
- UC-228: Usuario hace hover y ve valor exacto
- UC-229: Usuario ve escala de colores (legend)

**Criterios de aceptación:**
- ✅ Data: Matrix 2D o array de { x, y, value }
- ✅ Grid: Celdas con color por intensidad
- ✅ Color scale: Configurable (blues, greens, reds, custom)
- ✅ Tooltip: Muestra x, y, value
- ✅ Legend: Escala de colores
- ✅ Labels: Ejes X e Y
- ✅ Cell size: Configurable
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-050: Sparkline Component

**Descripción:** Mini gráficos inline sin ejes (solo tendencia).

**Casos de uso:**
- UC-230: Usuario ve mini chart en tabla (columna)
- UC-231: Usuario ve tendencia inline en texto
- UC-232: Usuario ve sparkline en StatCard
- UC-233: Usuario ve múltiples sparklines en grid

**Criterios de aceptación:**
- ✅ Types: line, bar, area
- ✅ Data: Array simple de números
- ✅ Size: Small (20-50px height)
- ✅ Colors: Single color
- ✅ No axes: Solo la forma del gráfico
- ✅ Optional tooltip: Solo valor al hover
- ✅ Responsive: Width 100% de container
- ✅ Inline: display inline-block
- ✅ Tests >70% cobertura
- ✅ Storybook stories documentados

---

#### FR-051: MixedChart Component

**Descripción:** Combina múltiples tipos de gráficos (line + bar).

**Casos de uso:**
- UC-234: Usuario ve barras + línea en mismo chart
- UC-235: Usuario compara dos métricas diferentes (sales bars + trend line)
- UC-236: Usuario ve dual Y-axis (diferentes escalas)
- UC-237: Usuario interactúa con ambos tipos

**Criterios de aceptación:**
- ✅ Types: Combinaciones de Line, Bar, Area
- ✅ Data: Shared X-axis, múltiples Y series
- ✅ Dual Y-axis: Left y right con diferentes escalas
- ✅ Legend: Indica tipo de cada serie
- ✅ Tooltip: Multi-series
- ✅ Sync: Hover sincronizado
- ✅ Colors: Diferenciados por serie
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

### 1.4 Functional Requirements - Visualización

#### FR-052: Carousel Component

**Descripción:** Slider de contenido con navegación.

**Casos de uso:**
- UC-238: Usuario navega slides con arrows
- UC-239: Usuario ve dots indicator
- UC-240: Usuario navega con swipe (touch)
- UC-241: Usuario ve autoplay con intervalo
- UC-242: Usuario pausa en hover

**Criterios de aceptación:**
- ✅ Items: Array de React nodes
- ✅ Navigation: Arrows prev/next
- ✅ Indicators: Dots activos
- ✅ Autoplay: Configurable con intervalo
- ✅ Pause on hover: Stop autoplay
- ✅ Touch: Swipe gestures (mobile)
- ✅ Loop: Infinite loop o stop al final
- ✅ Transitions: Slide, fade, scale
- ✅ Responsive: Items per view configurable
- ✅ Accesibilidad: Keyboard arrows, aria-roledescription
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-053: Treeview Component

**Descripción:** Vista jerárquica expandible con nodos colapsables.

**Casos de uso:**
- UC-243: Usuario expande/colapsa nodos
- UC-244: Usuario ve checkboxes para selección múltiple
- UC-245: Usuario ve iconos por tipo de nodo
- UC-246: Usuario busca en árbol
- UC-247: Usuario ve lazy loading de nodos

**Criterios de aceptación:**
- ✅ Data: Estructura recursiva { label, children[], ... }
- ✅ Expand/collapse: Click en icon/label
- ✅ Checkboxes: Selección con propagación (parent/children)
- ✅ Icons: Custom por nodo (folder, file, etc.)
- ✅ Search: Filter nodes por texto
- ✅ Lazy loading: Callback para cargar children
- ✅ Drag & drop: Opcional, reordenar nodos
- ✅ Keyboard: Arrow keys para navegar
- ✅ Accesibilidad: role="tree", role="treeitem"
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-054: Search/Command Palette Component

**Descripción:** Búsqueda global tipo Spotlight/Command+K.

**Casos de uso:**
- UC-248: Usuario abre con Ctrl+K o Cmd+K
- UC-249: Usuario busca y ve resultados filtrados
- UC-250: Usuario navega resultados con teclado
- UC-251: Usuario ejecuta comando/navega
- UC-252: Usuario ve resultados categorizados

**Criterios de aceptación:**
- ✅ Trigger: Keyboard shortcut (Ctrl/Cmd + K)
- ✅ Modal: Full screen overlay con input
- ✅ Search: Fuzzy search en items
- ✅ Results: Lista filtrada con highlights
- ✅ Categories: Grupos de resultados (Pages, Commands, Files)
- ✅ Navigation: Arrow keys + Enter
- ✅ Icons: Por resultado
- ✅ Recent: Historial de búsquedas
- ✅ Actions: Callbacks por item
- ✅ Empty state: Mensaje cuando no hay resultados
- ✅ Accesibilidad: role="combobox", aria-autocomplete
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

### 1.5 Non-Functional Requirements

#### NFR-017: Performance - Charts
- Lazy load: Charts solo cuando visible (IntersectionObserver)
- Throttle: Resize events
- Memoization: Data transformations
- Virtualization: Para grandes datasets (>1000 points)

#### NFR-018: Responsive - Cards
- Grid breakpoints: 1 col (mobile), 2 cols (tablet), 3-4 cols (desktop)
- Stack: Horizontal cards a vertical en mobile
- Font scaling: Responsive typography

#### NFR-019: Theming - Charts
- Colors: Auto-extraer de tema actual
- Dark mode: Ajustar colores de grid/axes
- Customization: Override por props

#### NFR-020: Accessibility - All
- Chart alt text: Describir datos
- Keyboard: Navegación completa en Carousel, Treeview
- Screen reader: Anunciar cambios de datos

---

## Design

### 2.1 Component APIs

#### StatCard API

```tsx
interface StatCardProps {
  // Content
  title: string;
  value: number | string;
  
  // Trend
  trend?: {
    value: number; // Porcentaje
    direction: 'up' | 'down';
    label?: string; // "vs last month"
  };
  
  // Visualization
  chart?: {
    type: 'line' | 'bar';
    data: number[];
  };
  
  // Styling
  icon?: React.ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  
  // Behavior
  onClick?: () => void;
  loading?: boolean;
  
  // Format
  valueFormatter?: (value: number) => string;
  
  className?: string;
}
```

**Uso:**
```tsx
<StatCard
  title="Total Revenue"
  value={48650}
  valueFormatter={(v) => `$${(v/1000).toFixed(1)}K`}
  trend={{
    value: 12.6,
    direction: 'up',
    label: 'vs last month'
  }}
  chart={{
    type: 'line',
    data: [20, 30, 25, 40, 35, 50, 48]
  }}
  color="success"
  icon={<DollarIcon />}
/>
```

---

#### AnalyticsCard API

```tsx
interface Metric {
  label: string;
  value: number | string;
  trend?: number;
  icon?: React.ReactNode;
}

interface AnalyticsCardProps {
  // Header
  title: string;
  subtitle?: string;
  
  // Main visualization
  chart?: {
    type: 'line' | 'bar' | 'area';
    data: any[];
    dataKeys: string[];
  };
  illustration?: string; // Image URL
  
  // Metrics grid
  metrics?: Metric[];
  
  // Actions
  actions?: React.ReactNode; // Dropdown, buttons
  footer?: React.ReactNode; // CTA
  
  // Behavior
  onPeriodChange?: (period: string) => void;
  
  className?: string;
}
```

**Uso:**
```tsx
<AnalyticsCard
  title="Website Analytics"
  subtitle="Total 28.5% Conversion Rate"
  chart={{
    type: 'area',
    data: analyticsData,
    dataKeys: ['sessions', 'conversions']
  }}
  metrics={[
    { label: 'Sessions', value: '1.2k', trend: 28, icon: <UsersIcon /> },
    { label: 'Leads', value: '3.1k', trend: 12 },
  ]}
  actions={<PeriodSelector />}
/>
```

---

#### ImageCard API

```tsx
interface ImageCardProps {
  // Image
  image: string;
  imageAlt: string;
  aspectRatio?: '1:1' | '4:3' | '16:9';
  
  // Badge
  badge?: {
    text: string;
    color: string;
  };
  
  // Content
  title: string;
  description?: string;
  metadata?: React.ReactNode; // Price, rating, etc.
  
  // Actions
  actions?: React.ReactNode;
  overlay?: boolean; // Show actions on hover
  
  // Behavior
  onClick?: () => void;
  href?: string;
  
  className?: string;
}
```

**Uso:**
```tsx
<ImageCard
  image="/product.jpg"
  imageAlt="Product"
  aspectRatio="4:3"
  badge={{ text: 'Sale', color: 'error' }}
  title="Product Name"
  description="Short description"
  metadata={
    <>
      <span>$99.99</span>
      <Rating value={4.5} />
    </>
  }
  actions={
    <Button size="sm" fullWidth>Add to Cart</Button>
  }
  overlay
/>
```

---

#### DonutChart API

```tsx
interface DonutChartProps {
  // Data
  data: Array<{ name: string; value: number }>;
  
  // Styling
  colors?: string[]; // Custom colors
  innerRadius?: number; // Percentage 0-100
  outerRadius?: number;
  
  // Center label
  centerLabel?: string | number;
  centerSubLabel?: string;
  
  // Legend
  legend?: boolean;
  legendPosition?: 'top' | 'bottom' | 'right';
  
  // Interaction
  onSegmentClick?: (data: any) => void;
  
  // Formatting
  valueFormatter?: (value: number) => string;
  
  // Size
  height?: number;
  
  className?: string;
}
```

**Uso:**
```tsx
<DonutChart
  data={[
    { name: 'Desktop', value: 45 },
    { name: 'Mobile', value: 35 },
    { name: 'Tablet', value: 20 },
  ]}
  centerLabel="100"
  centerSubLabel="Total Devices"
  legend
  legendPosition="bottom"
  height={300}
/>
```

---

#### GaugeChart API

```tsx
interface Range {
  min: number;
  max: number;
  color: string;
  label?: string;
}

interface GaugeChartProps {
  // Value
  value: number;
  min?: number;
  max?: number;
  
  // Ranges (color zones)
  ranges?: Range[];
  
  // Appearance
  variant?: 'semi-circle' | 'three-quarters' | 'full-circle';
  thickness?: number;
  
  // Label
  showValue?: boolean;
  valueFormatter?: (value: number) => string;
  label?: string;
  
  // Needle
  needleColor?: string;
  
  // Animation
  animated?: boolean;
  
  // Size
  size?: number;
  
  className?: string;
}
```

**Uso:**
```tsx
<GaugeChart
  value={75}
  min={0}
  max={100}
  ranges={[
    { min: 0, max: 30, color: 'red', label: 'Low' },
    { min: 30, max: 70, color: 'yellow', label: 'Medium' },
    { min: 70, max: 100, color: 'green', label: 'High' },
  ]}
  showValue
  label="Performance Score"
  animated
  size={200}
/>
```

---

#### Heatmap API

```tsx
interface HeatmapDataPoint {
  x: string | number;
  y: string | number;
  value: number;
}

interface HeatmapProps {
  // Data
  data: HeatmapDataPoint[];
  
  // Axes
  xLabels?: string[];
  yLabels?: string[];
  
  // Color scale
  colorScale?: 'blues' | 'greens' | 'reds' | 'custom';
  customColors?: string[]; // For 'custom' scale
  minColor?: string;
  maxColor?: string;
  
  // Cell
  cellSize?: number;
  cellGap?: number;
  
  // Legend
  showLegend?: boolean;
  
  // Interaction
  onCellClick?: (data: HeatmapDataPoint) => void;
  
  // Formatting
  valueFormatter?: (value: number) => string;
  
  className?: string;
}
```

**Uso:**
```tsx
<Heatmap
  data={[
    { x: 'Mon', y: '9am', value: 20 },
    { x: 'Mon', y: '10am', value: 45 },
    // ...more data
  ]}
  xLabels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
  yLabels={['9am', '10am', '11am', '12pm', '1pm']}
  colorScale="blues"
  cellSize={40}
  showLegend
/>
```

---

#### Sparkline API

```tsx
interface SparklineProps {
  // Data
  data: number[];
  
  // Type
  type?: 'line' | 'bar' | 'area';
  
  // Size
  width?: number | string; // Default 100%
  height?: number; // Default 40px
  
  // Styling
  color?: string;
  fillColor?: string; // For area
  
  // Interaction
  showTooltip?: boolean;
  
  className?: string;
}
```

**Uso:**
```tsx
// In table cell
<td>
  <Sparkline
    data={[10, 20, 15, 30, 25, 40, 35]}
    type="line"
    height={30}
    color="var(--color-primary-500)"
  />
</td>

// Inline in text
<span>
  Revenue trend <Sparkline data={revenueData} width={60} height={20} />
</span>
```

---

#### Carousel API

```tsx
interface CarouselProps {
  // Items
  children: React.ReactNode[]; // Slides
  
  // Display
  itemsPerView?: number; // Desktop
  itemsPerViewMobile?: number;
  gap?: number; // Spacing between items
  
  // Navigation
  showArrows?: boolean;
  showDots?: boolean;
  arrowPosition?: 'inside' | 'outside';
  
  // Autoplay
  autoplay?: boolean;
  interval?: number; // ms
  pauseOnHover?: boolean;
  
  // Behavior
  loop?: boolean;
  swipeable?: boolean; // Touch gestures
  
  // Transition
  transition?: 'slide' | 'fade' | 'scale';
  duration?: number; // ms
  
  // Events
  onChange?: (index: number) => void;
  
  className?: string;
}
```

**Uso:**
```tsx
<Carousel
  itemsPerView={3}
  itemsPerViewMobile={1}
  gap={16}
  autoplay
  interval={5000}
  pauseOnHover
  loop
  showArrows
  showDots
>
  <ImageCard {...product1} />
  <ImageCard {...product2} />
  <ImageCard {...product3} />
  <ImageCard {...product4} />
</Carousel>
```

---

#### Treeview API

```tsx
interface TreeNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: TreeNode[];
  data?: any; // Custom data
}

interface TreeviewProps {
  // Data
  data: TreeNode[];
  
  // Selection
  selectable?: boolean;
  multiSelect?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  
  // Expand/collapse
  expandedKeys?: string[];
  defaultExpandedKeys?: string[];
  onExpand?: (keys: string[]) => void;
  
  // Behavior
  checkable?: boolean; // Show checkboxes
  checkStrictly?: boolean; // No parent-child relation
  
  // Lazy load
  loadData?: (node: TreeNode) => Promise<TreeNode[]>;
  
  // Search
  searchValue?: string;
  filterNode?: (node: TreeNode, search: string) => boolean;
  
  // Icons
  expandIcon?: React.ReactNode;
  collapseIcon?: React.ReactNode;
  
  // Events
  onNodeClick?: (node: TreeNode) => void;
  
  className?: string;
}
```

**Uso:**
```tsx
<Treeview
  data={fileTree}
  checkable
  defaultExpandedKeys={['root', 'folder1']}
  onSelectionChange={setSelected}
  loadData={async (node) => {
    const children = await fetchChildren(node.id);
    return children;
  }}
  searchValue={searchQuery}
/>
```

---

#### Search/Command Palette API

```tsx
interface SearchItem {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  category?: string;
  keywords?: string[]; // For fuzzy search
  action: () => void; // Execute command or navigate
}

interface CommandPaletteProps {
  // Trigger
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  shortcut?: string; // Default 'Ctrl+K'
  
  // Items
  items: SearchItem[];
  
  // Search
  placeholder?: string;
  fuzzy?: boolean;
  maxResults?: number;
  
  // Recent
  showRecent?: boolean;
  recentItems?: SearchItem[];
  
  // Grouping
  groupByCategory?: boolean;
  
  // Empty state
  emptyMessage?: string;
  
  // Events
  onItemSelect?: (item: SearchItem) => void;
  
  className?: string;
}
```

**Uso:**
```tsx
const [open, setOpen] = useState(false);

// Trigger
useEffect(() => {
  const down = (e: KeyboardEvent) => {
    if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      setOpen(true);
    }
  };
  document.addEventListener('keydown', down);
  return () => document.removeEventListener('keydown', down);
}, []);

<CommandPalette
  open={open}
  onOpenChange={setOpen}
  items={[
    {
      id: '1',
      label: 'Dashboard',
      icon: <DashboardIcon />,
      category: 'Pages',
      action: () => router.push('/dashboard')
    },
    {
      id: '2',
      label: 'New Project',
      icon: <PlusIcon />,
      category: 'Commands',
      action: () => openNewProjectModal()
    },
  ]}
  placeholder="Type a command or search..."
  fuzzy
  groupByCategory
  showRecent
/>
```

---

### 2.2 Design Patterns

#### Composition Pattern (Cards)

```tsx
// Flexible card composition
<StatCard {...props} />

// Or build custom with Card base
<Card>
  <CardHeader>
    <Icon />
    <Title />
  </CardHeader>
  <CardBody>
    <Value />
    <Trend />
  </CardBody>
</Card>
```

#### Wrapper Pattern (Charts)

```tsx
// Charts son wrappers de recharts con theming
import { LineChart as RechartsLine } from 'recharts';

function LineChart({ data, theme, ...props }) {
  const colors = extractThemeColors(theme);
  return <RechartsLine data={data} colors={colors} {...props} />;
}
```

#### Hook Pattern (Search)

```tsx
// CommandPalette usa custom hooks
function useCommandPalette() {
  const [open, setOpen] = useState(false);
  
  useKeyboardShortcut('Ctrl+K', () => setOpen(true));
  
  return { open, setOpen };
}
```

---

### 2.3 Advanced Patterns

#### Lazy Loading (Charts)

```tsx
// Only load chart when visible
import { lazy, Suspense } from 'react';

const DonutChart = lazy(() => import('./DonutChart'));

function DashboardCard() {
  return (
    <Suspense fallback={<Skeleton height={300} />}>
      <DonutChart data={data} />
    </Suspense>
  );
}
```

#### Intersection Observer (Charts)

```tsx
// Load chart when scrolled into view
function useInView(ref) {
  const [inView, setInView] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  
  return inView;
}

// Usage
const chartRef = useRef();
const inView = useInView(chartRef);

return (
  <div ref={chartRef}>
    {inView && <DonutChart data={data} />}
  </div>
);
```

#### Theming (Charts)

```tsx
// Extract colors from current theme
function useChartColors() {
  const { theme } = useTheme();
  
  return {
    primary: getCSSVariable('--color-primary-500'),
    success: getCSSVariable('--color-success-500'),
    warning: getCSSVariable('--color-warning-500'),
    error: getCSSVariable('--color-error-500'),
    info: getCSSVariable('--color-info-500'),
  };
}

// Usage in chart
const colors = useChartColors();
<DonutChart data={data} colors={[colors.primary, colors.success]} />
```

---

### 2.4 Animation Guidelines

**CountUp Animation (StatCard):**
```tsx
function useCountUp(end: number, duration = 1000) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [end, duration]);
  
  return count;
}
```

**Carousel Transitions:**
```css
.carousel-slide {
  transition: transform 300ms ease-out;
}

.carousel-fade .item {
  opacity: 0;
  transition: opacity 300ms ease-in-out;
}

.carousel-fade .item.active {
  opacity: 1;
}
```

---

## Tasks

### 3.1 Pre-requisitos

- [ ] Fases 1-4 completadas
- [ ] Recharts instalado (de Fase 3)
- [ ] v1.5.0 estable

---

### 3.2 Task List - StatCard

**Estimación:** 3-4 horas

#### TASK-STC-001: Generar estructura
```bash
pnpm create:comp StatCard
```

#### TASK-STC-002: Implementar componente

**Prompt para Claude:**
```
Implementa StatCard:

Props: title, value, trend (value, direction, label), chart (type, data), icon, color, onClick, loading, valueFormatter

Features:
- Layout: Icon + Title arriba, Value grande centro, Trend + Chart abajo
- CountUp animation en value
- Trend arrow animado (bounce)
- Mini Sparkline opcional
- Color variants: background suave + border

Funcionalidades:
- valueFormatter: $1.2K, 1.2M format
- Trend: Green si up, red si down
- Loading: Skeleton state
- Clickeable: Hover effect si onClick

Estilos:
- Padding generoso
- Icon en círculo con background
- Value font-size-3xl
- Trend con arrow icon
```

#### TASK-STC-003: Estilos + Tests + Stories + Export

---

### 3.3 Task List - Analytics Card

**Estimación:** 4-5 horas

#### TASK-ANA-001: Generar estructura
```bash
pnpm create:comp AnalyticsCard
```

#### TASK-ANA-002: Implementar componente

**Prompt para Claude:**
```
Implementa AnalyticsCard compleja:

Props: title, subtitle, chart (type, data, dataKeys), illustration, metrics (array), actions, footer

Layout:
- Header: Title + Subtitle + Actions (right aligned)
- Main: Chart o Illustration (large, centered)
- Metrics: Grid 2x2 con mini stats
- Footer: CTA opcional

Integración:
- Importar LineChart/BarChart/AreaChart de fase 3
- Renderizar según chart.type
- Metrics con Trend indicators

Responsive:
- Desktop: 2x2 metrics grid
- Mobile: 1 col stack
```

#### TASK-ANA-003: Estilos + Tests + Stories + Export

---

### 3.4 Task List - Info/Action/Image/Horizontal Cards

**Estimación:** 6-8 horas (4 componentes similares)

#### TASK-CRD-001: Implementar InfoCard

**Prompt para Claude:**
```
InfoCard simple:

Props: icon, title, description, action

Layout vertical centrado:
- Icon grande (48-64px) con background circular
- Title bold
- Description 2-3 lines
- Action button abajo

Hover: Elevate shadow
```

#### TASK-CRD-002: Implementar ActionCard

**Prompt para Claude:**
```
ActionCard con footer:

Props: header (title, subtitle, menu), body (slot), footer (actions)

Header con dropdown menu (3 dots)
Footer con primary + secondary buttons
```

#### TASK-CRD-003: Implementar ImageCard

**Prompt para Claude:**
```
ImageCard para productos:

Props: image, imageAlt, aspectRatio, badge, title, description, metadata, actions, overlay

Features:
- Image con object-fit: cover
- Badge absolute sobre imagen
- Overlay con actions en hover
- Aspect ratios: 1:1, 4:3, 16:9
```

#### TASK-CRD-004: Implementar HorizontalCard

**Prompt para Claude:**
```
HorizontalCard layout:

Props: image, content, actions, imagePosition (left/right)

Flex row:
- Image fixed width (100-150px)
- Content flex grow
- Actions aligned right

Responsive: Stack en mobile
```

#### TASK-CRD-005: Estilos + Tests + Stories + Export (todos)

---

### 3.5 Task List - DonutChart

**Estimación:** 3-4 horas

#### TASK-DNT-001: Generar estructura
```bash
pnpm create:comp DonutChart
```

#### TASK-DNT-002: Implementar componente

**Prompt para Claude:**
```
DonutChart usando Recharts PieChart:

Props: data, colors, innerRadius, centerLabel, centerSubLabel, legend, legendPosition

Implementación:
- Usar <PieChart> con <Pie> de recharts
- innerRadius para crear donut effect (50-70%)
- Center label con position absolute
- Colors desde theme si no custom
- Legend usando recharts Legend component

Theming:
- Extraer colors del tema con useChartColors()
- Dark mode: Ajustar grid color
```

#### TASK-DNT-003: Estilos + Tests + Stories + Export

---

### 3.6 Task List - Area Chart (Mejorado)

**Estimación:** 3 horas

#### TASK-ARE-001: Mejorar AreaChart existente

**Prompt para Claude:**
```
Mejora el AreaChart de Fase 3:

Nuevas features:
- Gradient fill con <defs><linearGradient>
- Stacked mode: múltiples áreas apiladas
- Brush component para zoom
- Multi-line tooltip

Gradient:
<defs>
  <linearGradient id="color1" x1="0" y1="0" x2="0" y2="1">
    <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
    <stop offset="95%" stopColor={color} stopOpacity={0}/>
  </linearGradient>
</defs>

Stacked:
- stackId="1" en todos los Area si stacked=true
```

#### TASK-ARE-002: Tests + Stories + Update docs

---

### 3.7 Task List - Radar/Gauge Charts

**Estimación:** 5-6 horas

#### TASK-RDR-001: Implementar RadarChart

**Prompt para Claude:**
```
RadarChart usando recharts:

Props: data, metrics (array de nombres de ejes), series (array para múltiples radars), colors

Data format:
[
  { metric: 'Speed', value: 80, target: 90 },
  { metric: 'Power', value: 75, target: 85 },
  ...
]

Multiple series:
- Overlaid radars con opacidad
- Cada serie con color diferente
```

#### TASK-GAU-001: Implementar GaugeChart

**Prompt para Claude:**
```
GaugeChart con SVG custom (NO usar recharts):

Implementar con arc SVG:
- Calcular arcs con d3-shape o math manual
- Ranges como paths con diferentes colores
- Needle como path rotado

Needle animation:
- Transform rotate desde 0 a ángulo final
- Transition con spring (react-spring)

Sizes:
- sm: 120px, md: 180px, lg: 240px
```

#### TASK-RDR-002 / TASK-GAU-002: Tests + Stories + Export

---

### 3.8 Task List - Heatmap/Sparkline

**Estimación:** 5-6 horas

#### TASK-HMP-001: Implementar Heatmap

**Prompt para Claude:**
```
Heatmap component:

Props: data (array de {x, y, value}), matrix (2D array), colorScale, cellSize, cellGap, showLegend, tooltip

Rendering:
- SVG rects en grid
- Color según value (escala linear)
- Cell hover: Stroke + tooltip

Color scale:
- Usar d3-scale-chromatic o implementar linear interpolation
- Por ejemplo: value 0→100 = color1→color2

Tooltip:
- Portal con coordenadas del mouse
- Mostrar x, y, value
```

#### TASK-SPK-001: Implementar Sparkline

**Prompt para Claude:**
```
Sparkline minimalista:

Props: data, type (line/bar/area), width, height, color, showMinMax, tooltip

Line:
- SVG path con data points
- Sin axes, sin grid
- Stroke width: 2px

Bar:
- SVG rects muy delgados
- Gap: 1-2px

Min/Max:
- Círculos en puntos min y max
- Color: red (min), green (max)

Performance:
- useMemo para path calculation
- No animations (es mini chart)
```

#### TASK-HMP-002 / TASK-SPK-002: Tests + Stories + Export

---

### 3.9 Task List - Mixed Chart

**Estimación:** 3-4 horas

#### TASK-MIX-001: Implementar MixedChart

**Prompt para Claude:**
```
MixedChart usando recharts ComposedChart:

Props: series (array con type por serie), data, dualAxis, colors

Series format:
[
  { name: 'Revenue', type: 'bar', dataKey: 'revenue', yAxisId: 'left' },
  { name: 'Trend', type: 'line', dataKey: 'trend', yAxisId: 'right' },
]

Dual Y-axis:
- YAxis orientation="left"
- YAxis orientation="right"
- Cada serie usa yAxisId correspondiente

Leyenda:
- Custom con indicador de tipo (línea/barra/área)
```

#### TASK-MIX-002: Tests + Stories + Export

---

### 3.10 Task List - Carousel

**Estimación:** 5-6 horas

#### TASK-CAR-001: Generar estructura
```bash
pnpm create:comp Carousel
```

#### TASK-CAR-002: Implementar componente

**Prompt para Claude:**
```
Implementa Carousel completo:

Props: children, showArrows, showDots, autoplay, interval, pauseOnHover, loop, swipeable, itemsPerView, gap, transition

Core logic:
- useState para currentIndex
- useEffect para autoplay con setInterval
- Calcular translateX basado en currentIndex e itemsPerView

Swipe:
- useTouch hook con touchStart, touchMove, touchEnd
- Threshold: 50px para trigger slide change

Animation:
- CSS transition: transform 300ms ease-out
- Clases: sliding, slide-next, slide-prev

Responsive itemsPerView:
- useBreakpoint hook
- Recalcular items visibles en resize
```

#### TASK-CAR-003: Estilos + Tests + Stories + Export

---

### 3.11 Task List - Treeview

**Estimación:** 6-7 horas

#### TASK-TRV-001: Generar estructura
```bash
pnpm create:comp Treeview
```

#### TASK-TRV-002: Implementar componente

**Prompt para Claude:**
```
Implementa Treeview recursivo:

Props: data, selectable, multiSelect, selectedKeys, checkable, checkedKeys, defaultExpandedKeys, onExpand, loadData, searchValue

Componentes:
- Treeview: Container con context
- TreeNode: Recursivo para renderizar nodo + children

State management:
- useState para expandedKeys
- useState para selectedKeys (si uncontrolled)

Checkbox logic:
- Parent checked → todos children checked
- Algunos children checked → parent indeterminate
- Calcular recursivamente

Lazy loading:
- onExpand trigger loadData()
- Mostrar spinner mientras carga

Search:
- Filtrar nodes recursivamente
- Auto-expand matches
```

#### TASK-TRV-003: Estilos + Tests + Stories + Export

---

### 3.12 Task List - Command Palette

**Estimación:** 6-7 horas

#### TASK-CMD-001: Generar estructura
```bash
pnpm create:comp CommandPalette
```

#### TASK-CMD-002: Implementar componente

**Prompt para Claude:**
```
Implementa Command Palette:

Props: open, onOpenChange, items, placeholder, searchValue, categories, showRecent, recentItems, shortcut, renderItem, emptyMessage

Features críticas:
- Global keyboard listener (Ctrl/Cmd+K)
- Modal fullscreen con backdrop
- Input con autofocus
- Fuzzy search con fuse.js o custom
- Keyboard navigation (Arrow Up/Down, Enter, Esc)

Keyboard logic:
- useState para highlightedIndex
- Arrow keys cambian index
- Enter ejecuta item.onSelect
- Esc cierra

Categories:
- Agrupar items por category
- Headers de grupo

Recent:
- localStorage para persistir
- Límite de 5 items recientes
```

#### TASK-CMD-003: Estilos + Tests + Stories + Export

---

### 3.13 Final Phase 5 Tasks

#### TASK-CH5-001: Chart performance testing

```bash
# Test con dataset grande
pnpm test charts-performance
```

**Verificar:**
- [ ] Charts con >100 data points fluidos
- [ ] Tooltip no causa lag
- [ ] Resize smooth
- [ ] Memory leaks en mount/unmount

---

#### TASK-CH5-002: Carousel accessibility audit

```bash
# Usar axe DevTools
```

**Verificar:**
- [ ] Keyboard navigation completo
- [ ] ARIA labels correctos
- [ ] Focus management
- [ ] Screen reader friendly

---

#### TASK-CH5-003: Crear Dashboard ejemplo completo

**Crear página demo:**
- Grid layout con StatCards
- AnalyticsCard con charts
- DataTable con sparklines
- Carousel de ImageCards

---

#### TASK-CH5-004: Actualizar documentación

**Archivos:**
- `README.md`: Agregar Fase 5 componentes
- `CHANGELOG.md`: v2.0.0 release notes
- `docs/CHARTS-GUIDE.md`: Guía de uso de charts
- `docs/CARDS-GUIDE.md`: Guía de cards especializadas

---

#### TASK-CH5-005: Preparar release

```bash
# package.json → 2.0.0
git add .
git commit -m "feat: Fase 5 - Cards especializadas & Gráficos avanzados"
git tag v2.0.0
git push origin main --tags
```

---

## 📊 Summary

### Timeline estimado

| Componente | Horas | Complejidad |
|------------|-------|-------------|
| StatCard | 3-4h | Media |
| AnalyticsCard | 4-5h | Media |
| InfoCard | 1.5h | Baja |
| ActionCard | 1.5h | Baja |
| ImageCard | 2h | Media |
| HorizontalCard | 1.5h | Baja |
| DonutChart | 3-4h | Media |
| AreaChart (mejora) | 3h | Baja |
| RadarChart | 3h | Media |
| GaugeChart | 4-5h | Alta |
| Heatmap | 3-4h | Media |
| Sparkline | 2-3h | Baja |
| MixedChart | 3-4h | Media |
| Carousel | 6-7h | Alta |
| Treeview | 6-7h | Alta |
| CommandPalette | 6-7h | Alta |
| Integration/Docs | 4-5h | - |

**Total: 53-63 horas (~7-8 días de trabajo)**

### Dependencies

```
Fase 4 Complete
    ↓
├─ Cards (pueden ir en paralelo) ──────┐
│  - StatCard (usa Sparkline)         │
│  - AnalyticsCard                     │
│  - InfoCard                          │
│  - ActionCard                        │
│  - ImageCard                         │
│  - HorizontalCard                    │
│                                       │
├─ Charts (pueden ir en paralelo) ─────┤
│  - Sparkline (primero, usado por StatCard)
│  - DonutChart                        ├─→ Integration
│  - AreaChart                         │
│  - RadarChart                        │
│  - GaugeChart                        │
│  - Heatmap                           │
│  - MixedChart                        │
│                                       │
└─ Visualización (independientes) ─────┘
   - Carousel
   - Treeview
   - CommandPalette
    ↓
  Performance Testing
    ↓
  Documentation
    ↓
  Release v2.0.0
```

### Success Metrics

- ✅ 16 componentes visuales avanzados
- ✅ >80% test coverage
- ✅ 7 tipos de charts diferentes
- ✅ 6 cards especializadas
- ✅ Bundle charts <80kb (code splitting)
- ✅ Dashboard demo completo
- ✅ Publicado como v2.0.0

---

**¿Listo para implementar Fase 5 después de completar Fases 1-4?**
