import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';
import styles from './Tabs.stories.module.css';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

// Variant: Underline
export const VariantUnderline: Story = {
  render: () => (
    <Tabs defaultValue="tab1" variant="underline">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
  ),
};

// Variant: Enclosed
export const VariantEnclosed: Story = {
  render: () => (
    <Tabs defaultValue="tab1" variant="enclosed">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
  ),
};

// Variant: Soft
export const VariantSoft: Story = {
  render: () => (
    <Tabs defaultValue="tab1" variant="soft">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
  ),
};

// Orientation: Horizontal
export const OrientationHorizontal: Story = {
  render: () => (
    <Tabs defaultValue="tab1" orientation="horizontal">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
  ),
};

// Orientation: Vertical
export const OrientationVertical: Story = {
  render: () => (
    <Tabs defaultValue="tab1" orientation="vertical">
      <TabsList className={styles.verticalList}>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
  ),
};

// Disabled tabs
export const DisabledTabs: Story = {
  render: () => (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2" disabled>
          Tab 2 (Disabled)
        </TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
  ),
};

// Lazy loading
export const LazyLoading: Story = {
  render: () => (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2 (Lazy)</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3 (Lazy)</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1 (Always mounted)
      </TabsContent>
      <TabsContent value="tab2" lazy className={styles.content}>
        Content for Tab 2 (Mounted on first activation)
      </TabsContent>
      <TabsContent value="tab3" lazy className={styles.content}>
        Content for Tab 3 (Mounted on first activation)
      </TabsContent>
    </Tabs>
  ),
};

// Controlled tabs
export const Controlled: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('tab1');

    return (
      <div>
        <div className={styles.controlInfo}>Active Tab: {activeTab}</div>
        <Tabs value={activeTab} onChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1" className={styles.content}>
            Content for Tab 1
          </TabsContent>
          <TabsContent value="tab2" className={styles.content}>
            Content for Tab 2
          </TabsContent>
          <TabsContent value="tab3" className={styles.content}>
            Content for Tab 3
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

// Many tabs
export const ManyTabs: Story = {
  render: () => (
    <Tabs defaultValue="tab1">
      <TabsList>
        {Array.from({ length: 10 }).map((_, i) => (
          <TabsTrigger key={i} value={`tab${i + 1}`}>
            Tab {i + 1}
          </TabsTrigger>
        ))}
      </TabsList>
      {Array.from({ length: 10 }).map((_, i) => (
        <TabsContent key={i} value={`tab${i + 1}`} className={styles.content}>
          Content for Tab {i + 1}
        </TabsContent>
      ))}
    </Tabs>
  ),
};

// Long content
export const LongContent: Story = {
  render: () => (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Overview</TabsTrigger>
        <TabsTrigger value="tab2">Details</TabsTrigger>
        <TabsTrigger value="tab3">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        <h3>Overview</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua.
        </p>
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        <h3>Details</h3>
        <p>
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
          nulla pariatur.
        </p>
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        <h3>Settings</h3>
        <p>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
          anim id est laborum.
        </p>
      </TabsContent>
    </Tabs>
  ),
};

// Typography variations
export const TypographyVariations: Story = {
  render: () => (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Heading 3</h3>
        </TabsTrigger>
        <TabsTrigger value="tab2">
          <span style={{ fontSize: '0.875rem' }}>Label</span>
        </TabsTrigger>
        <TabsTrigger value="tab3">
          <span style={{ fontSize: '1rem', fontWeight: 600 }}>Bold Text</span>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        <h2 style={{ fontSize: '1.5rem', marginTop: 0 }}>Heading 2 Content</h2>
        <p style={{ fontSize: '1rem', lineHeight: 1.6 }}>
          This tab contains a heading 2 (1.5rem) and body text (1rem).
        </p>
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
          Small text (0.875rem) - This is secondary information.
        </p>
        <p style={{ fontSize: '1rem', marginTop: '1rem' }}>
          Regular body text (1rem) below the small text.
        </p>
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Label (0.75rem)
            </p>
            <p style={{ fontSize: '1rem' }}>
              Body text (1rem) with label above.
            </p>
          </div>
          <div>
            <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              Subheading (0.875rem, 600)
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
              Secondary text (0.875rem).
            </p>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  ),
};
