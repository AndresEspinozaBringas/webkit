import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from './Modal';
import { Button } from '../Button';
import { Input } from '../Input';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Modal es un componente de diálogo que se renderiza sobre el contenido principal. Soporta focus trap, scroll lock, y cierre con Escape o click en overlay.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'],
      description: 'Tamaño del modal',
    },
    closeOnEsc: {
      control: 'boolean',
      description: 'Cerrar con tecla Escape',
    },
    closeOnOverlayClick: {
      control: 'boolean',
      description: 'Cerrar al hacer click en overlay',
    },
    preventScroll: {
      control: 'boolean',
      description: 'Bloquear scroll del body',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

// Helper component for controlled modal
function ModalDemo({
  size = 'md',
  closeOnEsc = true,
  closeOnOverlayClick = true,
  preventScroll = true,
}: {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnEsc?: boolean;
  closeOnOverlayClick?: boolean;
  preventScroll?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        size={size}
        closeOnEsc={closeOnEsc}
        closeOnOverlayClick={closeOnOverlayClick}
        preventScroll={preventScroll}
      >
        <ModalHeader>Título del Modal</ModalHeader>
        <ModalBody>
          <p>Este es el contenido del modal. Puedes agregar cualquier contenido aquí.</p>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button onClick={() => setOpen(false)}>Aceptar</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

/**
 * Modal básico con header, body y footer.
 */
export const Default: Story = {
  render: () => <ModalDemo />,
};

/**
 * Modal pequeño (sm) - ideal para confirmaciones simples.
 */
export const SizeSmall: Story = {
  render: () => <ModalDemo size="sm" />,
};

/**
 * Modal mediano (md) - tamaño por defecto.
 */
export const SizeMedium: Story = {
  render: () => <ModalDemo size="md" />,
};

/**
 * Modal grande (lg) - para contenido más extenso.
 */
export const SizeLarge: Story = {
  render: () => <ModalDemo size="lg" />,
};

/**
 * Modal extra grande (xl) - para formularios complejos.
 */
export const SizeExtraLarge: Story = {
  render: () => <ModalDemo size="xl" />,
};

/**
 * Modal de pantalla completa.
 */
export const SizeFull: Story = {
  render: () => <ModalDemo size="full" />,
};

/**
 * Modal con formulario.
 */
export const WithForm: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Formulario</Button>
        <Modal open={open} onOpenChange={setOpen} size="md">
          <ModalHeader>Crear Cuenta</ModalHeader>
          <ModalBody>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Input label="Nombre" placeholder="Tu nombre" />
              <Input label="Email" type="email" placeholder="tu@email.com" />
              <Input label="Contraseña" type="password" placeholder="••••••••" />
            </div>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpen(false)}>Crear Cuenta</Button>
          </ModalFooter>
        </Modal>
      </>
    );
  },
};

/**
 * Modal de confirmación.
 */
export const ConfirmationDialog: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button variant="outline" color="error" onClick={() => setOpen(true)}>
          Eliminar Item
        </Button>
        <Modal open={open} onOpenChange={setOpen} size="sm">
          <ModalHeader>Confirmar Eliminación</ModalHeader>
          <ModalBody>
            <p>¿Estás seguro de que deseas eliminar este item? Esta acción no se puede deshacer.</p>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button color="error" onClick={() => setOpen(false)}>
              Eliminar
            </Button>
          </ModalFooter>
        </Modal>
      </>
    );
  },
};

/**
 * Modal con contenido largo que hace scroll.
 */
export const LongContent: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Modal con Scroll</Button>
        <Modal open={open} onOpenChange={setOpen} size="md">
          <ModalHeader>Términos y Condiciones</ModalHeader>
          <ModalBody>
            {Array.from({ length: 20 }, (_, i) => (
              <p key={i} style={{ marginBottom: '1rem' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            ))}
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Rechazar
            </Button>
            <Button onClick={() => setOpen(false)}>Aceptar</Button>
          </ModalFooter>
        </Modal>
      </>
    );
  },
};

/**
 * Modal sin botón de cerrar en el header.
 */
export const NoCloseButton: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
        <Modal open={open} onOpenChange={setOpen}>
          <ModalHeader closeButton={false}>Sin Botón de Cerrar</ModalHeader>
          <ModalBody>
            <p>Este modal no tiene botón de cerrar en el header. Usa los botones del footer o presiona Escape.</p>
          </ModalBody>
          <ModalFooter>
            <Button onClick={() => setOpen(false)}>Cerrar</Button>
          </ModalFooter>
        </Modal>
      </>
    );
  },
};

/**
 * Modal que no se cierra con Escape ni click en overlay.
 */
