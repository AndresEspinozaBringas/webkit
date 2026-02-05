# Requirements Document

## Introduction

Este documento define los requisitos para implementar los 8 componentes intermedios de la librería @oopart.cl/ui-componentes (Fase 2). Estos componentes expanden la funcionalidad del design system con elementos de navegación, feedback visual, y sistemas de layout.

Pre-requisito: Fase 1 MVP completada (Button, Input, Card, Typography, Select) ✅

El proyecto utiliza:
- React 18 con TypeScript estricto
- CSS Modules con CSS Variables para theming
- Vitest + React Testing Library + fast-check para testing
- Storybook 8 para documentación

## Glossary

- **Modal**: Ventana overlay que requiere atención del usuario, con focus trap y scroll lock
- **Portal**: Técnica React para renderizar elementos fuera del árbol DOM padre (createPortal)
- **Focus_Trap**: Patrón que mantiene el foco del teclado dentro de un contenedor
- **Scroll_Lock**: Técnica para prevenir scroll del body cuando un modal está abierto
- **Checkbox**: Control de selección múltiple con estados checked, unchecked, indeterminate
- **RadioGroup**: Grupo de opciones mutuamente excluyentes
- **Switch**: Control toggle on/off con visual de slider
- **Badge**: Indicador visual pequeño para notificaciones o estados
- **Alert**: Mensaje de feedback contextual para informar estados importantes
- **Toast**: Notificación temporal no-intrusiva que aparece y desaparece automáticamente
- **ToastProvider**: Contexto React que provee el sistema de toasts a la aplicación
- **Grid**: Sistema de layout basado en CSS Grid con columnas responsivas
- **Flex**: Sistema de layout basado en CSS Flexbox
- **Stack**: Alias de Flex con dirección vertical por defecto
- **Tabs**: Navegación por pestañas para organizar contenido relacionado
- **Accordion**: Contenedor expandible/colapsable para mostrar contenido progresivamente
- **Compound_Component**: Patrón donde múltiples componentes trabajan juntos compartiendo estado
- **ARIA**: Atributos de accesibilidad para tecnologías asistivas

## Requirements

### Requirement 1: Modal/Dialog Component

**User Story:** As a developer, I want a Modal component with focus trap and portal rendering, so that I can create accessible overlay dialogs for important user interactions.

#### Acceptance Criteria

1. THE Modal SHALL render using Portal (createPortal to document.body)
2. THE Modal SHALL support compound components: Modal, ModalHeader, ModalBody, ModalFooter
3. THE Modal SHALL support sizes: sm (400px), md (600px), lg (800px), xl (1000px), full
4. WHEN open prop is true, THE Modal SHALL display with overlay and content
5. WHEN open prop is false, THE Modal SHALL not render any content
6. WHEN closeOnEsc prop is true AND user presses Escape, THE Modal SHALL call onOpenChange(false)
7. WHEN closeOnOverlayClick prop is true AND user clicks overlay, THE Modal SHALL call onOpenChange(false)
8. WHEN Modal is open, THE Modal SHALL trap focus within the modal content (Tab cycles inside)
9. WHEN Modal is open, THE Modal SHALL lock body scroll (preventScroll prop)
10. THE Modal SHALL apply fade and scale animations on open/close
11. THE Modal SHALL set role="dialog", aria-modal="true", and aria-labelledby attributes
12. THE ModalHeader SHALL support closeButton prop to render X button
13. THE ModalFooter SHALL support align prop: left, center, right, space-between
14. THE Modal SHALL respect prefers-reduced-motion for animations

### Requirement 2: Checkbox Component

**User Story:** As a developer, I want a Checkbox component with indeterminate state support, so that I can build accessible multi-selection forms.

#### Acceptance Criteria

