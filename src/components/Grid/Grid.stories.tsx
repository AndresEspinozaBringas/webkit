import type { Meta, StoryObj } from '@storybook/react';
import { Grid, GridItem } from './Grid';
import styles from './Grid.stories.module.css';

const meta = {
  title: 'Components/Grid',
  component: Grid,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

const DemoItem = ({ children }: { children: React.ReactNode }) => (
  <div className={styles.demoItem}>{children}</div>
);

export const Cols1: Story = {
  render: () => (
    <Grid cols={1} gap={4}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
    </Grid>
  ),
};

export const Cols2: Story = {
  render: () => (
    <Grid cols={2} gap={4}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
      <DemoItem>Item 4</DemoItem>
    </Grid>
  ),
};

export const Cols3: Story = {
  render: () => (
    <Grid cols={3} gap={4}>
      <DemoItem>Item 1</DemoItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
      <DemoItem>Item 4</DemoItem>
      <DemoItem>Item 5</DemoItem>
      <DemoItem>Item 6</DemoItem>
    </Grid>
  ),
};

export const Cols4: Story = {
  render: () => (
    <Grid cols={4} gap={4}>
      {Array.from({ length: 8 }).map((_, i) => (
        <DemoItem key={i}>Item {i + 1}</DemoItem>
      ))}
    </Grid>
  ),
};

export const Cols6: Story = {
  render: () => (
    <Grid cols={6} gap={4}>
      {Array.from({ length: 12 }).map((_, i) => (
        <DemoItem key={i}>Item {i + 1}</DemoItem>
      ))}
    </Grid>
  ),
};

export const Cols12: Story = {
  render: () => (
    <Grid cols={12} gap={4}>
      {Array.from({ length: 12 }).map((_, i) => (
        <DemoItem key={i}>Item {i + 1}</DemoItem>
      ))}
    </Grid>
  ),
};

export const GapVariations: Story = {
  render: () => (
    <div className={styles.container}>
      <div>
        <h3>Gap 0</h3>
        <Grid cols={3} gap={0}>
          {Array.from({ length: 6 }).map((_, i) => (
            <DemoItem key={i}>Item {i + 1}</DemoItem>
          ))}
        </Grid>
      </div>
      <div>
        <h3>Gap 2</h3>
        <Grid cols={3} gap={2}>
          {Array.from({ length: 6 }).map((_, i) => (
            <DemoItem key={i}>Item {i + 1}</DemoItem>
          ))}
        </Grid>
      </div>
      <div>
        <h3>Gap 4</h3>
        <Grid cols={3} gap={4}>
          {Array.from({ length: 6 }).map((_, i) => (
            <DemoItem key={i}>Item {i + 1}</DemoItem>
          ))}
        </Grid>
      </div>
      <div>
        <h3>Gap 8</h3>
        <Grid cols={3} gap={8}>
          {Array.from({ length: 6 }).map((_, i) => (
            <DemoItem key={i}>Item {i + 1}</DemoItem>
          ))}
        </Grid>
      </div>
    </div>
  ),
};

export const ColSpan: Story = {
  render: () => (
    <Grid cols={4} gap={4}>
      <GridItem colSpan={2}>
        <DemoItem>Spans 2 columns</DemoItem>
      </GridItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
      <DemoItem>Item 4</DemoItem>
      <GridItem colSpan={3}>
        <DemoItem>Spans 3 columns</DemoItem>
      </GridItem>
      <DemoItem>Item 6</DemoItem>
    </Grid>
  ),
};

export const RowSpan: Story = {
  render: () => (
    <Grid cols={3} gap={4}>
      <GridItem rowSpan={2}>
        <DemoItem style={{ height: '100%' }}>Spans 2 rows</DemoItem>
      </GridItem>
      <DemoItem>Item 2</DemoItem>
      <DemoItem>Item 3</DemoItem>
      <DemoItem>Item 4</DemoItem>
      <DemoItem>Item 5</DemoItem>
    </Grid>
  ),
};

export const AutoFill: Story = {
  render: () => (
    <Grid autoFill gap={4}>
      {Array.from({ length: 8 }).map((_, i) => (
        <DemoItem key={i}>Item {i + 1}</DemoItem>
      ))}
    </Grid>
  ),
};

export const AutoFit: Story = {
  render: () => (
    <Grid autoFit gap={4}>
      {Array.from({ length: 5 }).map((_, i) => (
        <DemoItem key={i}>Item {i + 1}</DemoItem>
      ))}
    </Grid>
  ),
};

export const Responsive: Story = {
  render: () => (
    <Grid
      cols={1}
      responsive={{
        sm: 2,
        md: 3,
        lg: 4,
        xl: 6,
      }}
      gap={4}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <DemoItem key={i}>Item {i + 1}</DemoItem>
      ))}
    </Grid>
  ),
};

export const ComplexLayout: Story = {
  render: () => (
    <Grid cols={12} gap={4}>
      <GridItem colSpan={12}>
        <DemoItem>Header (12 cols)</DemoItem>
      </GridItem>
      <GridItem colSpan={3}>
        <DemoItem>Sidebar (3 cols)</DemoItem>
      </GridItem>
      <GridItem colSpan={9}>
        <DemoItem>Main Content (9 cols)</DemoItem>
      </GridItem>
      <GridItem colSpan={12}>
        <DemoItem>Footer (12 cols)</DemoItem>
      </GridItem>
    </Grid>
  ),
};
