import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost'],
      description: 'Variante visual del botón',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del botón',
    },
    disabled: {
      control: 'boolean',
      description: 'Estado deshabilitado',
    },
    loading: {
      control: 'boolean',
      description: 'Estado de carga con spinner',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Ancho completo',
    },
    onClick: { action: 'clicked' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Icon placeholder for stories
const IconPlaceholder = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0L10 6H16L11 10L13 16L8 12L3 16L5 10L0 6H6L8 0Z" />
  </svg>
);

/** Botón primario - acción principal */
export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
  },
};

/** Botón secundario - acción secundaria */
export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
  },
};

/** Botón outline - acción terciaria */
export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
  },
};

/** Botón ghost - acción sutil */
export const Ghost: Story = {
  args: {
    children: 'Ghost Button',
    variant: 'ghost',
  },
};

/** Todas las variantes */
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};

/** Tamaño pequeño */
export const Small: Story = {
  args: {
    children: 'Small Button',
    size: 'sm',
  },
};

/** Tamaño mediano (default) */
export const Medium: Story = {
  args: {
    children: 'Medium Button',
    size: 'md',
  },
};

/** Tamaño grande */
export const Large: Story = {
  args: {
    children: 'Large Button',
    size: 'lg',
  },
};

/** Todos los tamaños */
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

/** Con icono a la izquierda */
export const WithLeftIcon: Story = {
  args: {
    children: 'With Icon',
    leftIcon: <IconPlaceholder />,
  },
};

/** Con icono a la derecha */
export const WithRightIcon: Story = {
  args: {
    children: 'With Icon',
    rightIcon: <IconPlaceholder />,
  },
};

/** Con iconos en ambos lados */
export const WithBothIcons: Story = {
  args: {
    children: 'Both Icons',
    leftIcon: <IconPlaceholder />,
    rightIcon: <IconPlaceholder />,
  },
};

/** Estado de carga */
export const Loading: Story = {
  args: {
    children: 'Loading...',
    loading: true,
  },
};

/** Loading en diferentes variantes */
export const LoadingVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button variant="primary" loading>Primary</Button>
      <Button variant="secondary" loading>Secondary</Button>
      <Button variant="outline" loading>Outline</Button>
      <Button variant="ghost" loading>Ghost</Button>
    </div>
  ),
};

/** Estado deshabilitado */
export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
};

/** Disabled en diferentes variantes */
export const DisabledVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button variant="primary" disabled>Primary</Button>
      <Button variant="secondary" disabled>Secondary</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="ghost" disabled>Ghost</Button>
    </div>
  ),
};

/** Ancho completo */
export const FullWidth: Story = {
  args: {
    children: 'Full Width Button',
    fullWidth: true,
  },
  parameters: {
    layout: 'padded',
  },
};

/** Playground interactivo */
export const Playground: Story = {
  args: {
    children: 'Playground Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
};
