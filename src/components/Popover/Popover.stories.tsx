import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Popover } from './Popover';
import { Button } from '../Button';
import { Card } from '../Card';

const meta = {
  title: 'Components/Popover',
  component: Popover,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Popover content="This is a popover with rich content" trigger="click">
      <Button>Click me</Button>
    </Popover>
  ),
};

export const WithHoverTrigger: Story = {
  render: () => (
    <Popover content="Hover to see popover" trigger="hover">
      <Button>Hover me</Button>
    </Popover>
  ),
};

export const WithArrow: Story = {
  render: () => (
    <Popover content="Popover with arrow" trigger="click" arrow>
      <Button>Click me</Button>
    </Popover>
  ),
};

export const Positions: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', padding: '2rem' }}>
      <Popover content="Top position" position="top" trigger="click">
        <Button>Top</Button>
      </Popover>
      <Popover content="Bottom position" position="bottom" trigger="click">
        <Button>Bottom</Button>
      </Popover>
      <Popover content="Left position" position="left" trigger="click">
        <Button>Left</Button>
      </Popover>
      <Popover content="Right position" position="right" trigger="click">
        <Button>Right</Button>
      </Popover>
    </div>
  ),
};

export const RichContent: Story = {
  render: () => (
    <Popover
      content={
        <div style={{ minWidth: '250px' }}>
          <h3 style={{ margin: '0 0 0.5rem 0' }}>Popover Title</h3>
          <p style={{ margin: '0 0 1rem 0', fontSize: '0.875rem' }}>
            This popover contains rich content including text, buttons, and other elements.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Button size="sm">Action 1</Button>
            <Button size="sm" variant="secondary">
              Action 2
            </Button>
          </div>
        </div>
      }
      trigger="click"
      arrow
    >
      <Button>Open Popover</Button>
    </Popover>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
        <Popover
          content="Controlled popover"
          trigger="manual"
          open={open}
          onOpenChange={setOpen}
        >
          <Button>Controlled</Button>
        </Popover>
        <Button variant="secondary" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Open'} Popover
        </Button>
      </div>
    );
  },
};

export const MultiplePopovers: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
      <Popover content="First popover" trigger="click">
        <Button>Popover 1</Button>
      </Popover>
      <Popover content="Second popover" trigger="click">
        <Button>Popover 2</Button>
      </Popover>
      <Popover content="Third popover" trigger="click">
        <Button>Popover 3</Button>
      </Popover>
    </div>
  ),
};

export const WithCard: Story = {
  render: () => (
    <Popover
      content={
        <Card style={{ minWidth: '300px' }}>
          <div style={{ padding: '1rem' }}>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>Card in Popover</h3>
            <p style={{ margin: '0' }}>
              You can put any React component inside a popover, including cards, forms, and more.
            </p>
          </div>
        </Card>
      }
      trigger="click"
    >
      <Button>Show Card</Button>
    </Popover>
  ),
};
