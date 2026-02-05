<!--
Ruta: docs/SPECS-FASE-4-UI-CORE-NAVEGACION.md
Especificaciones técnicas - Fase 4: UI Core & Navegación
-->

# Especificaciones Técnicas - Fase 4: UI Core & Navegación

**Proyecto:** @oopart.cl/ui-componentes  
**Versión:** 1.5.0  
**Timeline:** Semanas 9-11 (post-Fase 3)  
**Objetivo:** Componentes esenciales de UI y sistema completo de navegación

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Design](#design)
3. [Tasks](#tasks)

---

## Requirements

### 1.1 Overview

Implementar 17 componentes fundamentales que completan el design system con elementos de UI core y un sistema de navegación completo. Estos son componentes que aparecen en prácticamente todas las aplicaciones enterprise.

**Pre-requisitos:** 
- Fase 1 MVP completada ✅
- Fase 2 Intermedia completada (en progreso)
- Fase 3 Avanzada completada

### 1.2 Functional Requirements - UI Core

#### FR-022: Avatar/AvatarGroup Component

**Descripción:** Representación visual de usuarios o entidades con múltiples variantes.

**Casos de uso:**
- UC-102: Usuario ve avatar con imagen
- UC-103: Usuario ve avatar con iniciales (fallback)
- UC-104: Usuario ve grupo de avatares apilados (+3)
- UC-105: Usuario ve badge de estado (online, offline, away, busy)
- UC-106: Usuario ve avatar con borde de color por rol/tipo

**Criterios de aceptación:**
- ✅ Avatar individual: imagen, iniciales, icon fallback
- ✅ Tamaños: xs (24px), sm (32px), md (40px), lg (56px), xl (80px), 2xl (128px)
- ✅ Formas: circular, rounded, square
- ✅ Status badge: online (green), offline (gray), away (yellow), busy (red)
- ✅ Badge positioning: top-right, bottom-right, top-left, bottom-left
- ✅ AvatarGroup: Stack horizontal con overlap
- ✅ Max count: Muestra "+N" después de límite
- ✅ Border: Outline para separar avatares apilados
- ✅ Custom colors: Background + text para iniciales
- ✅ Accesibilidad: alt text, aria-label
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-023: Progress Bar Component

**Descripción:** Barra de progreso lineal con label y porcentajes.

**Casos de uso:**
- UC-107: Usuario ve progreso de carga (0-100%)
- UC-108: Usuario ve progreso indeterminado (loading)
- UC-109: Usuario ve progreso con label descriptivo
- UC-110: Usuario ve múltiples segmentos (stacked progress)
- UC-111: Usuario ve progreso con animación

**Criterios de aceptación:**
- ✅ Modos: determinate (0-100%), indeterminate (animación)
- ✅ Tamaños: xs (4px), sm (8px), md (12px), lg (16px)
- ✅ Colors: primary, success, warning, error, info, custom
- ✅ Label: Texto + porcentaje (opcional)
- ✅ Striped: Patrón rayado animado (opcional)
- ✅ Stacked: Múltiples barras en una (multi-step)
- ✅ Circular variant: Progress circular como bonus
- ✅ Animaciones suaves (transition)
- ✅ Accesibilidad: role="progressbar", aria-valuenow
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-024: CircularProgress/RadialProgress Component

**Descripción:** Indicador de progreso circular tipo dashboard.

**Casos de uso:**
- UC-112: Usuario ve progreso circular con porcentaje central
- UC-113: Usuario ve progreso de múltiples métricas (rings concéntricos)
- UC-114: Usuario ve indicador de gauge (semi-círculo)
- UC-115: Usuario ve animación de progreso

**Criterios de aceptación:**
- ✅ Tamaños: sm (48px), md (80px), lg (120px), xl (160px)
- ✅ Colors: primary, success, warning, error, custom gradient
- ✅ Thickness: Grosor de línea configurable
- ✅ Value: 0-100 con porcentaje central
- ✅ Label: Texto opcional debajo del porcentaje
- ✅ Variantes: full circle, semi-circle (gauge)
- ✅ Animación: Spring animation al cambiar valor
- ✅ Background track: Línea de fondo
- ✅ Accesibilidad: aria-valuenow, aria-valuemin, aria-valuemax
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-025: Skeleton Loader Component

**Descripción:** Placeholders animados para estado de carga.

**Casos de uso:**
- UC-116: Usuario ve placeholder mientras carga contenido
- UC-117: Usuario ve skeleton de card con imagen
- UC-118: Usuario ve skeleton de lista de items
- UC-119: Usuario ve skeleton de tabla
- UC-120: Usuario ve skeleton de texto (lines)

**Criterios de aceptación:**
- ✅ Variantes: text (líneas), circular, rectangular, custom
- ✅ Animación: Wave/pulse shimmer
- ✅ Width/Height: Configurable
- ✅ Count: Número de elementos a renderizar
- ✅ Presets: SkeletonCard, SkeletonList, SkeletonTable, SkeletonAvatar
- ✅ Responsive: Se adapta a container
- ✅ Theme: Se adapta a dark mode
- ✅ Tests >70% cobertura
- ✅ Storybook stories documentados

---

#### FR-026: Spinner Component

**Descripción:** Indicador de carga circular animado.

**Casos de uso:**
- UC-121: Usuario ve spinner mientras carga página
- UC-122: Usuario ve spinner en botón durante submit
- UC-123: Usuario ve spinner con overlay (full screen)
- UC-124: Usuario ve spinner con label "Loading..."

**Criterios de aceptación:**
- ✅ Tamaños: xs (16px), sm (24px), md (32px), lg (48px), xl (64px)
- ✅ Colors: primary, secondary, white, custom
- ✅ Variantes: border (circular), dots (3 puntos), bars (3 barras)
- ✅ Speed: Velocidad de animación configurable
- ✅ Label: Texto opcional
- ✅ Overlay mode: Con backdrop semi-transparente
- ✅ Fullscreen: Cubre toda la pantalla
- ✅ Accesibilidad: aria-live="polite", aria-busy
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-027: Empty State Component

**Descripción:** Estado vacío con ilustración y call-to-action.

**Casos de uso:**
- UC-125: Usuario ve mensaje cuando lista está vacía
- UC-126: Usuario ve ilustración + título + descripción
- UC-127: Usuario ve botón de acción (e.g., "Add Item")
- UC-128: Usuario ve empty state en búsqueda sin resultados

**Criterios de aceptación:**
- ✅ Estructura: Ilustración + Título + Descripción + Acción
- ✅ Ilustración: SVG, imagen, o icono grande
- ✅ Tamaños: sm, md, lg (afecta ilustración y spacing)
- ✅ Action: Slot para botones o links
- ✅ Variantes: no-data, no-results, error, no-permission
- ✅ Responsive: Layout vertical en mobile
- ✅ Tests >70% cobertura
- ✅ Storybook stories documentados

---

#### FR-028: Divider/Separator Component

**Descripción:** Línea separadora con texto opcional.

**Casos de uso:**
- UC-129: Usuario ve separador entre secciones
- UC-130: Usuario ve separador con label "OR"
- UC-131: Usuario ve separador vertical entre elementos
- UC-132: Usuario ve separador con icono

**Criterios de aceptación:**
- ✅ Orientación: horizontal, vertical
- ✅ Variantes: solid, dashed, dotted
- ✅ Content: Texto o icono en el centro (opcional)
- ✅ Alignment: left, center, right (para texto)
- ✅ Spacing: Margen configurable
- ✅ Color: Usa border color del tema
- ✅ Tests >70% cobertura
- ✅ Storybook stories documentados

---

#### FR-029: Chip/Tag Component

**Descripción:** Badge removible usado para tags, filtros, selecciones.

**Casos de uso:**
- UC-133: Usuario ve tags de categorías
- UC-134: Usuario remueve tag con click en X
- UC-135: Usuario ve chip con avatar
- UC-136: Usuario ve chip clickeable (como botón)
- UC-137: Usuario ve grupo de chips (multi-select)

**Criterios de aceptación:**
- ✅ Variantes: filled, outlined, light
- ✅ Colors: primary, secondary, success, warning, error, info
- ✅ Tamaños: sm, md, lg
- ✅ Removable: X button con onRemove callback
- ✅ Clickable: onClick para selección
- ✅ Disabled: Estado deshabilitado
- ✅ Avatar: Icono o imagen al inicio
- ✅ ChipGroup: Container para múltiples chips
- ✅ Accesibilidad: role="button" si clickable
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-030: Breadcrumbs Component

**Descripción:** Navegación jerárquica tipo ruta.

**Casos de uso:**
- UC-138: Usuario ve ruta actual (Home > Products > Item)
- UC-139: Usuario navega a nivel anterior con click
- UC-140: Usuario ve breadcrumbs colapsados en mobile (...ellipsis)
- UC-141: Usuario ve breadcrumbs con iconos

**Criterios de aceptación:**
- ✅ Items: Array de { label, href, icon }
- ✅ Separator: /, >, custom icon
- ✅ Max items: Colapsa items del medio con ellipsis
- ✅ Current item: Sin link, style diferente
- ✅ Responsive: Collapsa en mobile (muestra solo current + previous)
- ✅ Icons: Opcional por item
- ✅ Accesibilidad: nav, aria-label="breadcrumb", aria-current
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

#### FR-031: Pagination Component

**Descripción:** Control de paginación para listas/tablas.

**Casos de uso:**
- UC-142: Usuario navega entre páginas
- UC-143: Usuario cambia items por página (10, 25, 50, 100)
- UC-144: Usuario ve info "Showing 1-10 of 100"
- UC-145: Usuario salta a primera/última página
- UC-146: Usuario ve páginas colapsadas (1 2 3 ... 10)

**Criterios de aceptación:**
- ✅ Controls: First, Previous, Numbers, Next, Last
- ✅ Current page: Destacado visualmente
- ✅ Disabled: First/Prev en página 1, Next/Last en última
- ✅ Boundary count: Páginas visibles al inicio/fin
- ✅ Sibling count: Páginas visibles alrededor de current
- ✅ Page size selector: Dropdown con opciones
- ✅ Info text: "Showing X-Y of Z items"
- ✅ Compact mode: Solo arrows (mobile)
- ✅ Accesibilidad: nav, aria-label, aria-current
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-032: List/ListItem Component

**Descripción:** Lista de items complejos con múltiples slots.

**Casos de uso:**
- UC-147: Usuario ve lista de contactos (avatar + nombre + acción)
- UC-148: Usuario hace click en item de lista
- UC-149: Usuario ve lista con dividers entre items
- UC-150: Usuario ve lista con grupos/headers
- UC-151: Usuario ve lista con iconos y badges

**Criterios de aceptación:**
- ✅ ListItem estructura: Leading (avatar/icon) + Content (title/subtitle) + Trailing (badge/action)
- ✅ Clickable: onClick handler
- ✅ Disabled: Estado deshabilitado
- ✅ Dividers: Entre items o solo algunos
- ✅ Dense: Padding reducido para listas compactas
- ✅ ListItemButton: Variante clickable con hover/active
- ✅ ListSubheader: Headers de grupos
- ✅ Nested lists: Listas anidadas colapsables
- ✅ Accesibilidad: role="list", role="listitem"
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

#### FR-033: Timeline Component

**Descripción:** Línea temporal de eventos con iconos y contenido.

**Casos de uso:**
- UC-152: Usuario ve historial de actividad
- UC-153: Usuario ve timeline con iconos por tipo de evento
- UC-154: Usuario ve timeline con timestamps
- UC-155: Usuario ve timeline con attachments (archivos, imágenes)
- UC-156: Usuario ve timeline alternado (zig-zag)

**Criterios de aceptación:**
- ✅ TimelineItem: Icon + Content + Timestamp + Dot/Line
- ✅ Orientación: vertical (default), horizontal
- ✅ Position: left, right, alternate (zig-zag)
- ✅ Icons: Custom por item
- ✅ Dot colors: Por tipo de evento
- ✅ Line: Conecta items
- ✅ Content: Rich content (texto, imágenes, avatares)
- ✅ Responsive: Siempre left en mobile
- ✅ Accesibilidad: list structure
- ✅ Tests >75% cobertura
- ✅ Storybook stories documentados

---

### 1.3 Functional Requirements - Navegación

#### FR-034: Navbar/AppBar Component

**Descripción:** Barra superior de navegación con logo, search, notifications, user.

**Casos de uso:**
- UC-157: Usuario ve logo y navega a home
- UC-158: Usuario abre búsqueda global
- UC-159: Usuario ve notificaciones con badge count
- UC-160: Usuario abre menú de usuario
- UC-161: Usuario ve navbar sticky al scroll
- UC-162: Usuario ve navbar responsive (hamburger en mobile)

**Criterios de aceptación:**
- ✅ Estructura: Logo + Nav Links + Search + Icons + User Menu
- ✅ Posición: static, fixed, sticky
- ✅ Elevation: Shadow según scroll
- ✅ Search: Expandible con shortcut (Ctrl+K)
- ✅ Icons: Notifications, Settings, etc. con badges
- ✅ User menu: Dropdown con avatar + nombre
- ✅ Responsive: Colapsa a hamburger en mobile
- ✅ Theme toggle: Botón para cambiar light/dark
- ✅ Breadcrumbs: Integración opcional
- ✅ Accesibilidad: nav, aria-label
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-035: Sidebar Navigation Component

**Descripción:** Menú lateral con navegación multi-nivel.

**Casos de uso:**
- UC-163: Usuario navega con sidebar siempre visible
- UC-164: Usuario colapsa sidebar a mini mode (solo iconos)
- UC-165: Usuario expande grupos de menú (nested)
- UC-166: Usuario ve item activo destacado
- UC-167: Usuario ve sidebar overlay en mobile
- UC-168: Usuario busca en sidebar

**Criterios de aceptación:**
- ✅ Estructura: Logo + Nav Items (multi-level) + Footer
- ✅ Modos: expanded, collapsed (mini), hidden
- ✅ Multi-level: Hasta 3 niveles de profundidad
- ✅ Active state: Highlight de ruta actual
- ✅ Icons: Obligatorio en items top-level
- ✅ Badges: Count badges en items
- ✅ Dividers: Separadores entre grupos
- ✅ Tooltip: En collapsed mode muestra labels
- ✅ Responsive: Overlay drawer en mobile
- ✅ Animations: Smooth transitions
- ✅ Accesibilidad: nav, aria-current
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-036: Footer Component

**Descripción:** Pie de página con links y copyright.

**Casos de uso:**
- UC-169: Usuario ve copyright y año
- UC-170: Usuario navega a links legales (Privacy, Terms)
- UC-171: Usuario ve links de redes sociales
- UC-172: Usuario ve footer responsivo

**Criterios de aceptación:**
- ✅ Estructura: Logo + Links + Social + Copyright
- ✅ Layout: Multi-column (3-4 cols) desktop, stack en mobile
- ✅ Link groups: Categorías de links (Product, Company, Legal)
- ✅ Social icons: Links a redes sociales
- ✅ Newsletter: Slot para form de suscripción (opcional)
- ✅ Responsive: Stack en mobile
- ✅ Sticky: Opcional (siempre al fondo)
- ✅ Tests >70% cobertura
- ✅ Storybook stories documentados

---

#### FR-037: Notification Center Component

**Descripción:** Panel de notificaciones tipo dropdown.

**Casos de uso:**
- UC-173: Usuario abre panel de notificaciones
- UC-174: Usuario ve lista de notificaciones con avatares
- UC-175: Usuario marca notificación como leída
- UC-176: Usuario marca todas como leídas
- UC-177: Usuario borra notificación
- UC-178: Usuario filtra notificaciones (All, Unread, Mentions)

**Criterios de aceptación:**
- ✅ Trigger: Icon con badge count
- ✅ Panel: Dropdown con lista de notificaciones
- ✅ NotificationItem: Avatar + Title + Description + Time + Actions
- ✅ Unread indicator: Dot o background diferente
- ✅ Actions: Mark as read, Delete
- ✅ Bulk actions: Mark all read, Clear all
- ✅ Tabs/Filters: All, Unread, Mentions, etc.
- ✅ Empty state: Mensaje cuando no hay notificaciones
- ✅ Load more: Paginación o infinite scroll
- ✅ Accesibilidad: role="menu", aria-label
- ✅ Tests >85% cobertura
- ✅ Storybook stories documentados

---

#### FR-038: User Menu/Dropdown Component

**Descripción:** Menú de usuario con opciones de cuenta.

**Casos de uso:**
- UC-179: Usuario abre menú de perfil
- UC-180: Usuario navega a Settings
- UC-181: Usuario hace logout
- UC-182: Usuario ve info de perfil (avatar + nombre + email)
- UC-183: Usuario cambia cuenta (multi-account)

**Criterios de aceptación:**
- ✅ Trigger: Avatar clickeable con nombre
- ✅ Header: Avatar + Nombre + Email + Badge (role)
- ✅ Menu items: Profile, Settings, Billing, etc.
- ✅ Dividers: Entre grupos de items
- ✅ Icons: En cada menu item
- ✅ Logout: Item destacado al final
- ✅ Account switcher: Lista de cuentas (opcional)
- ✅ Theme toggle: Switch inline
- ✅ Accesibilidad: role="menu", aria-haspopup
- ✅ Tests >80% cobertura
- ✅ Storybook stories documentados

---

### 1.4 Non-Functional Requirements

#### NFR-013: Performance
- Avatar: Lazy load de imágenes
- Skeleton: No layout shift al cargar
- Sidebar: Smooth animations <200ms
- Navbar: Fixed position sin jank

#### NFR-014: Responsive
- Todos los componentes mobile-first
- Navbar: Hamburger <768px
- Sidebar: Overlay <1024px
- Touch targets: ≥44x44px

#### NFR-015: Theming
- Todos usan CSS Variables del tema
- Dark mode funcionando en todos
- Color customization por props

#### NFR-016: Accesibilidad
- ARIA roles correctos
- Keyboard navigation completa
- Focus management en modals/dropdowns
- WCAG 2.1 AA compliant

---

## Design

### 2.1 Component APIs

#### Avatar/AvatarGroup API

```tsx
interface AvatarProps {
  // Content
  src?: string; // Image URL
  alt?: string;
  initials?: string; // Fallback text
  icon?: React.ReactNode; // Fallback icon
  
  // Size
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  
  // Shape
  shape?: 'circular' | 'rounded' | 'square';
  
  // Status
  status?: 'online' | 'offline' | 'away' | 'busy';
  statusPosition?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';
  
  // Colors (para initials)
  color?: string; // background
  textColor?: string;
  
  // Styling
  border?: boolean;
  className?: string;
  
  // Events
  onClick?: () => void;
}

interface AvatarGroupProps {
  children: React.ReactNode; // Avatar components
  max?: number; // Max avatars to show, rest as "+N"
  total?: number; // Total count for "+N"
  spacing?: 'sm' | 'md' | 'lg';
  className?: string;
}
```

**Uso:**
```tsx
// Single avatar
<Avatar src="/user.jpg" alt="John Doe" size="md" status="online" />

// With initials fallback
<Avatar initials="JD" color="#2563eb" size="lg" />

// Group
<AvatarGroup max={3} total={10}>
  <Avatar src="/user1.jpg" />
  <Avatar src="/user2.jpg" />
  <Avatar src="/user3.jpg" />
  <Avatar src="/user4.jpg" />
</AvatarGroup>
// Muestra 3 avatares + "+7"
```

---

#### Progress Bar API

```tsx
interface ProgressProps {
  // Value
  value?: number; // 0-100 (undefined = indeterminate)
  
  // Size & Color
  size?: 'xs' | 'sm' | 'md' | 'lg';
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  
  // Label
  showLabel?: boolean;
  label?: string;
  labelPosition?: 'top' | 'bottom' | 'inside';
  
  // Variants
  striped?: boolean;
  animated?: boolean;
  
  // Styling
  className?: string;
}

interface ProgressStackedProps {
  segments: Array<{
    value: number;
    color: string;
    label?: string;
  }>;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showLabels?: boolean;
}
```

**Uso:**
```tsx
// Determinate
<Progress value={65} size="md" color="primary" showLabel />

// Indeterminate
<Progress size="sm" color="primary" animated />

// Stacked
<ProgressStacked
  segments={[
    { value: 30, color: 'primary', label: 'Completed' },
    { value: 20, color: 'warning', label: 'In Progress' },
    { value: 10, color: 'error', label: 'Failed' },
  ]}
/>
```

---

#### CircularProgress API

```tsx
interface CircularProgressProps {
  // Value
  value: number; // 0-100
  
  // Size & Color
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'success' | 'warning' | 'error' | string;
  
  // Styling
  thickness?: number; // px
  variant?: 'circle' | 'semi-circle';
  
  // Label
  showValue?: boolean;
  label?: string;
  valueFormat?: (value: number) => string;
  
  // Background
  trackColor?: string;
  
  // Animation
  animated?: boolean;
  
  className?: string;
}
```

**Uso:**
```tsx
<CircularProgress
  value={75}
  size="lg"
  color="success"
  showValue
  label="Completed"
/>

<CircularProgress
  value={45}
  variant="semi-circle"
  color="#8b5cf6"
  thickness={8}
/>
```

---

#### Skeleton Loader API

```tsx
interface SkeletonProps {
  // Type
  variant?: 'text' | 'circular' | 'rectangular';
  
  // Dimensions
  width?: number | string;
  height?: number | string;
  
  // Animation
  animation?: 'wave' | 'pulse' | false;
  
  // Count
  count?: number; // Render multiple
  
  className?: string;
}

// Presets
interface SkeletonCardProps {
  hasImage?: boolean;
  lines?: number;
}

interface SkeletonListProps {
  items?: number;
}
```

**Uso:**
```tsx
// Text lines
<Skeleton variant="text" width="100%" count={3} />

// Avatar
<Skeleton variant="circular" width={40} height={40} />

// Card preset
<SkeletonCard hasImage lines={3} />

// List preset
<SkeletonList items={5} />
```

---

#### Breadcrumbs API

```tsx
interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  
  // Separator
  separator?: React.ReactNode; // Default: '/'
  
  // Collapse
  maxItems?: number; // Show ellipsis after this
  itemsBeforeCollapse?: number;
  itemsAfterCollapse?: number;
  
  // Styling
  className?: string;
}
```

**Uso:**
```tsx
<Breadcrumbs
  items={[
    { label: 'Home', href: '/', icon: <HomeIcon /> },
    { label: 'Products', href: '/products' },
    { label: 'Category', href: '/products/category' },
    { label: 'Item' }, // Current, no href
  ]}
  separator=">"
  maxItems={4}
/>
```

---

#### Pagination API

```tsx
interface PaginationProps {
  // State
  page: number; // Current page (1-indexed)
  totalPages: number;
  onChange: (page: number) => void;
  
  // Display
  boundaryCount?: number; // Pages at start/end
  siblingCount?: number; // Pages around current
  
  // Buttons
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  
  // Size selector
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
  
  // Info
  totalItems?: number;
  showInfo?: boolean; // "Showing 1-10 of 100"
  
  // Variants
  variant?: 'default' | 'outlined' | 'compact';
  
  // Styling
  disabled?: boolean;
  className?: string;
}
```

**Uso:**
```tsx
<Pagination
  page={currentPage}
  totalPages={10}
  onChange={setCurrentPage}
  boundaryCount={1}
  siblingCount={1}
  showFirstLast
  pageSize={25}
  pageSizeOptions={[10, 25, 50, 100]}
  totalItems={234}
  showInfo
/>
```

---

#### Timeline API

```tsx
interface TimelineItemProps {
  // Content
  children: React.ReactNode;
  
  // Icon
  icon?: React.ReactNode;
  dotColor?: string;
  
  // Meta
  timestamp?: string;
  title?: string;
  
  // Position
  position?: 'left' | 'right'; // For alternate mode
  
  className?: string;
}

interface TimelineProps {
  children: React.ReactNode; // TimelineItem components
  
  // Layout
  orientation?: 'vertical' | 'horizontal';
  position?: 'left' | 'right' | 'alternate';
  
  // Styling
  lineColor?: string;
  
  className?: string;
}
```

**Uso:**
```tsx
<Timeline position="alternate">
  <TimelineItem
    icon={<CheckIcon />}
    dotColor="green"
    timestamp="2 hours ago"
    title="Order placed"
  >
    Your order #1234 has been placed
  </TimelineItem>
  
  <TimelineItem
    icon={<TruckIcon />}
    dotColor="blue"
    timestamp="1 hour ago"
    title="Shipped"
  >
    Package shipped via FedEx
  </TimelineItem>
</Timeline>
```

---

#### Navbar API

```tsx
interface NavbarProps {
  // Content
  logo?: React.ReactNode;
  children?: React.ReactNode; // Nav links
  
  // Right side
  search?: boolean;
  searchProps?: SearchProps;
  notifications?: boolean;
  notificationsCount?: number;
  themeToggle?: boolean;
  userMenu?: React.ReactNode;
  
  // Behavior
  position?: 'static' | 'fixed' | 'sticky';
  elevation?: boolean; // Shadow on scroll
  
  // Mobile
  mobileBreakpoint?: number; // px
  mobileMenu?: React.ReactNode;
  
  // Styling
  className?: string;
}
```

**Uso:**
```tsx
<Navbar
  logo={<Logo />}
  position="sticky"
  elevation
  search
  notifications
  notificationsCount={5}
  themeToggle
  userMenu={<UserMenu />}
>
  <NavLink href="/dashboard">Dashboard</NavLink>
  <NavLink href="/products">Products</NavLink>
</Navbar>
```

---

#### Sidebar API

```tsx
interface SidebarItemProps {
  label: string;
  icon?: React.ReactNode;
  href?: string;
  active?: boolean;
  badge?: number | string;
  children?: SidebarItemProps[]; // Nested
  onClick?: () => void;
}

interface SidebarProps {
  // Items
  items: SidebarItemProps[];
  
  // State
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  
  // Mode
  variant?: 'permanent' | 'persistent' | 'temporary';
  
  // Mobile
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  
  // Content
  logo?: React.ReactNode;
  footer?: React.ReactNode;
  
  // Styling
  width?: number; // Expanded width
  collapsedWidth?: number; // Collapsed width
  className?: string;
}
```

**Uso:**
```tsx
<Sidebar
  collapsed={collapsed}
  onCollapsedChange={setCollapsed}
  variant="persistent"
  logo={<Logo />}
  items={[
    { label: 'Dashboard', icon: <DashboardIcon />, href: '/' },
    { 
      label: 'Products', 
      icon: <ProductsIcon />,
      badge: 'New',
      children: [
        { label: 'All Products', href: '/products' },
        { label: 'Add Product', href: '/products/add' },
      ]
    },
  ]}
  footer={<SidebarFooter />}
/>
```

---

#### Notification Center API

```tsx
interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  description?: string;
  avatar?: string;
  timestamp: string;
  read: boolean;
  href?: string;
}

interface NotificationCenterProps {
  // Data
  notifications: Notification[];
  unreadCount: number;
  
  // Actions
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onClick?: (notification: Notification) => void;
  
  // Filters
  tabs?: Array<{ label: string; filter: (n: Notification) => boolean }>;
  
  // Load more
  hasMore?: boolean;
  onLoadMore?: () => void;
  
  // Styling
  maxHeight?: number;
  className?: string;
}
```

**Uso:**
```tsx
<NotificationCenter
  notifications={notifications}
  unreadCount={5}
  onMarkAsRead={handleMarkRead}
  onMarkAllAsRead={handleMarkAllRead}
  onDelete={handleDelete}
  tabs={[
    { label: 'All', filter: () => true },
    { label: 'Unread', filter: (n) => !n.read },
  ]}
  maxHeight={400}
/>
```

---

### 2.2 Design Patterns

#### Compound Component Pattern (List, Timeline)

```tsx
// List con subcomponents
<List>
  <ListItem leading={<Avatar />} trailing={<Badge />}>
    <ListItemText primary="Title" secondary="Description" />
  </ListItem>
  <Divider />
  <ListItem>...</ListItem>
</List>

// Timeline con items
<Timeline>
  <TimelineItem icon={<Icon />}>Content</TimelineItem>
  <TimelineItem>Content</TimelineItem>
</Timeline>
```

#### Render Props Pattern (Empty State, Skeleton)

```tsx
// Empty state con custom action
<EmptyState
  title="No items found"
  description="Get started by adding your first item"
  action={
    <Button onClick={handleAdd}>Add Item</Button>
  }
/>
```

#### Context Pattern (Sidebar, Navbar con mobile state)

```tsx
// Sidebar internamente usa Context para collapsed state
const SidebarContext = createContext({ collapsed: false });

function useSidebar() {
  return useContext(SidebarContext);
}
```

---

### 2.3 Animation Guidelines

**Micro-interactions:**
```css
/* Avatar status pulse */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.avatar-status-online {
  animation: pulse 2s ease-in-out infinite;
}

/* Progress bar fill */
.progress-bar {
  transition: width 300ms var(--ease-out);
}

/* Skeleton shimmer */
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
```

**Sidebar transitions:**
```css
.sidebar {
  transition: width 250ms var(--ease-in-out);
}

.sidebar.collapsed {
  width: var(--sidebar-collapsed-width);
}
```

---

### 2.4 Accessibility Patterns

**Avatar:**
```tsx
<img src={src} alt={alt} role="img" aria-label={alt} />
```

**Progress:**
```tsx
<div
  role="progressbar"
  aria-valuenow={value}
  aria-valuemin={0}
  aria-valuemax={100}
  aria-label="Loading progress"
>
```

**Breadcrumbs:**
```tsx
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li aria-current="page">Current</li>
  </ol>
</nav>
```

**Sidebar:**
```tsx
<nav aria-label="Main navigation">
  <ul role="list">
    <li>
      <a href="/" aria-current="page">Dashboard</a>
    </li>
  </ul>
</nav>
```

---

## Tasks

### 3.1 Pre-requisitos

- [ ] Fase 1 completada ✅
- [ ] Fase 2 completada (o en progreso avanzado)
- [ ] Fase 3 completada
- [ ] v1.0.0 estable

---

### 3.2 Task List - Avatar/AvatarGroup

**Estimación:** 3-4 horas

#### TASK-AVT-001: Generar estructura
```bash
pnpm create:comp Avatar
```

#### TASK-AVT-002: Implementar Avatar

**Prompt para Claude:**
```
Implementa Avatar component:

Props: src, alt, initials, icon, size (xs-2xl), shape (circular/rounded/square), status (online/offline/away/busy), statusPosition, color, textColor, border, onClick

Funcionalidades:
- Renderizar imagen con fallback a initials o icon
- Status badge posicionado en esquina
- Tamaños desde 24px (xs) hasta 128px (2xl)
- Formas: circular, rounded (8px), square
- Initials: Centradas, uppercase, background custom
- Click handler para avatares interactivos

Estilos:
- Border optional para separar en grupos
- Status badge: círculo pequeño con border blanco
- Hover effect si clickeable
```

#### TASK-AVT-003: Implementar AvatarGroup

**Prompt para Claude:**
```
Implementa AvatarGroup:

Props: children (Avatar components), max, total, spacing

Funcionalidades:
- Stack horizontal con overlap negativo
- Mostrar primeros N avatares
- Resto como "+X" avatar
- Border blanco entre avatares para separar

Estilos:
- z-index incrementa por posición
- Overlap según spacing (sm: -8px, md: -12px, lg: -16px)
- "+N" avatar con background gris
```

#### TASK-AVT-004: Estilos + Tests + Stories + Export

---

### 3.3 Task List - Progress Bar

**Estimación:** 2-3 horas

#### TASK-PRG-001: Generar estructura
```bash
pnpm create:comp Progress
```

#### TASK-PRG-002: Implementar componente

**Prompt para Claude:**
```
Implementa Progress component:

Props: value (0-100 o undefined), size, color, showLabel, label, labelPosition, striped, animated

Modos:
- Determinate: value proporcionado
- Indeterminate: value undefined, animación continua

Funcionalidades:
- Label con porcentaje o custom text
- Striped pattern con CSS
- Animación de stripes si animated=true

Estilos:
- Background: var(--color-muted)
- Fill: var(--color-{color}-500)
- Heights: xs (4px), sm (8px), md (12px), lg (16px)
- Border radius: var(--radius-full)
```

#### TASK-PRG-003: Implementar ProgressStacked

**Prompt para Claude:**
```
Crea ProgressStacked para multi-segment:

Props: segments (array con value/color/label)

Renderiza múltiples barras apiladas:
- Cada segmento es un div con width={value}%
- Labels opcional con tooltips
```

#### TASK-PRG-004: Estilos + Tests + Stories + Export

---

### 3.4 Task List - CircularProgress

**Estimación:** 3-4 horas

#### TASK-CIR-001: Generar estructura
```bash
pnpm create:comp CircularProgress
```

#### TASK-CIR-002: Implementar componente

**Prompt para Claude:**
```
Implementa CircularProgress usando SVG:

Props: value, size, color, thickness, variant (circle/semi-circle), showValue, label

SVG circle technique:
- strokeDasharray y strokeDashoffset para progreso
- Calcular circumference = 2 * PI * radius
- offset = circumference * (1 - value/100)

Centro:
- Value: Número grande (font-size-2xl)
- Label: Texto pequeño debajo

Animación:
- Transition smooth en offset
- Spring animation al cambiar value
```

#### TASK-CIR-003: Estilos + Tests + Stories + Export

---

### 3.5 Task List - Skeleton Loader

**Estimación:** 2-3 horas

#### TASK-SKL-001: Generar estructura
```bash
pnpm create:comp Skeleton
```

#### TASK-SKL-002: Implementar componente

**Prompt para Claude:**
```
Implementa Skeleton:

Props: variant (text/circular/rectangular), width, height, animation (wave/pulse), count

Animación wave:
- Pseudo-element con gradient
- Transform translateX animado
- Shimmer effect

Presets:
- SkeletonCard: Image rect + 3 text lines
- SkeletonList: N items con avatar + 2 lines
- SkeletonTable: Headers + rows

Estilos:
- Background: var(--color-muted) en light, darker en dark
- Gradient: linear-gradient con transparencia
```

#### TASK-SKL-003: Estilos + Tests + Stories + Export

---

### 3.6 Task List - Spinner

**Estimación:** 2-3 horas

#### TASK-SPN-001: Generar estructura
```bash
pnpm create:comp Spinner
```

#### TASK-SPN-002: Implementar variantes

**Prompt para Claude:**
```
Implementa Spinner con 3 variantes:

1. Border (circular):
   - border con transparent + color en un lado
   - animation: rotate 360deg

2. Dots (3 puntos):
   - 3 circles con scale animation secuencial
   - stagger delay entre dots

3. Bars (3 barras):
   - 3 rectangles con scaleY animation
   - stagger delay

Overlay mode:
- Portal rendering
- Backdrop semi-transparent
- Spinner centrado
- Optional fullscreen
```

#### TASK-SPN-003: Estilos + Tests + Stories + Export

---

### 3.7 Task List - Empty State

**Estimación:** 2 horas

#### TASK-EMP-001: Generar estructura
```bash
pnpm create:comp EmptyState
```

#### TASK-EMP-002: Implementar componente

**Prompt para Claude:**
```
Implementa EmptyState:

Props: illustration, title, description, action, size

Layout:
- Flex column, center aligned
- Illustration (SVG/image) arriba
- Title grande
- Description secundario
- Action buttons abajo

Variantes presets:
- no-data: Ilustración vacía
- no-results: Lupa
- error: Icono error
- no-permission: Lock

Responsive:
- Padding ajustado en mobile
- Illustration scale down
```

#### TASK-EMP-003: Estilos + Tests + Stories + Export

---

### 3.8 Task List - Divider/Chip/Breadcrumbs

**Estimación:** 4-5 horas (3 componentes simples)

#### TASK-DIV-001: Implementar Divider

**Prompt para Claude:**
```
Divider simple:

Props: orientation (horizontal/vertical), variant (solid/dashed/dotted), children (text/icon), textAlign

Estructura:
- Line con border-top/left
- Si children: split line con content en medio
```

#### TASK-CHP-001: Implementar Chip

**Prompt para Claude:**
```
Chip component:

Props: variant (filled/outlined/light), color, size, removable, onRemove, clickable, onClick, disabled, avatar, icon

Estructura:
- Avatar/Icon (leading) + Label + Remove button (trailing)
- Similar a Badge pero removable

ChipGroup:
- Flex wrap con gap
- Container para múltiples chips
```

#### TASK-BRD-001: Implementar Breadcrumbs

**Prompt para Claude:**
```
Breadcrumbs:

Props: items (array), separator, maxItems, itemsBeforeCollapse, itemsAfterCollapse

Collapse logic:
- Si items.length > maxItems
- Mostrar first N + ellipsis + last M
- Ellipsis dropdown con items colapsados

Responsive:
- Mobile: solo current + parent
```

---

### 3.9 Task List - Pagination

**Estimación:** 4-5 horas

#### TASK-PAG-001: Generar estructura
```bash
pnpm create:comp Pagination
```

#### TASK-PAG-002: Implementar componente

**Prompt para Claude:**
```
Implementa Pagination complejo:

Props: page, totalPages, onChange, boundaryCount, siblingCount, showFirstLast, showPrevNext, pageSize, pageSizeOptions, onPageSizeChange, totalItems, showInfo

Lógica de números visibles:
- Boundary: 1...boundaryCount al inicio/fin
- Sibling: siblingCount alrededor de current
- Ellipsis donde hay gap

Ejemplos:
- [1] 2 3 ... 10 (current=1, sibling=1, boundary=1)
- 1 ... 4 [5] 6 ... 10 (current=5)

Components:
- PaginationButton: First/Prev/Number/Next/Last
- PaginationInfo: "Showing 1-10 of 100"
- PaginationSizeSelector: Dropdown
```

#### TASK-PAG-003: Estilos + Tests + Stories + Export

---

### 3.10 Task List - List/ListItem

**Estimación:** 4-5 horas

#### TASK-LST-001: Generar estructura
```bash
pnpm create:comp List
```

#### TASK-LST-002: Implementar compound components

**Prompt para Claude:**
```
Implementa List system:

Componentes:
- List: Container con dividers opcionales
- ListItem: Leading + Content + Trailing
- ListItemText: Primary + Secondary
- ListItemButton: Variante clickeable
- ListSubheader: Header de grupo
- ListItemIcon: Wrapper para icons

Props principales:
- List: dense, dividers
- ListItem: disabled, selected, divider
- ListItemButton: onClick, selected

Nested lists:
- ListItem con children renderiza nested list
- Collapse/expand con animation
```

#### TASK-LST-003: Estilos + Tests + Stories + Export

---

### 3.11 Task List - Timeline

**Estimación:** 3-4 horas

#### TASK-TML-001: Generar estructura
```bash
pnpm create:comp Timeline
```

#### TASK-TML-002: Implementar componente

**Prompt para Claude:**
```
Implementa Timeline:

Componentes:
- Timeline: Container con line
- TimelineItem: Dot + Connector + Content

Props:
- Timeline: orientation (vertical/horizontal), position (left/right/alternate)
- TimelineItem: icon, dotColor, timestamp, title, position

Layout:
- Vertical left: Line izquierda, content derecha
- Alternate: Zig-zag alternado
- Horizontal: Line arriba, content abajo

Responsive:
- Alternate → left en mobile
- Horizontal → vertical en mobile
```

#### TASK-TML-003: Estilos + Tests + Stories + Export

---

### 3.12 Task List - Navbar

**Estimación:** 6-7 horas

#### TASK-NAV-001: Generar estructura
```bash
pnpm create:comp Navbar
```

#### TASK-NAV-002: Implementar componente

**Prompt para Claude:**
```
Implementa Navbar complejo:

Props: logo, children, search, searchProps, notifications, notificationsCount, themeToggle, userMenu, position, elevation, mobileBreakpoint

Estructura:
- Container: Logo + Nav Links + Spacer + Icons + User
- Responsive: Hamburger button en mobile
- Search: Expandible con animation
- Icons: Notifications con badge, Settings, Theme
- User menu: Dropdown

Mobile:
- Hamburger button toggle
- Drawer/Offcanvas con nav links
- Overlay backdrop

Sticky behavior:
- Shadow aparece al scroll
- Transition smooth
```

#### TASK-NAV-003: Estilos + Tests + Stories + Export

---

### 3.13 Task List - Sidebar

**Estimación:** 7-8 horas (más complejo)

#### TASK-SDB-001: Generar estructura
```bash
pnpm create:comp Sidebar
```

#### TASK-SDB-002: Implementar componente

**Prompt para Claude:**
```
Implementa Sidebar Navigation:

Props: items (nested array), collapsed, onCollapsedChange, variant (permanent/persistent/temporary), mobileOpen, logo, footer, width, collapsedWidth

Features:
- Multi-level navigation (hasta 3 niveles)
- Expand/collapse groups con animation
- Active state highlighting
- Collapsed mode con tooltips
- Mini mode (solo iconos)
- Mobile overlay drawer

Estructura de items:
{
  label: string,
  icon: ReactNode,
  href?: string,
  badge?: string | number,
  children?: Item[]
}

Logic:
- Match current route para active state
- Context para collapsed state
- Recursive rendering de nested items
```

#### TASK-SDB-003: Estilos + Tests + Stories + Export

---

### 3.14 Task List - Footer

**Estimación:** 2-3 horas

#### TASK-FTR-001: Generar estructura
```bash
pnpm create:comp Footer
```

#### TASK-FTR-002: Implementar componente

**Prompt para Claude:**
```
Implementa Footer:

Props: logo, linkGroups (array), socialLinks, newsletter, copyright

Layout:
- Grid de 4 columnas en desktop
- Stack en mobile
- Logo + link groups + newsletter + social

Link groups:
{
  title: string,
  links: { label, href }[]
}

Responsive:
- 4 cols → 2 cols → 1 col
```

#### TASK-FTR-003: Estilos + Tests + Stories + Export

---

### 3.15 Task List - Notification Center

**Estimación:** 5-6 horas

#### TASK-NOT-001: Generar estructura
```bash
pnpm create:comp NotificationCenter
```

#### TASK-NOT-002: Implementar componente

**Prompt para Claude:**
```
Implementa NotificationCenter:

Props: notifications (array), unreadCount, onMarkAsRead, onMarkAllAsRead, onDelete, onClearAll, onClick, tabs, hasMore, onLoadMore

Estructura:
- Trigger: Icon con badge
- Dropdown panel con Tabs + List + Actions
- NotificationItem: Avatar + Content + Time + Actions

Features:
- Tabs para filtrar (All, Unread, Mentions)
- Bulk actions: Mark all read, Clear all
- Individual actions: Mark read, Delete
- Infinite scroll o "Load more"
- Empty state

Styling:
- Unread: Background diferente + dot indicator
- Max height con scroll
- Portal rendering
```

#### TASK-NOT-003: Estilos + Tests + Stories + Export

---

### 3.16 Task List - User Menu

**Estimación:** 3-4 horas

#### TASK-USR-001: Generar estructura
```bash
pnpm create:comp UserMenu
```

#### TASK-USR-002: Implementar componente

**Prompt para Claude:**
```
Implementa UserMenu:

Props: user (name, email, avatar, role), menuItems (array), onLogout, accountSwitcher

Estructura:
- Trigger: Avatar + Name + Chevron
- Dropdown:
  - Header: Avatar + Name + Email + Role badge
  - Menu items con icons
  - Dividers entre grupos
  - Logout destacado
  - Account switcher (optional)

Menu items:
{
  label: string,
  icon: ReactNode,
  href?: string,
  onClick?: () => void,
  divider?: boolean
}

Features:
- Theme toggle inline
- Keyboard navigation
- Close on outside click
```

#### TASK-USR-003: Estilos + Tests + Stories + Export

---

### 3.17 Final Phase 4 Tasks

#### TASK-UI4-001: Integration testing

```bash
pnpm test --run
pnpm build
pnpm typecheck
pnpm lint
```

**Verificar:**
- [ ] Tests >85% coverage
- [ ] Build <50kb adicionales gzipped
- [ ] 0 errores TypeScript/ESLint
- [ ] Todos los componentes en Storybook

---

#### TASK-UI4-002: Layout composition examples

**Crear ejemplos completos:**
- Dashboard layout: Navbar + Sidebar + Content + Footer
- App layout: Navbar + Content (sin sidebar)
- Profile page: Con Avatar + Tabs + Lists

---

#### TASK-UI4-003: Actualizar documentación

**Archivos:**
- `README.md`: Agregar Fase 4 componentes
- `CHANGELOG.md`: v1.5.0 release notes
- `docs/NAVIGATION.md`: Guía de uso de Navbar/Sidebar

---

#### TASK-UI4-004: Preparar release

```bash
# package.json → 1.5.0
git add .
git commit -m "feat: Fase 4 - UI Core & Navigation (Avatar, Progress, Navbar, Sidebar, etc.)"
git tag v1.5.0
git push origin main --tags
```

---

## 📊 Summary

### Timeline estimado

| Componente | Horas | Complejidad |
|------------|-------|-------------|
| Avatar/AvatarGroup | 3-4h | Media |
| Progress Bar | 2-3h | Baja |
| CircularProgress | 3-4h | Media |
| Skeleton | 2-3h | Baja |
| Spinner | 2-3h | Baja |
| Empty State | 2h | Baja |
| Divider | 1h | Baja |
| Chip | 2h | Baja |
| Breadcrumbs | 2-3h | Media |
| Pagination | 4-5h | Alta |
| List/ListItem | 4-5h | Media |
| Timeline | 3-4h | Media |
| Navbar | 6-7h | Alta |
| Sidebar | 7-8h | Alta |
| Footer | 2-3h | Baja |
| Notification Center | 5-6h | Alta |
| User Menu | 3-4h | Media |
| Integration/Docs | 3-4h | - |

**Total: 47-59 horas (~6-8 días de trabajo)**

### Dependencies

```
Fase 3 Complete
    ↓
├─ UI Core (independientes) ─────────┐
│  - Avatar                          │
│  - Progress                        │
│  - CircularProgress                │
│  - Skeleton                        ├─→ Integration
│  - Spinner                         │
│  - Empty State                     │
│  - Divider                         │
│  - Chip                            │
│  - Breadcrumbs                     │
│  - Pagination                      │
│  - List                            │
│  - Timeline                        │
└─ Navegación (interdependientes) ───┘
   - Navbar (usa Avatar, Badge, Dropdown)
   - Sidebar (usa Avatar, Badge, Tooltip)
   - Footer
   - NotificationCenter (usa Avatar, Badge, List)
   - UserMenu (usa Avatar, Dropdown)
    ↓
  Documentation
    ↓
  Release v1.5.0
```

### Success Metrics

- ✅ 17 componentes UI Core + Navegación
- ✅ >85% test coverage
- ✅ Sistema de navegación completo
- ✅ Bundle <50kb adicionales
- ✅ Componibles entre sí (Navbar + Sidebar)
- ✅ Mobile responsive
- ✅ Publicado como v1.5.0

---

## 🎯 Próximos pasos

**Después de Fase 4:**
1. Fase 5: Cards especializadas + Gráficos avanzados
2. Fase 6: Features enterprise (Kanban, Calendar, etc.)
3. Considerar extraer Navbar+Sidebar a package separado

---

**¿Listo para empezar Fase 4 después de completar Fase 3?**
