# 🏗️ Arquitectura de Componentes

**Documento:** Guía de estructura y estándares para componentes  
**Fecha:** 2 de Febrero, 2026  
**Versión:** 1.0

---

## 📑 Tabla de Contenidos

1. [Estructura Estándar](#estructura-estándar)
2. [Checklist de Componente](#checklist-de-componente)
3. [Mejores Prácticas](#mejores-prácticas)
4. [Ejemplos de Estructura](#ejemplos-de-estructura)

---

## Estructura Estándar

Cada componente debe seguir esta estructura de carpeta:

```
src/components/ComponentName/
├── ComponentName.tsx                    # Componente principal
├── ComponentName.module.css             # Estilos con variables CSS
├── ComponentName.test.tsx               # Tests unitarios
├── ComponentName.property.test.tsx      # Property tests (fast-check)
├── ComponentName.stories.tsx            # Storybook stories
└── index.ts                             # Exports públicos
```

### Descripción de Archivos

#### `ComponentName.tsx`
- Componente React principal
- TypeScript types definidos
- Props interface documentada
- Componente funcional con hooks
- Accesibilidad (ARIA attributes)
- Keyboard navigation (si aplica)

#### `ComponentName.module.css`
- Estilos con CSS Modules
- Variables CSS para todos los valores
- No hardcoded values
- Soporte para dark mode
- Responsive design
- Transiciones suaves

#### `ComponentName.test.tsx`
- Tests unitarios con Vitest
- Cobertura mínima: 80%
- Casos de uso principales
- Edge cases
- Accesibilidad
- Interacciones

#### `ComponentName.property.test.tsx`
- Property tests con fast-check
- Generación aleatoria de props
- Invariantes del componente
- Casos extremos

#### `ComponentName.stories.tsx`
- Mínimo 5 stories
- Variantes principales
- Estados (default, hover, active, disabled, etc.)
- Temas (Default, Fintech, Healthcare)
- Responsive
- Documentación

#### `index.ts`
- Exports del componente
- Exports de types
- Exports de hooks (si aplica)

---

## Checklist de Componente

### ✅ Estructura

- [ ] Carpeta creada en `src/components/ComponentName/`
- [ ] Archivo principal `ComponentName.tsx`
- [ ] Archivo de estilos `ComponentName.module.css`
- [ ] Archivo de tests `ComponentName.test.tsx`
- [ ] Archivo de property tests `ComponentName.property.test.tsx`
- [ ] Archivo de stories `ComponentName.stories.tsx`
- [ ] Archivo de exports `index.ts`

### ✅ TypeScript

- [ ] Props interface definida
- [ ] Tipos genéricos (si aplica)
- [ ] Return type definido
- [ ] No `any` types
- [ ] Tipos reutilizables en `src/types/`
- [ ] Documentación JSDoc

### ✅ Estilos

- [ ] CSS Modules importado
- [ ] Variables CSS para colores
- [ ] Variables CSS para spacing
- [ ] Variables CSS para tipografía
- [ ] Variables CSS para animaciones
- [ ] Soporte dark mode
- [ ] Responsive design
- [ ] No valores hardcodeados

### ✅ Accesibilidad

- [ ] ARIA labels (si necesario)
- [ ] ARIA roles (si necesario)
- [ ] Keyboard navigation
- [ ] Focus management
- [ ] Semantic HTML
- [ ] Color contrast (WCAG AA)
- [ ] Screen reader friendly

### ✅ Tests

- [ ] Tests unitarios (>80% coverage)
- [ ] Property tests
- [ ] Tests de accesibilidad
- [ ] Tests de interacción
- [ ] Tests de responsive
- [ ] Todos los tests pasando

### ✅ Storybook

- [ ] Mínimo 5 stories
- [ ] Story de default
- [ ] Story de variantes
- [ ] Story de estados
- [ ] Story de temas
- [ ] Story de responsive
- [ ] Documentación en stories
- [ ] Controles en Storybook

### ✅ Documentación

- [ ] README en carpeta (opcional)
- [ ] JSDoc en componente
- [ ] Comentarios en código complejo
- [ ] Ejemplos de uso
- [ ] Props documentadas

### ✅ Performance

- [ ] Componente memoizado (si aplica)
- [ ] Callbacks memoizados (si aplica)
- [ ] No re-renders innecesarios
- [ ] Bundle size optimizado

### ✅ Integración

- [ ] Exportado en `src/index.ts`
- [ ] Agregado a Storybook
- [ ] Agregado a documentación
- [ ] Agregado a matriz de variables CSS

---

## Mejores Prácticas

### 1. Componentes Funcionales

```typescript
// ✅ BIEN: Componente funcional con tipos
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick,
}) => {
  return (
    <button
      className={cn(styles.button, styles[variant], styles[size])}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
```

### 2. CSS Modules con Variables

```css
/* ✅ BIEN: Variables CSS */
.button {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  padding: var(--spacing-3) var(--spacing-4);
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
  border: none;
  cursor: pointer;
}

.button:hover {
  background-color: var(--color-primary-600);
}

.button:active {
  background-color: var(--color-primary-700);
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### 3. Accesibilidad

```typescript
// ✅ BIEN: ARIA attributes
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  disabled = false,
  children,
  onClick,
  ariaLabel,
}) => {
  return (
    <button
      className={cn(styles.button, styles[variant])}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
};
```

### 4. Tests Unitarios

```typescript
// ✅ BIEN: Tests completos
describe('Button', () => {
  it('renders with children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalled();
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('applies variant class', () => {
    render(<Button variant="secondary">Click me</Button>);
    expect(screen.getByRole('button')).toHaveClass(styles.secondary);
  });
});
```

### 5. Property Tests

```typescript
// ✅ BIEN: Property tests con fast-check
describe('Button - Property Tests', () => {
  it('always renders without crashing', () => {
    fc.assert(
      fc.property(
        fc.string(),
        fc.oneof(
          fc.constant('primary'),
          fc.constant('secondary'),
          fc.constant('ghost')
        ),
        (text, variant) => {
          const { container } = render(
            <Button variant={variant as any}>{text}</Button>
          );
          expect(container).toBeInTheDocument();
        }
      )
    );
  });
});
```

### 6. Storybook Stories

```typescript
// ✅ BIEN: Stories completas
export default {
  title: 'Button',
  component: Button,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
} as Meta<typeof Button>;

export const Primary: StoryObj<typeof Button> = {
  args: {
    variant: 'primary',
    children: 'Primary Button',
  },
};

export const Secondary: StoryObj<typeof Button> = {
  args: {
    variant: 'secondary',
    children: 'Secondary Button',
  },
};

export const Disabled: StoryObj<typeof Button> = {
  args: {
    disabled: true,
    children: 'Disabled Button',
  },
};

export const AllVariants: StoryObj<typeof Button> = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};
```

### 7. Responsive Design

```css
/* ✅ BIEN: Responsive con variables */
.button {
  padding: var(--spacing-2) var(--spacing-3);
  font-size: var(--font-size-sm);
}

@media (min-width: 640px) {
  .button {
    padding: var(--spacing-3) var(--spacing-4);
    font-size: var(--font-size-base);
  }
}

@media (min-width: 1024px) {
  .button {
    padding: var(--spacing-4) var(--spacing-6);
    font-size: var(--font-size-lg);
  }
}
```

### 8. Dark Mode

```css
/* ✅ BIEN: Dark mode automático */
.button {
  background-color: var(--color-primary-500);
  color: white;
}

@media (prefers-color-scheme: dark) {
  .button {
    background-color: var(--color-primary-600);
    color: white;
  }
}
```

---

## Ejemplos de Estructura

### Ejemplo 1: Button

```
src/components/Button/
├── Button.tsx
│   ├── Props interface
│   ├── Componente funcional
│   ├── ARIA attributes
│   └── Keyboard support
├── Button.module.css
│   ├── Estilos base
│   ├── Variantes (primary, secondary, ghost)
│   ├── Tamaños (sm, md, lg)
│   ├── Estados (hover, active, disabled)
│   └── Dark mode
├── Button.test.tsx
│   ├── Render tests
│   ├── Click tests
│   ├── Disabled tests
│   ├── Variant tests
│   └── Accessibility tests
├── Button.property.test.tsx
│   ├── Random props
│   ├── Invariants
│   └── Edge cases
├── Button.stories.tsx
│   ├── Primary story
│   ├── Secondary story
│   ├── Ghost story
│   ├── Disabled story
│   ├── All variants story
│   ├── All sizes story
│   └── Theme comparison story
└── index.ts
    ├── export Button
    └── export ButtonProps
```

### Ejemplo 2: Input

```
src/components/Input/
├── Input.tsx
│   ├── Props interface
│   ├── Componente funcional
│   ├── Ref forwarding
│   ├── ARIA attributes
│   ├── Keyboard support
│   └── Error handling
├── Input.module.css
│   ├── Estilos base
│   ├── Tamaños (sm, md, lg)
│   ├── Estados (focus, error, success, disabled)
│   ├── Icons
│   └── Dark mode
├── Input.test.tsx
│   ├── Render tests
│   ├── Input tests
│   ├── Error tests
│   ├── Disabled tests
│   ├── Icon tests
│   └── Accessibility tests
├── Input.property.test.tsx
│   ├── Random input values
│   ├── Invariants
│   └── Edge cases
├── Input.stories.tsx
│   ├── Default story
│   ├── With placeholder story
│   ├── With error story
│   ├── With success story
│   ├── Disabled story
│   ├── With icon story
│   ├── All sizes story
│   └── Theme comparison story
└── index.ts
    ├── export Input
    └── export InputProps
```

### Ejemplo 3: Modal

```
src/components/Modal/
├── Modal.tsx
│   ├── Props interface
│   ├── Componente funcional
│   ├── Portal rendering
│   ├── Focus trap
│   ├── Scroll lock
│   ├── ARIA attributes
│   ├── Keyboard support (ESC)
│   └── Click outside handling
├── Modal.module.css
│   ├── Backdrop
│   ├── Modal container
│   ├── Header, body, footer
│   ├── Animaciones (fade, slide)
│   ├── Z-index
│   └── Dark mode
├── Modal.test.tsx
│   ├── Render tests
│   ├── Open/close tests
│   ├── Click outside tests
│   ├── ESC key tests
│   ├── Focus trap tests
│   ├── Scroll lock tests
│   └── Accessibility tests
├── Modal.property.test.tsx
│   ├── Random props
│   ├── Invariants
│   └── Edge cases
├── Modal.stories.tsx
│   ├── Default story
│   ├── With header story
│   ├── With footer story
│   ├── Large story
│   ├── Centered story
│   ├── Scrollable story
│   └── Theme comparison story
└── index.ts
    ├── export Modal
    ├── export ModalHeader
    ├── export ModalBody
    ├── export ModalFooter
    └── export ModalProps
```

---

## 📋 Validación de Componentes

### Checklist Rápido

Antes de hacer commit, verifica:

```bash
# 1. Tests pasando
pnpm test --run

# 2. TypeScript sin errores
pnpm tsc --noEmit

# 3. Linting sin errores
pnpm lint

# 4. Build exitoso
pnpm build

# 5. Storybook funcionando
pnpm storybook
```

### Validación Manual

- [ ] Componente funciona en todos los temas
- [ ] Componente es responsive
- [ ] Componente es accesible
- [ ] Componente tiene documentación
- [ ] Componente tiene tests
- [ ] Componente tiene stories
- [ ] Componente está exportado

---

## 🎯 Conclusión

Seguir esta arquitectura garantiza:
- ✅ Consistencia en todos los componentes
- ✅ Calidad de código
- ✅ Accesibilidad
- ✅ Testabilidad
- ✅ Mantenibilidad
- ✅ Documentación

---

**Documento creado:** 2 de Febrero, 2026  
**Versión:** 1.0  
**Estado:** Completo
