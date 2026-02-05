import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button';
import { Badge } from '../Badge';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    content: 'This is a helpful tooltip',
    children: <Button>Hover me</Button>,
  },
};

export const Positions: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', padding: '2rem' }}>
      <Tooltip position="top" content="Top tooltip">
        <Button>Top</Button>
      </Tooltip>
      <Tooltip position="bottom" content="Bottom tooltip">
        <Button>Bottom</Button>
      </Tooltip>
      <Tooltip position="left" content="Left tooltip">
        <Button>Left</Button>
      </Tooltip>
      <Tooltip position="right" content="Right tooltip">
        <Button>Right</Button>
      </Tooltip>
    </div>
  ),
};

export const WithArrow: Story = {
  args: {
    content: 'Tooltip with arrow',
    arrow: true,
    children: <Button>Hover me</Button>,
  },
};

export const WithoutArrow: Story = {
  args: {
    content: 'Tooltip without arrow',
    arrow: false,
    children: <Button>Hover me</Button>,
  },
};

export const CustomDelay: Story = {
  args: {
    content: 'This tooltip appears after 500ms',
    delay: 500,
    children: <Button>Hover me (500ms delay)</Button>,
  },
};

export const WithBadge: Story = {
  render: () => (
    <Tooltip content="New feature available">
      <Badge color="primary">New</Badge>
    </Tooltip>
  ),
};

export const LongContent: Story = {
  args: {
    content:
      'This is a longer tooltip content that demonstrates how the tooltip handles text wrapping and maintains readability with longer content strings.',
    children: <Button>Hover me</Button>,
  },
};

export const AllThemes: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', padding: '2rem' }}>
      <div>
        <h3>Default Theme</h3>
        <Tooltip content="Default theme tooltip">
          <Button>Hover me</Button>
        </Tooltip>
      </div>
      <div>
        <h3>Fintech Theme</h3>
        <Tooltip content="Fintech theme tooltip">
          <Button>Hover me</Button>
        </Tooltip>
      </div>
      <div>
        <h3>Healthcare Theme</h3>
        <Tooltip content="Healthcare theme tooltip">
          <Button>Hover me</Button>
        </Tooltip>
      </div>
    </div>
  ),
};

export const Responsive: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', padding: '2rem' }}>
      <Tooltip content="Responsive tooltip 1">
        <Button>Button 1</Button>
      </Tooltip>
      <Tooltip content="Responsive tooltip 2">
        <Button>Button 2</Button>
      </Tooltip>
      <Tooltip content="Responsive tooltip 3">
        <Button>Button 3</Button>
      </Tooltip>
      <Tooltip content="Responsive tooltip 4">
        <Button>Button 4</Button>
      </Tooltip>
    </div>
  ),
};
