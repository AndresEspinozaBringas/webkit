import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Checkbox es un componente de selección que soporta estados checked, unchecked, indeterminate y disabled. Funciona en modo controlado y no controlado.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Estado checked (controlled)',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Estado inicial (uncontrolled)',
    },
    indeterminate: {
      control: 'boolean',
      description: 'Estado indeterminado',
    },
    disabled: {
      control: 'boolean',
      description: 'Estado deshabilitado',
    },
    label: {
      control: 'text',
      description: 'Etiqueta del checkbox',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

/**
 * Checkbox básico sin label.
 */
export const Default: Story = {
  args: {},
};

/**
 * Checkbox con etiqueta.
 */
export const WithLabel: Story = {
  args: {
    label: 'Acepto los términos y condiciones',
  },
};

/**
 * Checkbox marcado por defecto.
 */
export const DefaultChecked: Story = {
  args: {
    label: 'Recordarme',
    defaultChecked: true,
  },
};

/**
 * Checkbox en estado indeterminado (usado para "seleccionar todos").
 */
export const Indeterminate: Story = {
  args: {
    label: 'Seleccionar todos',
    indeterminate: true,
  },
};

/**
 * Checkbox deshabilitado.
 */
export const Disabled: Story = {
  args: {
    label: 'Opción no disponible',
    disabled: true,
  },
};

/**
 * Checkbox deshabilitado y marcado.
 */
export const DisabledChecked: Story = {
  args: {
    label: 'Opción seleccionada (no editable)',
    disabled: true,
    defaultChecked: true,
  },
};

/**
 * Checkbox controlado con estado externo.
 */
export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Checkbox
          label={`Estado: ${checked ? 'Marcado' : 'No marcado'}`}
          checked={checked}
          onChange={setChecked}
        />
        <button onClick={() => setChecked(!checked)}>
          Toggle desde fuera
        </button>
      </div>
    );
  },
};

/**
 * Grupo de checkboxes.
 */
export const Group: Story = {
  render: () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Checkbox label="Opción 1" defaultChecked />
        <Checkbox label="Opción 2" />
        <Checkbox label="Opción 3" />
        <Checkbox label="Opción 4" disabled />
      </div>
    );
  },
};

/**
 * Ejemplo de "Seleccionar todos" con estado indeterminado.
 */
export const SelectAll: Story = {
  render: () => {
    const [items, setItems] = useState([
      { id: 1, label: 'Item 1', checked: true },
      { id: 2, label: 'Item 2', checked: false },
      { id: 3, label: 'Item 3', checked: true },
    ]);

    const allChecked = items.every((item) => item.checked);
    const someChecked = items.some((item) => item.checked);
    const indeterminate = someChecked && !allChecked;

    const handleSelectAll = (checked: boolean) => {
      setItems(items.map((item) => ({ ...item, checked })));
    };

    const handleItemChange = (id: number, checked: boolean) => {
      setItems(
        items.map((item) =>
          item.id === id ? { ...item, checked } : item
        )
      );
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Checkbox
          label="Seleccionar todos"
          checked={allChecked}
          indeterminate={indeterminate}
          onChange={handleSelectAll}
        />
        <div style={{ marginLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {items.map((item) => (
            <Checkbox
              key={item.id}
              label={item.label}
              checked={item.checked}
              onChange={(checked) => handleItemChange(item.id, checked)}
            />
          ))}
        </div>
      </div>
    );
  },
};

/**
 * Todos los estados visuales.
 */
export const AllStates: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Indeterminate" indeterminate />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled Checked" disabled defaultChecked />
        <Checkbox label="Disabled Indeterminate" disabled indeterminate />
      </div>
    );
  },
};

/**
 * Playground para probar todas las opciones.
 */
export const Playground: Story = {
  args: {
    label: 'Checkbox de prueba',
    disabled: false,
    indeterminate: false,
  },
};