1. THE Checkbox SHALL support states: checked, unchecked, indeterminate, disabled
2. THE Checkbox SHALL support controlled mode (checked/onChange) and uncontrolled mode (defaultChecked)
3. WHEN user clicks the Checkbox, THE Checkbox SHALL toggle checked state
4. WHEN indeterminate prop is true, THE Checkbox SHALL display indeterminate visual (dash icon)
5. WHEN disabled prop is true, THE Checkbox SHALL prevent interaction and apply disabled styling
6. THE Checkbox SHALL accept label prop that renders associated label text
7. THE Checkbox SHALL set aria-checked attribute ("true", "false", or "mixed" for indeterminate)
8. THE Checkbox SHALL display smooth animation on state transitions
9. THE Checkbox SHALL show visible focus indicator on keyboard focus

### Requirement 3: RadioGroup Component

**User Story:** As a developer, I want a RadioGroup component with keyboard navigation, so that I can build accessible single-selection option groups.

#### Acceptance Criteria

1. THE RadioGroup SHALL accept options prop as array of {value, label, disabled?} objects
2. THE RadioGroup SHALL support controlled mode (value/onChange) and uncontrolled mode (defaultValue)
3. WHEN user clicks a Radio option, THE RadioGroup SHALL select that option and call onChange
4. WHEN user presses Arrow Down/Right, THE RadioGroup SHALL move focus to next option
5. WHEN user presses Arrow Up/Left, THE RadioGroup SHALL move focus to previous option
6. THE RadioGroup SHALL support orientation prop: horizontal, vertical
7. THE RadioGroup SHALL set role="radiogroup" on container
8. THE Radio options SHALL set role="radio" and aria-checked attributes
9. THE RadioGroup SHALL display smooth animation on selection change
10. WHEN an option is disabled, THE RadioGroup SHALL skip it during keyboard navigation

### Requirement 4: Switch Component

**User Story:** As a developer, I want a Switch component with toggle slider visual, so that I can build accessible on/off controls.

#### Acceptance Criteria

1. THE Switch SHALL display toggle slider visual (track + thumb)
2. THE Switch SHALL support sizes: sm, md, lg
3. THE Switch SHALL support controlled mode (checked/onChange) and uncontrolled mode (defaultChecked)
4. WHEN user clicks the Switch, THE Switch SHALL toggle state and call onChange
5. WHEN disabled prop is true, THE Switch SHALL prevent interaction and apply disabled styling
6. THE Switch SHALL accept label prop that renders associated label text
7. THE Switch SHALL set role="switch" and aria-checked attributes
8. THE Switch SHALL display smooth sliding animation on toggle
9. THE Switch SHALL show visible focus indicator on keyboard focus

### Requirement 5: Badge Component

**User Story:** As a developer, I want a Badge component with multiple variants, so that I can display status indicators and notification counts.

#### Acceptance Criteria

1. THE Badge SHALL support variants: solid, outline, soft
2. THE Badge SHALL support colors: primary, secondary, success, warning, error, info, neutral
3. THE Badge SHALL support sizes: sm, md, lg
4. WHEN dot prop is true, THE Badge SHALL render as small dot without content
5. WHEN max prop is set AND children is a number exceeding max, THE Badge SHALL display "{max}+"
6. WHEN removable prop is true, THE Badge SHALL display X button and call onRemove when clicked
7. WHEN showZero prop is false AND children is 0, THE Badge SHALL not render
8. THE Badge SHALL use CSS Variables for all colors and styling

### Requirement 6: Alert Component

**User Story:** As a developer, I want an Alert component with compound pattern, so that I can display contextual feedback messages.

#### Acceptance Criteria

1. THE Alert SHALL support types: success, warning, error, info
2. THE Alert SHALL support variants: filled, outlined, soft
3. THE Alert SHALL support compound components: Alert, AlertTitle, AlertDescription
4. WHEN icon prop is true or undefined, THE Alert SHALL display auto-icon based on type
5. WHEN icon prop is a ReactNode, THE Alert SHALL display the custom icon
6. WHEN icon prop is false, THE Alert SHALL not display any icon
7. WHEN closable prop is true, THE Alert SHALL display X button and call onClose when clicked
8. THE Alert SHALL set role="alert" for error type and role="status" for other types
9. THE Alert SHALL use CSS Variables for all colors and styling

