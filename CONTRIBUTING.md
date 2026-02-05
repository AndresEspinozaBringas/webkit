<!--
Ruta: CONTRIBUTING.md
Guía de contribución al proyecto
-->

# Guía de Contribución

¡Gracias por tu interés en contribuir a @oopart.cl/ui-componentes! 🎉

## 📋 Antes de empezar

1. **Familiarízate con el proyecto**:
   - Lee el [README.md](./README.md)
   - Revisa la [Guía de Theming](./docs/THEMING.md)
   - Explora Storybook: `pnpm dev`

2. **Setup del entorno**:
   - Sigue la guía de instalación: [Mac](./docs/SETUP-MAC.md) | [Windows](./docs/SETUP-WINDOWS.md)

## 🔄 Workflow de desarrollo

### 1. Crear un componente nuevo

```bash
# Generar estructura base
pnpm create:comp ComponentName

# Para componentes en subcarpetas
pnpm create:comp Input --dir forms
```

Esto genera automáticamente:
- `ComponentName.tsx` - Componente React
- `ComponentName.module.css` - Estilos
- `ComponentName.test.tsx` - Tests
- `ComponentName.stories.tsx` - Storybook story
- `index.ts` - Exports

### 2. Desarrollo

```bash
# Iniciar Storybook
pnpm dev

# En otra terminal - tests en watch mode
pnpm test
```

### 3. Implementación

**Estructura del componente:**

```tsx
// ComponentName.tsx
import React from 'react';
import { cn } from '@/utils';
import styles from './ComponentName.module.css';

export interface ComponentNameProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

export function ComponentName({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
  ...props
}: ComponentNameProps) {
  return (
    <div
      className={cn(
        styles.componentname,
        styles[`componentname--${variant}`],
        disabled && styles['componentname--disabled'],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
```

**Estilos con CSS Variables:**

```css
/* ComponentName.module.css */
.componentname {
  font-family: var(--font-family-sans);
  color: var(--color-foreground);
  background: var(--color-background);
  transition: var(--transition-base);
}

.componentname--primary {
  background: var(--color-primary-500);
  color: white;
}
```

### 4. Tests

**Cobertura mínima requerida: 80%**

```tsx
// ComponentName.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('renders with default props', () => {
    render(<ComponentName>Test</ComponentName>);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('applies variant styles', () => {
    const { container } = render(
      <ComponentName variant="secondary">Test</ComponentName>
    );
    expect(container.firstChild).toHaveClass('componentname--secondary');
  });
});
```

### 5. Storybook Stories

```tsx
// ComponentName.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from './ComponentName';

const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  tags: ['autodocs'],
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: 'primary', children: 'Primary' },
};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Secondary' },
};
```

### 6. Exportar componente

```tsx
// src/index.ts
export { ComponentName } from './components/ComponentName';
export type { ComponentNameProps } from './components/ComponentName';
```

### 7. Quality checks

```bash
# TypeScript check
pnpm typecheck

# Linting
pnpm lint:fix

# Tests
pnpm test --run

# Build
pnpm build
```

## 📏 Estándares de código

### Naming conventions

- **Componentes**: PascalCase (`Button`, `InputField`)
- **Props interfaces**: `ComponentNameProps`
- **CSS classes**: kebab-case (`button`, `input-field`)
- **CSS variables**: kebab-case (`--color-primary-500`)
- **Archivos**: PascalCase para componentes, kebab-case para utils

### Props API

**Siempre incluir:**
- `className?: string` - Para estilos adicionales
- `children?: React.ReactNode` - Para contenido
- Props estándar HTML con spread `{...props}`

**Props comunes:**
- `variant?: 'primary' | 'secondary' | ...`
- `size?: 'sm' | 'md' | 'lg'`
- `disabled?: boolean`

### Accesibilidad

- Usar atributos ARIA apropiados
- Navegación por teclado funcional
- Ratio de contraste WCAG AA (4.5:1)
- Focus visible

```tsx
<button
  aria-label="Close dialog"
  aria-disabled={disabled}
  tabIndex={disabled ? -1 : 0}
>
```

### Performance

- Evita re-renders innecesarios con `React.memo` cuando sea apropiado
- Usa `useCallback` y `useMemo` estratégicamente
- CSS modules para estilos aislados

## 🐛 Reportar bugs

Crea un issue incluyendo:
1. **Descripción clara del problema**
2. **Pasos para reproducir**
3. **Comportamiento esperado vs actual**
4. **Screenshots** (si aplica)
5. **Entorno**: OS, Node version, browser

## ✅ Pull Requests

1. **Fork** el repositorio
2. **Crea una branch**: `git checkout -b feature/componente-nuevo`
3. **Commits descriptivos**: `feat: add Button component`
4. **Push**: `git push origin feature/componente-nuevo`
5. **Crea PR** con descripción detallada

**Checklist del PR:**
- [ ] Tests pasan (`pnpm test`)
- [ ] Linting correcto (`pnpm lint`)
- [ ] TypeScript compila (`pnpm typecheck`)
- [ ] Build exitoso (`pnpm build`)
- [ ] Storybook story creado
- [ ] Documentación actualizada

## 📝 Commit messages

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add Button component
fix: correct Input border color in dark mode
docs: update theming guide
style: format code with prettier
refactor: simplify ThemeProvider logic
test: add tests for Card component
chore: update dependencies
```

## 🎯 Prioridades actuales

Ver el [Project Board](https://github.com/TU_USUARIO/ui-kit/projects) para tareas pendientes.

## 💬 Preguntas

Si tienes dudas, abre un [Discussion](https://github.com/TU_USUARIO/ui-kit/discussions).

---

¡Gracias por contribuir! 🚀
