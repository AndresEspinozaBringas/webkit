import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Alert, AlertTitle, AlertDescription } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Alert es un componente para mostrar mensajes de estado, error, advertencia o información. Soporta múltiples variantes y puede ser cerrable.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'warning', 'error', 'info'],
    },
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'soft'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Success: Story = {
  args: {
    type: 'success',
    children: 'Operación completada exitosamente',
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    children: 'Por favor revisa esta información importante',
  },
};

export const Error: Story = {
  args: {
    type: 'error',
    children: 'Ocurrió un error al procesar tu solicitud',
  },
};

export const Info: Story = {
  args: {
    type: 'info',
    children: 'Esta es una información útil para ti',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Alert variant="filled" type="success">
        Filled Success
      </Alert>
      <Alert variant="outlined" type="warning">
        Outlined Warning
      </Alert>
      <Alert variant="soft" type="error">
        Soft Error
      </Alert>
    </div>
  ),
};

export const WithTitle: Story = {
  render: () => (
    <Alert type="success">
      <AlertTitle>Éxito</AlertTitle>
      <AlertDescription>Tu cambio ha sido guardado correctamente</AlertDescription>
    </Alert>
  ),
};

export const Closable: Story = {
  render: () => {
    const [visible, setVisible] = useState(true);

    if (!visible) return <p>Alert cerrado</p>;

    return (
      <Alert type="info" closable onClose={() => setVisible(false)}>
        <AlertTitle>Información</AlertTitle>
        <AlertDescription>Puedes cerrar este mensaje haciendo clic en la X</AlertDescription>
      </Alert>
    );
  },
};

export const CustomIcon: Story = {
  render: () => (
    <Alert type="success" icon={<span style={{ fontSize: '1.5rem' }}>🎉</span>}>
      <AlertTitle>¡Felicidades!</AlertTitle>
      <AlertDescription>Tu cuenta ha sido creada exitosamente</AlertDescription>
    </Alert>
  ),
};

export const NoIcon: Story = {
  args: {
    type: 'info',
    icon: false,
    children: 'Alert sin icono',
  },
};

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Alert type="success">
        <AlertTitle>Éxito</AlertTitle>
        <AlertDescription>La operación se completó correctamente</AlertDescription>
      </Alert>
      <Alert type="warning">
        <AlertTitle>Advertencia</AlertTitle>
        <AlertDescription>Por favor revisa esta información antes de continuar</AlertDescription>
      </Alert>
      <Alert type="error">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Algo salió mal. Por favor intenta de nuevo</AlertDescription>
      </Alert>
      <Alert type="info">
        <AlertTitle>Información</AlertTitle>
        <AlertDescription>Aquí hay información útil para ti</AlertDescription>
      </Alert>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    type: 'info',
    variant: 'soft',
    closable: false,
    children: 'Alert de prueba',
  },
};