### Requirement 7: Toast Component

**User Story:** As a developer, I want a Toast notification system with provider and hook, so that I can display temporary notifications programmatically.

#### Acceptance Criteria

1. THE ToastProvider SHALL provide toast context to child components
2. THE useToast hook SHALL return toast(), dismiss(), and dismissAll() functions
3. WHEN toast() is called, THE system SHALL add a new toast with unique ID
4. THE Toast SHALL support types: success, warning, error, info
5. THE ToastProvider SHALL support position prop: top-left, top-center, top-right, bottom-left, bottom-center, bottom-right
6. WHEN duration is set (default 5000ms), THE Toast SHALL auto-dismiss after duration
7. WHEN duration is 0, THE Toast SHALL not auto-dismiss
8. THE ToastProvider SHALL support maxToasts prop to limit simultaneous toasts (default 3)
9. WHEN user clicks close button, THE Toast SHALL dismiss immediately
10. THE Toast SHALL render using Portal (createPortal to document.body)
11. THE Toast SHALL display slide and fade animations on enter/exit
12. THE Toast SHALL support action prop with label and onClick for action button
13. THE Toast system SHALL not cause memory leaks when toasts are dismissed
14. THE Toast SHALL respect prefers-reduced-motion for animations

### Requirement 8: Grid Component

**User Story:** As a developer, I want a Grid component with responsive columns, so that I can create flexible layouts.

#### Acceptance Criteria

1. THE Grid SHALL support cols prop: 1, 2, 3, 4, 6, 12
2. THE Grid SHALL support gap prop using spacing tokens
3. THE Grid SHALL support responsive prop for breakpoint-specific columns
4. WHEN autoFill prop is true, THE Grid SHALL use CSS Grid auto-fill
5. WHEN autoFit prop is true, THE Grid SHALL use CSS Grid auto-fit
6. THE GridItem SHALL support colSpan prop: 1, 2, 3, 4, 6, 12
7. THE GridItem SHALL support rowSpan prop for multi-row spanning
8. THE Grid SHALL use CSS Grid for layout implementation

### Requirement 9: Flex Component

**User Story:** As a developer, I want Flex and Stack components, so that I can create flexible one-dimensional layouts.

#### Acceptance Criteria

1. THE Flex SHALL support direction prop: row, column, row-reverse, column-reverse
2. THE Flex SHALL support justify prop: start, center, end, space-between, space-around, space-evenly
3. THE Flex SHALL support align prop: start, center, end, stretch, baseline
4. THE Flex SHALL support gap prop using spacing tokens
5. THE Flex SHALL support wrap prop for flex-wrap behavior
6. THE Stack SHALL be an alias for Flex with direction="column" default
7. THE Stack SHALL support spacing prop (alias for gap)
8. THE Flex and Stack SHALL use CSS Flexbox for layout implementation

### Requirement 10: Tabs Component

**User Story:** As a developer, I want a Tabs component with keyboard navigation, so that I can organize content into accessible tabbed interfaces.

#### Acceptance Criteria

