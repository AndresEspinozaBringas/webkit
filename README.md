<!--
Ruta: README.md
Documentación principal del proyecto
-->

# @oopart.cl/ui-componentes

Sistema de componentes UI reutilizables con soporte multi-tema para React + TypeScript.

## ✨ Características

- 🎨 **3 temas predefinidos**: Default, Fintech, Healthcare
- 🌓 **Dark mode** integrado
- 📦 **Tree-shakeable**: Importa solo lo que necesitas
- 🔧 **TypeScript**: Types incluidos
- ♿ **Accesible**: WCAG 2.1 AA compliant
- 📚 **Documentado**: Storybook integrado
- ⚡ **Optimizado**: Bundle pequeño

## 📦 Instalación

### Requisitos previos

- Node.js 18+
- pnpm 8+

### Clonar el repositorio

```bash
git clone https://github.com/AndresEspinozaBringas/webkit.git
cd webkit
```

### Instalar dependencias

```bash
pnpm install
```

### Instalar la librería como dependencia

```bash
# 1. Configurar acceso a GitHub Packages
echo "@oopart:registry=https://npm.pkg.github.com" >> .npmrc

# 2. Instalar la librería
pnpm add @oopart/ui-componentes
```

## 🚀 Uso básico

```tsx
import { ThemeProvider, Button } from '@oopart.cl/ui-componentes';
import '@oopart.cl/ui-componentes/styles';

function App() {
  return (
    <ThemeProvider defaultTheme="fintech" defaultMode="light">
      <Button variant="primary" size="md">
        Click me
      </Button>
    </ThemeProvider>
  );
}
```

### Usando Toast

```tsx
import { ToastProvider, useToast } from '@oopart.cl/ui-componentes';

function App() {
  return (
    <ToastProvider position="top-right" maxToasts={3}>
      <MyComponent />
    </ToastProvider>
  );
}

function MyComponent() {
  const { toast } = useToast();

  return (
    <button onClick={() => toast({
      type: 'success',
      title: 'Success!',
      description: 'Operation completed',
      duration: 5000
    })}>
      Show Toast
    </button>
  );
}
```

### Usando Modal

```tsx
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from '@oopart.cl/ui-componentes';
import { useState } from 'react';

function MyComponent() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal open={open} onOpenChange={setOpen} size="md">
        <ModalHeader>Title</ModalHeader>
        <ModalBody>Content here</ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}
```

## 🎨 Theming

### Cambiar tema dinámicamente

```tsx
import { useTheme } from '@oopart.cl/ui-componentes';

function ThemeSwitcher() {
  const { theme, setTheme, mode, toggleMode } = useTheme();

  return (
    <div>
      <button onClick={() => setTheme('healthcare')}>
        Healthcare Theme
      </button>
      <button onClick={toggleMode}>
        Toggle {mode === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </div>
  );
}
```

### Temas disponibles

| Tema | Color Primario | Fuente |
|------|---------------|---------|
| `default` | Azul #2563eb | Inter |
| `fintech` | Verde #10b981 | Roboto |
| `healthcare` | Morado #8b5cf6 | Open Sans |

Ver [Guía completa de Theming](./docs/THEMING.md)

## 📚 Componentes disponibles

### Fase 1 - MVP (Completada ✅)

- ✅ Button
- ✅ Card
- ✅ Input
- ✅ Select
- ✅ Typography

### Fase 2 - Intermedia (Completada ✅)

**Componentes (Orden Alfabético):**

- ✅ Accordion - Collapsible items con animaciones y navegación por teclado
- ✅ Alert - Compound component con tipos (success, warning, error, info)
- ✅ Badge - Variantes (solid, outline, soft) con colores y tamaños
- ✅ Checkbox - Estados: checked, unchecked, indeterminate, disabled
- ✅ Flex - Flexbox layout con direction, justify, align, gap, wrap
- ✅ Grid - CSS Grid con responsive, autoFill, autoFit
- ✅ Modal - Portal rendering con focus trap, scroll lock, click outside
- ✅ RadioGroup - Selección única con navegación por teclado
- ✅ Stack - Alias de Flex con direction="column"
- ✅ Switch - Toggle slider con 3 tamaños (sm, md, lg)
- ✅ Tabs - Navegación por teclado, lazy mounting, orientación horizontal/vertical
- ✅ Toast - Sistema de notificaciones con ToastProvider y useToast hook

**Hooks Compartidos:**

- ✅ useClickOutside - Detectar clicks fuera de un elemento
- ✅ useFocusTrap - Trap focus dentro de un contenedor
- ✅ useScrollLock - Bloquear scroll del body

## 🛠️ Desarrollo

### Ejecutar Storybook (Desarrollo)

```bash
pnpm dev
```

Storybook se abrirá en `http://localhost:6006`

### Build de la librería

```bash
pnpm build
```

Genera los archivos compilados en la carpeta `dist/`

### Tests

```bash
# Ejecutar tests una sola vez
pnpm test -- --run

# Tests con UI interactiva
pnpm test:ui

# Coverage
pnpm test:coverage
```

### Linting y Formato

```bash
# Verificar linting
pnpm lint

# Arreglar errores de linting
pnpm lint:fix

# Formatear código
pnpm format

# Verificar formato
pnpm format:check
```

### Type checking

```bash
pnpm typecheck
```

### Generar nuevo componente

```bash
pnpm create:comp ComponentName
```

Esto crea automáticamente la estructura del componente con archivos de test, stories y estilos.

## 📖 Documentación

- [Guía de contribución](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)
- [Guía de migración](./MIGRATION.md)
- [Theming](./docs/THEMING.md)
- [Storybook local](http://localhost:6006) (después de ejecutar `pnpm dev`)

## 🔗 Links

- [GitHub Repository](https://github.com/AndresEspinozaBringas/webkit)
- [GitHub Packages](https://github.com/AndresEspinozaBringas/webkit/packages)
