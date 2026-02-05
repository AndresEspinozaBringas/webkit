import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Select } from './Select';
import type { SelectOption } from './Select';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Select es un componente dropdown para selección de opciones con soporte completo de teclado y accesibilidad.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      description: 'Array de opciones disponibles',
      control: 'object',
    },
    value: {
      description: 'Valor seleccionado (modo controlado)',
      control: 'text',
    },
    defaultValue: {
      description: 'Valor inicial (modo no controlado)',
      control: 'text',
    },
    label: {
      description: 'Etiqueta del campo',
      control: 'text',
    },
    placeholder: {
      description: 'Texto placeholder',
      control: 'text',
    },
    helperText: {
      description: 'Texto de ayuda',
      control: 'text',
    },
    errorMessage: {
      description: 'Mensaje de error',
      control: 'text',
    },
    error: {
      description: 'Estado de error',
      control: 'boolean',
    },
    disabled: {
      description: 'Estado deshabilitado',
      control: 'boolean',
    },
    required: {
      description: 'Campo requerido',
      control: 'boolean',
    },
    clearable: {
      description: 'Permitir limpiar selección',
      control: 'boolean',
    },
    fullWidth: {
      description: 'Ancho completo',
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px', padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Select>;

const defaultOptions: SelectOption[] = [
  { value: 'option1', label: 'Opción 1' },
  { value: 'option2', label: 'Opción 2' },
  { value: 'option3', label: 'Opción 3' },
  { value: 'option4', label: 'Opción 4' },
  { value: 'option5', label: 'Opción 5' },
];

const countryOptions: SelectOption[] = [
  { value: 'cl', label: 'Chile' },
  { value: 'ar', label: 'Argentina' },
  { value: 'pe', label: 'Perú' },
  { value: 'co', label: 'Colombia' },
  { value: 'mx', label: 'México' },
  { value: 'es', label: 'España' },
];

const optionsWithDisabled: SelectOption[] = [
  { value: 'active', label: 'Activo' },
  { value: 'pending', label: 'Pendiente' },
  { value: 'inactive', label: 'Inactivo', disabled: true },
  { value: 'archived', label: 'Archivado', disabled: true },
];

const optionsWithIcons: SelectOption[] = [
  { value: 'success', label: 'Éxito', icon: '✅' },
  { value: 'warning', label: 'Advertencia', icon: '⚠️' },
  { value: 'error', label: 'Error', icon: '❌' },
  { value: 'info', label: 'Información', icon: 'ℹ️' },
];

/**
 * Estado por defecto del Select
 */
export const Default: Story = {
  args: {
    options: defaultOptions,
    placeholder: 'Seleccionar opción...',
  },
};

/**
 * Select con etiqueta
 */
export const WithLabel: Story = {
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
  },
};

/**
 * Select con texto de ayuda
 */
export const WithHelperText: Story = {
  args: {
    options: countryOptions,
    label: 'País de residencia',
    placeholder: 'Seleccionar país...',
    helperText: 'Selecciona el país donde resides actualmente',
  },
};

/**
 * Select requerido
 */
export const Required: Story = {
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
    required: true,
  },
};

/**
 * Select con valor preseleccionado
 */
export const WithDefaultValue: Story = {
  args: {
    options: countryOptions,
    label: 'País',
    defaultValue: 'cl',
  },
};

/**
 * Select con opción para limpiar
 */
export const Clearable: Story = {
  args: {
    options: countryOptions,
    label: 'País',
    defaultValue: 'cl',
    clearable: true,
  },
};

/**
 * Select con opciones deshabilitadas
 */
export const WithDisabledOptions: Story = {
  args: {
    options: optionsWithDisabled,
    label: 'Estado',
    placeholder: 'Seleccionar estado...',
    helperText: 'Algunas opciones no están disponibles',
  },
};

/**
 * Select con iconos en las opciones
 */
export const WithIcons: Story = {
  args: {
    options: optionsWithIcons,
    label: 'Tipo de mensaje',
    placeholder: 'Seleccionar tipo...',
  },
};

/**
 * Select en estado de error
 */
export const Error: Story = {
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
    error: true,
    errorMessage: 'Este campo es requerido',
  },
};

/**
 * Select deshabilitado con valor
 */
export const Disabled: Story = {
  args: {
    options: countryOptions,
    label: 'País',
    defaultValue: 'cl',
    disabled: true,
  },
};

/**
 * Select deshabilitado sin valor
 */
export const DisabledEmpty: Story = {
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
    disabled: true,
  },
};


/**
 * Select controlado con estado externo
 */
export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState<string | number>('cl');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Select
          options={countryOptions}
          label="País"
          value={value}
          onChange={setValue}
        />
        <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
          Valor seleccionado: <strong>{value || 'ninguno'}</strong>
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setValue('ar')}>Argentina</button>
          <button onClick={() => setValue('mx')}>México</button>
          <button onClick={() => setValue('')}>Limpiar</button>
        </div>
      </div>
    );
  },
};

/**
 * Select con muchas opciones (scroll)
 */
export const ManyOptions: Story = {
  args: {
    options: Array.from({ length: 20 }, (_, i) => ({
      value: `option${i + 1}`,
      label: `Opción ${i + 1}`,
    })),
    label: 'Seleccionar',
    placeholder: 'Elegir una opción...',
  },
};

/**
 * Select sin ancho completo
 */
export const NotFullWidth: Story = {
  args: {
    options: defaultOptions,
    label: 'Opción',
    placeholder: 'Seleccionar...',
    fullWidth: false,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '500px', padding: '20px', background: '#f5f5f5' }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Comparación de todos los estados
 */
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      <Select
        options={countryOptions}
        label="Normal"
        placeholder="Seleccionar..."
      />
      <Select
        options={countryOptions}
        label="Con valor"
        defaultValue="cl"
      />
      <Select
        options={countryOptions}
        label="Requerido"
        placeholder="Seleccionar..."
        required
      />
      <Select
        options={countryOptions}
        label="Con error"
        placeholder="Seleccionar..."
        error
        errorMessage="Este campo es requerido"
      />
      <Select
        options={countryOptions}
        label="Deshabilitado"
        defaultValue="cl"
        disabled
      />
      <Select
        options={countryOptions}
        label="Clearable"
        defaultValue="cl"
        clearable
      />
    </div>
  ),
  decorators: [
    (Story) => (
      <div style={{ width: '400px', padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Playground interactivo
 */
export const Playground: Story = {
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
    helperText: 'Selecciona tu país de origen',
    error: false,
    disabled: false,
    required: false,
    clearable: false,
    fullWidth: true,
  },
};
