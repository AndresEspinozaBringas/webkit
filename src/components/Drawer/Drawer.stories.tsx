import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Drawer } from './Drawer';
import { Button } from '../Button';

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Drawer</Button>
        <Drawer open={open} onOpenChange={setOpen}>
          <div style={{ padding: '2rem' }}>
            <h2>Drawer Content</h2>
            <p>This is a drawer panel.</p>
          </div>
        </Drawer>
      </>
    );
  },
};

export const Positions: Story = {
  render: () => {
    const [position, setPosition] = useState<'left' | 'right' | 'top' | 'bottom'>('left');
    const [open, setOpen] = useState(false);

    return (
      <>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {(['left', 'right', 'top', 'bottom'] as const).map((pos) => (
            <Button
              key={pos}
              onClick={() => {
                setPosition(pos);
                setOpen(true);
              }}
            >
              {pos.charAt(0).toUpperCase() + pos.slice(1)}
            </Button>
          ))}
        </div>
        <Drawer open={open} onOpenChange={setOpen} position={position}>
          <div style={{ padding: '2rem' }}>
            <h2>Drawer from {position}</h2>
          </div>
        </Drawer>
      </>
    );
  },
};

export const Modes: Story = {
  render: () => {
    const [mode, setMode] = useState<'temporary' | 'persistent' | 'permanent'>('temporary');
    const [open, setOpen] = useState(false);

    return (
      <>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {(['temporary', 'persistent', 'permanent'] as const).map((m) => (
            <Button
              key={m}
              onClick={() => {
                setMode(m);
                setOpen(true);
              }}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </Button>
          ))}
        </div>
        <Drawer open={open} onOpenChange={setOpen} mode={mode}>
          <div style={{ padding: '2rem' }}>
            <h2>{mode} Drawer</h2>
          </div>
        </Drawer>
      </>
    );
  },
};

export const Playground: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState<'left' | 'right' | 'top' | 'bottom'>('left');

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Drawer</Button>
        <Drawer open={open} onOpenChange={setOpen} position={position}>
          <div style={{ padding: '2rem' }}>
            <h2>Drawer</h2>
            <p>Position: {position}</p>
          </div>
        </Drawer>
      </>
    );
  },
};
