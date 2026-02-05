import type { Meta, StoryObj } from '@storybook/react';
import { Flex, Stack } from './Flex';
import styles from './Flex.stories.module.css';

const meta = {
  title: 'Components/Flex',
  component: Flex,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Flex>;

export default meta;
type Story = StoryObj<typeof meta>;

const DemoItem = ({ children }: { children: React.ReactNode }) => (
  <div className={styles.demoItem}>{children}</div>
);

// Direction variations
export const DirectionRow: Story = {
  render: () => (
    <Flex direction="row" gap={4}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const DirectionColumn: Story = {
  render: () => (
    <Flex direction="column" gap={4}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const DirectionRowReverse: Story = {
  render: () => (
    <Flex direction="row-reverse" gap={4}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const DirectionColumnReverse: Story = {
  render: () => (
    <Flex direction="column-reverse" gap={4}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

// Justify variations
export const JustifyStart: Story = {
  render: () => (
    <Flex justify="start" gap={4} className={styles.container}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const JustifyCenter: Story = {
  render: () => (
    <Flex justify="center" gap={4} className={styles.container}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const JustifyEnd: Story = {
  render: () => (
    <Flex justify="end" gap={4} className={styles.container}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const JustifySpaceBetween: Story = {
  render: () => (
    <Flex justify="space-between" gap={4} className={styles.container}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const JustifySpaceAround: Story = {
  render: () => (
    <Flex justify="space-around" gap={4} className={styles.container}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const JustifySpaceEvenly: Story = {
  render: () => (
    <Flex justify="space-evenly" gap={4} className={styles.container}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

// Align variations
export const AlignStart: Story = {
  render: () => (
    <Flex align="start" gap={4} className={styles.containerTall}>
      <DemoItem>Item 1</DemoItem>
      <div className={styles.demoItemTall}>Item 2 (Tall)</div>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const AlignCenter: Story = {
  render: () => (
    <Flex align="center" gap={4} className={styles.containerTall}>
      <DemoItem>Item 1</DemoItem>
      <div className={styles.demoItemTall}>Item 2 (Tall)</div>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const AlignEnd: Story = {
  render: () => (
    <Flex align="end" gap={4} className={styles.containerTall}>
      <DemoItem>Item 1</DemoItem>
      <div className={styles.demoItemTall}>Item 2 (Tall)</div>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const AlignStretch: Story = {
  render: () => (
    <Flex align="stretch" gap={4} className={styles.containerTall}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Flex>
  ),
};

export const AlignBaseline: Story = {
  render: () => (
    <Flex align="baseline" gap={4} className={styles.containerTall}>
      <div className={styles.demoItemSmall}>Item 1</div>
      <div className={styles.demoItemLarge}>Item 2 (Large)</div>
      <div className={styles.demoItemSmall}>Item 3</div>
    </Flex>
  ),
};

// Gap variations
export const GapVariations: Story = {
  render: () => (
    <div className={styles.gapContainer}>
      <div>
        <h3>Gap 0</h3>
        <Flex gap={0}>
          {Array.from({ length: 3 }).map((_, i) => (
            <DemoItem key={i}>Item {i + 1}</DemoItem>
          ))}
        </Flex>
      </div>
      <div>
        <h3>Gap 2</h3>
        <Flex gap={2}>
          {Array.from({ length: 3 }).map((_, i) => (
            <DemoItem key={i}>Item {i + 1}</DemoItem>
          ))}
        </Flex>
      </div>
      <div>
        <h3>Gap 4</h3>
        <Flex gap={4}>
          {Array.from({ length: 3 }).map((_, i) => (
            <DemoItem key={i}>Item {i + 1}</DemoItem>
          ))}
        </Flex>
      </div>
      <div>
        <h3>Gap 8</h3>
        <Flex gap={8}>
          {Array.from({ length: 3 }).map((_, i) => (
            <DemoItem key={i}>Item {i + 1}</DemoItem>
          ))}
        </Flex>
      </div>
    </div>
  ),
};

// Wrap
export const Wrap: Story = {
  render: () => (
    <Flex wrap gap={4} className={styles.wrapContainer}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className={styles.wrapItem}>
          <DemoItem>Item {i + 1}</DemoItem>
        </div>
      ))}
    </Flex>
  ),
};

export const NoWrap: Story = {
  render: () => (
    <Flex wrap={false} gap={4} className={styles.noWrapContainer}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className={styles.noWrapItem}>
          <DemoItem>Item {i + 1}</DemoItem>
        </div>
      ))}
    </Flex>
  ),
};

// Stack component
export const StackBasic: Story = {
  render: () => (
    <Stack spacing={4}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Stack>
  ),
};

export const StackWithAlign: Story = {
  render: () => (
    <Stack spacing={4} align="center">
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Stack>
  ),
};

export const StackWithJustify: Story = {
  render: () => (
    <Stack spacing={4} justify="space-between" className={styles.containerTall}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Stack>
  ),
};

// Complex layouts
export const ComplexLayout: Story = {
  render: () => (
    <Flex direction="column" gap={4}>
      <div className={styles.header}>
        <DemoItem>Header</DemoItem>
      </div>
      <Flex gap={4}>
        <div className={styles.sidebar}>
          <DemoItem>Sidebar</DemoItem>
        </div>
        <div className={styles.content}>
          <DemoItem>Main Content</DemoItem>
        </div>
      </Flex>
      <div className={styles.footer}>
        <DemoItem>Footer</DemoItem>
      </div>
    </Flex>
  ),
};

export const CenteredContent: Story = {
  render: () => (
    <Flex
      direction="column"
      justify="center"
      align="center"
      gap={4}
      className={styles.centeredContainer}
    >
      <DemoItem>Centered Item 1</DemoItem>
      <DemoItem>Centered Item 2</DemoItem>
      <DemoItem>Centered Item 3</DemoItem>
    </Flex>
  ),
};
