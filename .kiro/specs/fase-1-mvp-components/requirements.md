# Requirements Document

## Introduction

Este documento define los requisitos para implementar los 5 componentes MVP de la librería @oopart.cl/ui-componentes. Estos componentes forman la base del design system con soporte completo para theming multi-cliente (default, fintech, healthcare) y dark mode.

El proyecto ya cuenta con:
- Sistema de theming completo con CSS Variables
- ThemeProvider y useTheme implementados
- CLI para generar componentes (`pnpm create:comp`)
- Storybook configurado
- Vitest + React Testing Library

## Glossary

- **Button**: Componente de botón interactivo con múltiples variantes y estados
- **Input**: Campo de entrada de texto con validación y feedback visual
- **Card**: Contenedor versátil para agrupar información relacionada
- **Typography**: Sistema tipográfico con componentes Heading, Text y Label
- **Select**: Dropdown para selección de opciones con navegación por teclado
- **CSS_Variables**: Variables CSS definidas en src/themes/tokens/ que permiten theming dinámico
- **CSS_Modules**: Sistema de estilos aislados por componente (.module.css)
- **cn_Helper**: Utilidad para combinar classNames de forma condicional
- **Portal**: Técnica React para renderizar elementos fuera del árbol DOM padre
- **WCAG_2.1_AA**: Estándar de accesibilidad web nivel AA

## Requirements

### Requirement 1: Button Component

**User Story:** As a developer, I want a Button component with multiple variants and states, so that I can create consistent interactive elements across the application.

#### Acceptance Criteria

1. THE Button SHALL support 4 variants: primary, secondary, outline, ghost
2. THE Button SHALL support 3 sizes: sm, md, lg
3. WHEN disabled prop is true, THE Button SHALL display disabled visual state and prevent click events
4. WHEN loading prop is true, THE Button SHALL display a spinner animation and prevent click events
5. THE Button SHALL accept leftIcon and rightIcon props for icon placement
6. WHEN the user presses Tab, THE Button SHALL receive visible focus indicator
7. WHEN the user presses Enter or Space on a focused Button, THE Button SHALL trigger onClick
8. THE Button SHALL use CSS Variables from the theming system (never hardcoded values)
9. THE Button SHALL support fullWidth prop for 100% width rendering
10. THE Button SHALL support forwardRef for DOM access
11. THE Button SHALL include aria-busy attribute when loading
12. THE Button SHALL include aria-label prop for accessibility

### Requirement 2: Input Component

**User Story:** As a developer, I want an Input component with validation states and labels, so that I can build accessible forms with consistent styling.

#### Acceptance Criteria

1. THE Input SHALL support types: text, email, password, number, tel, url
2. THE Input SHALL support states: default, error, success, disabled
3. THE Input SHALL accept label prop that renders an associated label element
4. THE Input SHALL accept placeholder prop for placeholder text
5. THE Input SHALL accept helperText prop for descriptive text below the input
6. WHEN error prop is true, THE Input SHALL display errorMessage and apply error styling
7. WHEN success prop is true, THE Input SHALL apply success styling
8. THE Input SHALL accept leftIcon and rightIcon props for decorative icons
9. THE Input SHALL support controlled (value/onChange) and uncontrolled (defaultValue) modes
10. THE Input SHALL use htmlFor to associate label with input element
11. WHEN error is true, THE Input SHALL set aria-invalid and aria-describedby attributes
12. THE Input SHALL support forwardRef for DOM access
13. THE Input SHALL use CSS Variables from the theming system

### Requirement 3: Card Component

**User Story:** As a developer, I want a Card component with composable sub-components, so that I can create flexible content containers.

#### Acceptance Criteria

1. THE Card SHALL support composition with CardHeader, CardBody, and CardFooter sub-components
2. THE Card SHALL support 3 variants: elevated, outlined, flat
3. WHEN clickable prop is true, THE Card SHALL display hover state and trigger onClick
4. THE CardHeader SHALL accept avatar and action props for additional content
5. THE CardFooter SHALL accept align prop with values: left, center, right, space-between
6. THE Card SHALL use CSS Variables for shadows, borders, and backgrounds
7. WHEN clickable is true, THE Card SHALL have cursor pointer and interactive hover effects
8. THE Card SHALL export all sub-components individually

### Requirement 4: Typography Component

**User Story:** As a developer, I want Typography components (Heading, Text, Label), so that I can maintain consistent text hierarchy across the application.

#### Acceptance Criteria

1. THE Heading SHALL accept level prop (1-6) that renders semantic HTML elements (h1-h6)
2. THE Heading SHALL accept size prop for visual sizing independent of semantic level
3. THE Text SHALL accept size prop with values: xs, sm, base, lg, xl
4. THE Typography components SHALL accept weight prop: normal, medium, semibold, bold
5. THE Typography components SHALL accept color prop: default, muted, primary, secondary
6. THE Typography components SHALL accept align prop: left, center, right
7. THE Label SHALL accept htmlFor prop to associate with form elements
8. THE Label SHALL accept required prop to display required indicator
9. THE Typography components SHALL use CSS Variables for font-family, font-size, and colors

### Requirement 5: Select Component

**User Story:** As a developer, I want a Select component with keyboard navigation, so that I can create accessible dropdown selections.

#### Acceptance Criteria

1. THE Select SHALL accept options prop as array of {value, label, disabled?, icon?} objects
2. THE Select SHALL support controlled (value/onChange) and uncontrolled (defaultValue) modes
3. WHEN user clicks the trigger, THE Select SHALL open dropdown menu
4. WHEN user presses Arrow Down/Up, THE Select SHALL navigate through options
5. WHEN user presses Enter, THE Select SHALL select the highlighted option
6. WHEN user presses Escape, THE Select SHALL close the dropdown
7. WHEN user clicks outside, THE Select SHALL close the dropdown
8. THE Select SHALL support states: default, error, disabled
9. THE Select SHALL accept label, placeholder, helperText, and errorMessage props
10. THE Select SHALL render dropdown using Portal to avoid overflow issues
11. THE Select SHALL set appropriate ARIA attributes (role="combobox", aria-expanded, aria-controls)
12. THE Select SHALL use CSS Variables from the theming system

### Requirement 6: Testing Standards

**User Story:** As a developer, I want comprehensive test coverage, so that I can ensure component reliability.

#### Acceptance Criteria

1. THE test suite SHALL achieve >80% code coverage for each component
2. THE tests SHALL verify rendering with all prop combinations
3. THE tests SHALL verify user interactions (click, keyboard)
4. THE tests SHALL verify accessibility attributes
5. THE tests SHALL use Vitest and React Testing Library

### Requirement 7: Documentation Standards

**User Story:** As a developer, I want Storybook documentation, so that I can understand and use components effectively.

#### Acceptance Criteria

1. THE Storybook stories SHALL demonstrate all variants and states
2. THE Storybook stories SHALL include interactive controls
3. THE Storybook stories SHALL include code examples
4. THE Storybook stories SHALL use autodocs tag for automatic documentation

### Requirement 8: Technical Standards

**User Story:** As a developer, I want consistent technical implementation, so that the codebase remains maintainable.

#### Acceptance Criteria

1. THE components SHALL use CSS Modules with .module.css extension
2. THE components SHALL use cn() helper for className composition
3. THE components SHALL never hardcode color, spacing, or typography values
4. THE components SHALL use TypeScript with strict mode
5. THE components SHALL include JSDoc comments on all public props
6. THE components SHALL comply with WCAG 2.1 Level AA accessibility standards
