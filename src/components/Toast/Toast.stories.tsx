import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider, useToast } from './Toast';

const meta: Meta<typeof ToastProvider> = {
  title: 'Components/Toast',
  component: ToastProvider,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Toast es un componente para mostrar notificaciones temporales. Usa ToastProvider para envolver tu aplicación y useToast para mostrar toasts.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ToastProvider>;

// Demo component
function ToastDemo() {
  const { toast } = useToast();

  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <button onClick={() => toast({ title: 'Éxito', type: 'success' })}>
        Success
      </button>
      <button onClick={() => toast({ title: 'Advertencia', type: 'warning' })}>
        Warning
      </button>
      <button onClick={() => toast({ title: 'Error', type: 'error' })}>
        Error
      </button>
      <button onClick={() => toast({ title: 'Información', type: 'info' })}>
        Info
      </button>
    </div>
  );
}

function ToastWithDescription() {
  const { toast } = useToast();

  return (
    <button
      onClick={() =>
        toast({
          title: 'Cambios guardados',
          description: 'Tu perfil ha sido actualizado correctamente',
          type: 'success',
        })
      }
    >
      Show Toast with Description
    </button>
  );
}

function ToastWithAction() {
  const { toast } = useToast();

  return (
    <button
      onClick={() =>
        toast({
          title: 'Archivo eliminado',
          description: 'El archivo ha sido movido a la papelera',
          type: 'info',
          action: {
            label: 'Deshacer',
            onClick: () => alert('Undo clicked!'),
          },
        })
      }
    >
      Show Toast with Action
    </button>
  );
}

function ToastPersistent() {
  const { toast } = useToast();

  return (
    <button
      onClick={() =>
        toast({
          title: 'Notificación persistente',
          description: 'Este toast no desaparece automáticamente',
          type: 'warning',
          duration: 0,
        })
      }
    >
      Show Persistent Toast
    </button>
  );
}

export const Default: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <ToastProvider>
      <ToastWithDescription />
    </ToastProvider>
  ),
};

export const WithAction: Story = {
  render: () => (
    <ToastProvider>
      <ToastWithAction />
    </ToastProvider>
  ),
};

export const Persistent: Story = {
  render: () => (
    <ToastProvider>
      <ToastPersistent />
    </ToastProvider>
  ),
};

export const TopLeft: Story = {
  render: () => (
    <ToastProvider position="top-left">
      <ToastDemo />
    </ToastProvider>
  ),
};

export const BottomRight: Story = {
  render: () => (
    <ToastProvider position="bottom-right">
      <ToastDemo />
    </ToastProvider>
  ),
};

export const MaxToasts: Story = {
  render: () => {
    function MultiToastDemo() {
      const { toast } = useToast();

      return (
        <button
          onClick={() => {
            for (let i = 0; i < 5; i++) {
              toast({
                title: `Toast ${i + 1}`,
                type: 'info',
              });
            }
          }}
        >
          Show 5 Toasts (max 3)
        </button>
      );
    }

    return (
      <ToastProvider maxToasts={3}>
        <MultiToastDemo />
      </ToastProvider>
    );
  },
};
