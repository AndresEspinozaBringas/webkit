import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardBody, CardFooter } from './Card';
import { Button } from '../Button';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'outlined', 'flat'],
    },
    clickable: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// Avatar placeholder
const Avatar = ({ children }: { children: string }) => (
  <div
    style={{
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--color-primary-500)',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 600,
    }}
  >
    {children}
  </div>
);

/** Card elevado (default) */
export const Elevated: Story = {
  render: () => (
    <Card variant="elevated">
      <CardBody>
        <p>Este es un card con sombra elevada.</p>
      </CardBody>
    </Card>
  ),
};

/** Card con borde */
export const Outlined: Story = {
  render: () => (
    <Card variant="outlined">
      <CardBody>
        <p>Este es un card con borde.</p>
      </CardBody>
    </Card>
  ),
};

/** Card plano */
export const Flat: Story = {
  render: () => (
    <Card variant="flat">
      <CardBody>
        <p>Este es un card plano sin sombra ni borde.</p>
      </CardBody>
    </Card>
  ),
};

/** Todas las variantes */
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Card variant="elevated">
        <CardBody>Elevated</CardBody>
      </Card>
      <Card variant="outlined">
        <CardBody>Outlined</CardBody>
      </Card>
      <Card variant="flat">
        <CardBody>Flat</CardBody>
      </Card>
    </div>
  ),
};

/** Con header */
export const WithHeader: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>Card Title</h3>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-muted-foreground)' }}>
          Subtitle text
        </p>
      </CardHeader>
      <CardBody>
        <p>Card body content goes here.</p>
      </CardBody>
    </Card>
  ),
};

/** Con avatar y acción */
export const WithAvatarAndAction: Story = {
  render: () => (
    <Card>
      <CardHeader
        avatar={<Avatar>JD</Avatar>}
        action={<Button variant="ghost" size="sm">•••</Button>}
      >
        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>John Doe</h3>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-muted-foreground)' }}>
          @johndoe
        </p>
      </CardHeader>
      <CardBody>
        <p>This is a card with an avatar and action button in the header.</p>
      </CardBody>
    </Card>
  ),
};

/** Con footer */
export const WithFooter: Story = {
  render: () => (
    <Card>
      <CardBody>
        <p>Card with footer actions.</p>
      </CardBody>
      <CardFooter align="right">
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary">Save</Button>
      </CardFooter>
    </Card>
  ),
};

/** Footer con diferentes alineaciones */
export const FooterAlignments: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Card>
        <CardBody>Left aligned footer</CardBody>
        <CardFooter align="left">
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardBody>Center aligned footer</CardBody>
        <CardFooter align="center">
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardBody>Right aligned footer</CardBody>
        <CardFooter align="right">
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardBody>Space-between footer</CardBody>
        <CardFooter align="space-between">
          <Button size="sm" variant="ghost">Cancel</Button>
          <Button size="sm">Save</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

/** Card clickeable */
export const Clickable: Story = {
  render: () => (
    <Card clickable onClick={() => alert('Card clicked!')}>
      <CardBody>
        <h3 style={{ margin: '0 0 0.5rem' }}>Clickable Card</h3>
        <p style={{ margin: 0 }}>Click me to trigger an action.</p>
      </CardBody>
    </Card>
  ),
};

/** Composición completa */
export const CompleteComposition: Story = {
  render: () => (
    <Card variant="outlined">
      <CardHeader
        avatar={<Avatar>AB</Avatar>}
        action={<Button variant="ghost" size="sm">Follow</Button>}
      >
        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Alice Brown</h3>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-muted-foreground)' }}>
          Product Designer
        </p>
      </CardHeader>
      <CardBody>
        <p style={{ margin: 0 }}>
          Creating beautiful and functional user interfaces. 
          Passionate about design systems and accessibility.
        </p>
      </CardBody>
      <CardFooter align="space-between">
        <span style={{ fontSize: '0.875rem', color: 'var(--color-muted-foreground)' }}>
          Joined 2 years ago
        </span>
        <Button variant="outline" size="sm">View Profile</Button>
      </CardFooter>
    </Card>
  ),
};

/** Playground */
export const Playground: Story = {
  args: {
    variant: 'elevated',
    clickable: false,
    children: (
      <>
        <CardHeader>
          <h3 style={{ margin: 0 }}>Card Title</h3>
        </CardHeader>
        <CardBody>
          <p>Card body content</p>
        </CardBody>
        <CardFooter>
          <Button size="sm">Action</Button>
        </CardFooter>
      </>
    ),
  },
};