export const PersistentModal: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Modal Persistente</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          closeOnEsc={false}
          closeOnOverlayClick={false}
        >
          <ModalHeader closeButton={false}>Modal Persistente</ModalHeader>
          <ModalBody>
            <p>Este modal solo se puede cerrar con el botón. No responde a Escape ni click en overlay.</p>
          </ModalBody>
          <ModalFooter>
            <Button onClick={() => setOpen(false)}>Entendido</Button>
          </ModalFooter>
        </Modal>
      </>
    );
  },
};

/**
 * Modal con diferentes alineaciones de footer.
 */
export const FooterAlignments: Story = {
  render: () => {
    const [openLeft, setOpenLeft] = useState(false);
    const [openCenter, setOpenCenter] = useState(false);
    const [openRight, setOpenRight] = useState(false);
    const [openBetween, setOpenBetween] = useState(false);

    return (
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Button onClick={() => setOpenLeft(true)}>Align Left</Button>
        <Button onClick={() => setOpenCenter(true)}>Align Center</Button>
        <Button onClick={() => setOpenRight(true)}>Align Right</Button>
        <Button onClick={() => setOpenBetween(true)}>Space Between</Button>

        <Modal open={openLeft} onOpenChange={setOpenLeft} size="sm">
          <ModalHeader>Footer Izquierda</ModalHeader>
          <ModalBody>Botones alineados a la izquierda.</ModalBody>
          <ModalFooter align="left">
            <Button onClick={() => setOpenLeft(false)}>Cerrar</Button>
          </ModalFooter>
        </Modal>

        <Modal open={openCenter} onOpenChange={setOpenCenter} size="sm">
          <ModalHeader>Footer Centro</ModalHeader>
          <ModalBody>Botones centrados.</ModalBody>
          <ModalFooter align="center">
            <Button onClick={() => setOpenCenter(false)}>Cerrar</Button>
          </ModalFooter>
        </Modal>

        <Modal open={openRight} onOpenChange={setOpenRight} size="sm">
          <ModalHeader>Footer Derecha</ModalHeader>
          <ModalBody>Botones alineados a la derecha (default).</ModalBody>
          <ModalFooter align="right">
            <Button onClick={() => setOpenRight(false)}>Cerrar</Button>
          </ModalFooter>
        </Modal>

        <Modal open={openBetween} onOpenChange={setOpenBetween} size="sm">
          <ModalHeader>Footer Space Between</ModalHeader>
          <ModalBody>Botones distribuidos.</ModalBody>
          <ModalFooter align="space-between">
            <Button variant="outline" onClick={() => setOpenBetween(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpenBetween(false)}>Aceptar</Button>
          </ModalFooter>
        </Modal>
      </div>
    );
  },
};

/**
 * Modal solo con body (sin header ni footer).
 */
export const BodyOnly: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Modal Simple</Button>
        <Modal open={open} onOpenChange={setOpen} size="sm">
          <ModalBody>
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <p style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>✅ Operación exitosa</p>
              <Button onClick={() => setOpen(false)}>Continuar</Button>
            </div>
          </ModalBody>
        </Modal>
      </>
    );
  },
};

/**
 * Playground para probar todas las opciones.
 */
export const Playground: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          size={args.size}
          closeOnEsc={args.closeOnEsc}
          closeOnOverlayClick={args.closeOnOverlayClick}
          preventScroll={args.preventScroll}
        >
          <ModalHeader>Playground Modal</ModalHeader>
          <ModalBody>
            <p>Usa los controles de Storybook para modificar las propiedades del modal.</p>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpen(false)}>Aceptar</Button>
          </ModalFooter>
        </Modal>
      </>
    );
  },
  args: {
    size: 'md',
    closeOnEsc: true,
    closeOnOverlayClick: true,
    preventScroll: true,
  },
};

/**
 * Modal con diferentes variaciones de tipografía.
 */
export const TypographyVariations: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Modal con Tipografía</Button>
        <Modal open={open} onOpenChange={setOpen} size="lg">
          <ModalHeader>
            <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 700 }}>Heading 1 (2rem)</h1>
          </ModalHeader>
          <ModalBody>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Heading 2 (1.5rem)
                </h2>
                <p style={{ fontSize: '1rem', lineHeight: 1.6, margin: 0 }}>
                  This is body text (1rem). It provides the main content of the modal.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '0.5rem' }}>
                  Heading 3 (1.25rem)
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', margin: 0 }}>
                  This is small text (0.875rem) - secondary information.
                </p>
              </div>

              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Label (0.75rem)
                </p>
                <p style={{ fontSize: '1rem', margin: 0 }}>
                  Body text (1rem) with label above.
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-muted)', padding: '1rem', borderRadius: '0.375rem' }}>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Subheading (0.875rem, 600)
                </p>
                <p style={{ fontSize: '0.875rem', margin: 0 }}>
                  Secondary text (0.875rem) in a highlighted section.
                </p>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpen(false)}>Aceptar</Button>
          </ModalFooter>
        </Modal>
      </>
    );
  },
};
