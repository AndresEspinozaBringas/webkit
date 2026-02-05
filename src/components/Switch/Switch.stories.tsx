import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Switch es un componente de toggle on/off. Soporta tres tamaños y funciona en modo controlado y no controlado.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del switch',
    },
    disabled: {
      control: 'boolean',
      description: 'Estado deshabilitado',
    },
    label: {
      control: 'text',
      description: 'Etiqueta del switch',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

/**
 * Switch básico sin label.
 */
export const Default: Story = {
  args: {},
};

/**
 * Switch con etiqueta.
 */
export const WithLabel: Story = {
  args: {
    label: 'Activar notificaciones',
  },
};

/**
 * Switch activado por defecto.
 */
export const DefaultChecked: Story = {
  args: {
    label: 'Modo oscuro',
    defaultChecked: true,
  },
};

/**
 * Switch pequeño.
 */
export const SizeSmall: Story = {
  args: {
    label: 'Pequeño',
    size: 'sm',
  },
};

/**
 * Switch mediano (default).
 */
export const SizeMedium: Story = {
  args: {
    label: 'Mediano',
    size: 'md',
  },
};

/**
 * Switch grande.
 */
export const SizeLarge: Story = {
  args: {
    label: 'Grande',
    size: 'lg',
  },
};

/**
 * Switch deshabilitado.
 */
export const Disabled: Story = {
  args: {
    label: 'No disponible',
    disabled: true,
  },
};

/**
 * Switch deshabilitado y activado.
 */
export const DisabledChecked: Story = {
  args: {
    label: 'Siempre activo',
    disabled: true,
    defaultChecked: true,
  },
};

/**
 * Switch controlado con estado externo.
 */
export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Switch
          label={`Estado: ${checked ? 'Activado' : 'Desactivado'}`}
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
 * Todos los tamaños.
 */
export const AllSizes: Story = {
  render: () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Switch label="Pequeño (sm)" size="sm" defaultChecked />
        <Switch label="Mediano (md)" size="md" defaultChecked />
        <Switch label="Grande (lg)" size="lg" defaultChecked />
      </div>
    );
  },
};

/**
 * Ejemplo de configuración de preferencias.
 */
export const SettingsExample: Story = {
  render: () => {
    const [settings, setSettings] = useState({
      notifications: true,
      darkMode: false,
      autoSave: true,
      analytics: false,
    });

    const updateSetting = (key: keyof typeof settings) => (value: boolean) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minWidth: '250px' }}>
        <h3 style={{ margin: 0 }}>Configuración</h3>
        <Switch
          label="Notificaciones"
          checked={settings.notifications}
          onChange={updateSetting('notifications')}
        />
        <Switch
          label="Modo oscuro"
          checked={settings.darkMode}
          onChange={updateSetting('darkMode')}
        />
        <Switch
          label="Guardado automático"
          checked={settings.autoSave}
          onChange={updateSetting('autoSave')}
        />
        <Switch
          label="Analíticas"
          checked={settings.analytics}
          onChange={updateSetting('analytics')}
        />
      </div>
    );
  },
};

/**
 * Todos los estados.
 */
export const AllStates: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
        <Switch label="Off" />
        <Switch label="On" defaultChecked />
        <Switch label="Disabled Off" disabled />
        <Switch label="Disabled On" disabled defaultChecked />
      </div>
    );
  },
};

/**
 * Playground para probar todas las opciones.
 */
export const Playground: Story = {
  args: {
    label: 'Switch de prueba',
    size: 'md',
    disabled: false,
  },
};
