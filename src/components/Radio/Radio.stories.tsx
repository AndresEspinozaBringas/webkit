import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { RadioGroup } from './Radio';

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'RadioGroup es un componente de selección única que permite elegir una opción de un grupo. Soporta navegación por teclado y orientación horizontal/vertical.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal'],
      description: 'Orientación del grupo',
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilitar todo el grupo',
    },
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

const defaultOptions = [
  { value: 'option1', label: 'Opción 1' },
  { value: 'option2', label: 'Opción 2' },
  { value: 'option3', label: 'Opción 3' },
];

/**
 * RadioGroup básico con orientación vertical.
 */
export const Default: Story = {
  args: {
    name: 'default',
    options: defaultOptions,
  },
};

/**
 * RadioGroup con valor por defecto.
 */
export const WithDefaultValue: Story = {
  args: {
    name: 'with-default',
    options: defaultOptions,
    defaultValue: 'option2',
  },
};

/**
 * RadioGroup horizontal.
 */
export const Horizontal: Story = {
  args: {
    name: 'horizontal',
    options: defaultOptions,
    orientation: 'horizontal',
  },
};

/**
 * RadioGroup con opciones deshabilitadas.
 */
export const WithDisabledOptions: Story = {
  args: {
    name: 'disabled-options',
    options: [
      { value: 'free', label: 'Plan Gratuito' },
      { value: 'basic', label: 'Plan Básico', disabled: true },
      { value: 'pro', label: 'Plan Pro' },
      { value: 'enterprise', label: 'Plan Enterprise', disabled: true },
    ],
  },
};

/**
 * RadioGroup completamente deshabilitado.
 */
export const Disabled: Story = {
  args: {
    name: 'disabled',
    options: defaultOptions,
    defaultValue: 'option1',
    disabled: true,
  },
};

/**
 * RadioGroup controlado con estado externo.
 */
export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState('small');

    const options = [
      { value: 'small', label: 'Pequeño' },
      { value: 'medium', label: 'Mediano' },
      { value: 'large', label: 'Grande' },
    ];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <RadioGroup
          name="size"
          options={options}
          value={value}
          onChange={setValue}
        />
        <p>Seleccionado: {value}</p>
        <button onClick={() => setValue('medium')}>Seleccionar Mediano</button>
      </div>
    );
  },
};

/**
 * Ejemplo de selección de plan de precios.
 */
export const PricingPlans: Story = {
  render: () => {
    const [plan, setPlan] = useState('pro');

    const options = [
      { value: 'free', label: 'Gratuito - $0/mes' },
      { value: 'basic', label: 'Básico - $9/mes' },
      { value: 'pro', label: 'Pro - $29/mes' },
      { value: 'enterprise', label: 'Enterprise - Contactar' },
    ];

    return (
      <div style={{ maxWidth: '300px' }}>
        <h3 style={{ marginBottom: '1rem' }}>Selecciona tu plan</h3>
        <RadioGroup
          name="pricing"
          options={options}
          value={plan}
          onChange={setPlan}
        />
      </div>
    );
  },
};

/**
 * Ejemplo de selección de método de envío.
 */
export const ShippingMethod: Story = {
  render: () => {
    const options = [
      { value: 'standard', label: 'Estándar (5-7 días) - Gratis' },
      { value: 'express', label: 'Express (2-3 días) - $9.99' },
      { value: 'overnight', label: 'Overnight (1 día) - $24.99' },
    ];

    return (
      <div style={{ maxWidth: '350px' }}>
        <h3 style={{ marginBottom: '1rem' }}>Método de envío</h3>
        <RadioGroup
          name="shipping"
          options={options}
          defaultValue="standard"
        />
      </div>
    );
  },
};

/**
 * RadioGroup con muchas opciones.
 */
export const ManyOptions: Story = {
  args: {
    name: 'many',
    options: [
      { value: '1', label: 'Opción 1' },
      { value: '2', label: 'Opción 2' },
      { value: '3', label: 'Opción 3' },
      { value: '4', label: 'Opción 4' },
      { value: '5', label: 'Opción 5' },
      { value: '6', label: 'Opción 6' },
      { value: '7', label: 'Opción 7' },
      { value: '8', label: 'Opción 8' },
    ],
  },
};

/**
 * Playground para probar todas las opciones.
 */
export const Playground: Story = {
  args: {
    name: 'playground',
    options: defaultOptions,
    orientation: 'vertical',
    disabled: false,
  },
};