1. THE Tabs SHALL support compound components: Tabs, TabsList, TabsTrigger, TabsContent
2. THE Tabs SHALL support controlled mode (value/onChange) and uncontrolled mode (defaultValue)
3. THE Tabs SHALL support variants: underline, enclosed, soft
4. THE Tabs SHALL support orientation prop: horizontal, vertical
5. WHEN user clicks TabsTrigger, THE Tabs SHALL activate that tab and show corresponding TabsContent
6. WHEN orientation is horizontal AND user presses Arrow Left/Right, THE Tabs SHALL navigate between tabs
7. WHEN orientation is vertical AND user presses Arrow Up/Down, THE Tabs SHALL navigate between tabs
8. WHEN user presses Home, THE Tabs SHALL focus first tab
9. WHEN user presses End, THE Tabs SHALL focus last tab
10. WHEN lazy prop is true on TabsContent, THE content SHALL only mount on first activation
11. THE TabsList SHALL set role="tablist"
12. THE TabsTrigger SHALL set role="tab", aria-selected, and aria-controls attributes
13. THE TabsContent SHALL set role="tabpanel" and aria-labelledby attributes
14. THE Tabs SHALL display smooth transition animations between tabs

### Requirement 11: Accordion Component

**User Story:** As a developer, I want an Accordion component with expand/collapse animations, so that I can organize content into collapsible sections.

#### Acceptance Criteria

1. THE Accordion SHALL support compound components: Accordion, AccordionItem, AccordionTrigger, AccordionContent
2. THE Accordion SHALL support type prop: single (one item open), multiple (many items open)
3. THE Accordion SHALL support controlled mode (value/onChange) and uncontrolled mode (defaultValue)
4. WHEN type is "single", THE Accordion value SHALL be string
5. WHEN type is "multiple", THE Accordion value SHALL be string[]
6. WHEN collapsible prop is true AND type is "single", THE Accordion SHALL allow closing all items
7. WHEN user clicks AccordionTrigger, THE Accordion SHALL toggle that item's open state
8. WHEN user presses Enter or Space on AccordionTrigger, THE Accordion SHALL toggle that item
9. WHEN user presses Arrow Down, THE Accordion SHALL focus next trigger
10. WHEN user presses Arrow Up, THE Accordion SHALL focus previous trigger
11. THE AccordionTrigger SHALL display animated chevron icon (rotates on open)
12. THE AccordionContent SHALL display smooth height animation on expand/collapse
13. THE AccordionTrigger SHALL set aria-expanded and aria-controls attributes
14. THE AccordionContent SHALL set role="region" and aria-labelledby attributes
15. THE Accordion SHALL respect prefers-reduced-motion for animations

### Requirement 12: Testing Standards

**User Story:** As a developer, I want comprehensive test coverage, so that I can ensure component reliability.

#### Acceptance Criteria

1. THE test suite SHALL achieve >80% code coverage for each component
2. THE tests SHALL verify rendering with all prop combinations
3. THE tests SHALL verify user interactions (click, keyboard)
4. THE tests SHALL verify accessibility attributes (ARIA)
5. THE tests SHALL use Vitest and React Testing Library
6. THE property-based tests SHALL use fast-check with minimum 100 iterations
7. THE Modal tests SHALL verify focus trap and scroll lock behavior
8. THE Toast tests SHALL verify no memory leaks on dismiss

### Requirement 13: Documentation Standards

**User Story:** As a developer, I want Storybook documentation, so that I can understand and use components effectively.

#### Acceptance Criteria

1. THE Storybook stories SHALL demonstrate all variants and states
2. THE Storybook stories SHALL include interactive controls
3. THE Storybook stories SHALL include code examples
4. THE Storybook stories SHALL use autodocs tag for automatic documentation
5. THE Storybook stories SHALL demonstrate compound component composition

### Requirement 14: Non-Functional Requirements

**User Story:** As a developer, I want performant and accessible components, so that the design system meets quality standards.

#### Acceptance Criteria

1. THE Modal rendering time SHALL be less than 50ms
2. THE Toast system SHALL not cause memory leaks
3. THE animations SHALL run at 60fps
4. THE animations SHALL respect prefers-reduced-motion media query
5. THE touch targets SHALL be minimum 44x44px for mobile
6. THE components SHALL use CSS Variables (never hardcoded values)
7. THE components SHALL comply with WCAG 2.1 Level AA accessibility standards
