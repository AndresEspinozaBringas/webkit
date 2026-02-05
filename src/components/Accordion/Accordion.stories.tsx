import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './Accordion';
import styles from './Accordion.stories.module.css';

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

// Type: Single (default)
export const TypeSingle: Story = {
  render: () => (
    <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>What is React?</AccordionTrigger>
        <AccordionContent>
          React is a JavaScript library for building user interfaces with reusable components.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>What is TypeScript?</AccordionTrigger>
        <AccordionContent>
          TypeScript is a typed superset of JavaScript that compiles to plain JavaScript.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>What is CSS Modules?</AccordionTrigger>
        <AccordionContent>
          CSS Modules are CSS files in which all class names and animation names are scoped locally by default.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

// Type: Multiple
export const TypeMultiple: Story = {
  render: () => (
    <Accordion type="multiple" defaultValue={['item1', 'item2']}>
      <AccordionItem value="item1">
        <AccordionTrigger>Feature 1</AccordionTrigger>
        <AccordionContent>
          You can open multiple items at the same time in multiple mode.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Feature 2</AccordionTrigger>
        <AccordionContent>
          Each item can be expanded or collapsed independently.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>Feature 3</AccordionTrigger>
        <AccordionContent>
          The state is managed by the Accordion component using Context.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

// Collapsible
export const Collapsible: Story = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>Click to expand or collapse</AccordionTrigger>
        <AccordionContent>
          In collapsible mode, you can close all items by clicking the open item again.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Another item</AccordionTrigger>
        <AccordionContent>
          Try clicking the first item again to collapse it completely.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

// Disabled items
export const DisabledItems: Story = {
  render: () => (
    <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>Enabled Item</AccordionTrigger>
        <AccordionContent>
          This item can be expanded and collapsed normally.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2" disabled>
        <AccordionTrigger>Disabled Item</AccordionTrigger>
        <AccordionContent>
          This item cannot be interacted with.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>Another Enabled Item</AccordionTrigger>
        <AccordionContent>
          This item can also be expanded and collapsed.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

// Controlled
export const Controlled: Story = {
  render: () => {
    const [openItems, setOpenItems] = useState<string[]>(['item1']);

    return (
      <div>
        <div className={styles.controlInfo}>
          Open items: {openItems.length === 0 ? 'None' : openItems.join(', ')}
        </div>
        <Accordion
          type="multiple"
          value={openItems}
          onChange={(value) => setOpenItems(Array.isArray(value) ? value : [value])}
        >
          <AccordionItem value="item1">
            <AccordionTrigger>Item 1</AccordionTrigger>
            <AccordionContent>Content for item 1</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item2">
            <AccordionTrigger>Item 2</AccordionTrigger>
            <AccordionContent>Content for item 2</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item3">
            <AccordionTrigger>Item 3</AccordionTrigger>
            <AccordionContent>Content for item 3</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    );
  },
};

// Long content
export const LongContent: Story = {
  render: () => (
    <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>Expandable Section</AccordionTrigger>
        <AccordionContent>
          <div className={styles.longContent}>
            <h4>Lorem Ipsum</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
              ex ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
              laborum.
            </p>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Another Section</AccordionTrigger>
        <AccordionContent>
          <div className={styles.longContent}>
            <h4>More Content</h4>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam
              rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt
              explicabo.
            </p>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

// Many items
export const ManyItems: Story = {
  render: () => (
    <Accordion type="single" collapsible>
      {Array.from({ length: 10 }).map((_, i) => (
        <AccordionItem key={i} value={`item${i + 1}`}>
          <AccordionTrigger>Item {i + 1}</AccordionTrigger>
          <AccordionContent>
            This is the content for item {i + 1}. You can navigate through items using arrow keys.
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

// Nested content
export const NestedContent: Story = {
  render: () => (
    <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>Parent Item</AccordionTrigger>
        <AccordionContent>
          <div className={styles.nestedContent}>
            <p>This is the parent content.</p>
            <Accordion type="single" collapsible>
              <AccordionItem value="nested1">
                <AccordionTrigger>Nested Item 1</AccordionTrigger>
                <AccordionContent>Nested content 1</AccordionContent>
              </AccordionItem>
              <AccordionItem value="nested2">
                <AccordionTrigger>Nested Item 2</AccordionTrigger>
                <AccordionContent>Nested content 2</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Another Item</AccordionTrigger>
        <AccordionContent>
          This item doesn't have nested content.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

// FAQ style
export const FAQStyle: Story = {
  render: () => (
    <Accordion type="single" collapsible className={styles.faqContainer}>
      <AccordionItem value="faq1">
        <AccordionTrigger>How do I get started?</AccordionTrigger>
        <AccordionContent>
          To get started, install the package and import the components you need.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq2">
        <AccordionTrigger>What browsers are supported?</AccordionTrigger>
        <AccordionContent>
          We support all modern browsers including Chrome, Firefox, Safari, and Edge.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq3">
        <AccordionTrigger>Is there TypeScript support?</AccordionTrigger>
        <AccordionContent>
          Yes, all components are written in TypeScript with full type support.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq4">
        <AccordionTrigger>Can I customize the styling?</AccordionTrigger>
        <AccordionContent>
          Yes, components use CSS Modules and CSS Variables for easy customization.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

// Typography variations
export const TypographyVariations: Story = {
  render: () => (
    <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>
          <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 700 }}>Heading 1 (2rem)</h1>
        </AccordionTrigger>
        <AccordionContent>
          <p style={{ fontSize: '1rem', lineHeight: 1.6 }}>
            This is body text (1rem). Accordion can contain any typography size and style.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600 }}>Heading 2 (1.5rem)</h2>
        </AccordionTrigger>
        <AccordionContent>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
            This is small text (0.875rem). You can mix different typography sizes within accordion content.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>
          <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 500 }}>Heading 3 (1.25rem)</h3>
        </AccordionTrigger>
        <AccordionContent>
          <div>
            <p style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              Bold text (1rem, 600)
            </p>
            <p style={{ fontSize: '0.875rem', fontStyle: 'italic' }}>
              Italic text (0.875rem)
            </p>
            <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Small caps text (0.75rem)
            </p>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item4">
        <AccordionTrigger>
          <span style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>Label (0.875rem)</span>
        </AccordionTrigger>
        <AccordionContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                Label
              </p>
              <p style={{ fontSize: '1rem' }}>
                This demonstrates label typography (0.75rem) above body text.
              </p>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                Another Label
              </p>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                Secondary text with label.
              </p>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
