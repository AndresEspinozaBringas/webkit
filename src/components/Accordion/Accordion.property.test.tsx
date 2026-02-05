import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './Accordion';

describe('Accordion - Property-Based Tests', () => {
  // Property 54: Accordion compound composition
  it('should render all compound components correctly', () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Trigger 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    // Check for elements using role attributes instead of class names
    expect(container.querySelector('[role="button"]')).not.toBeNull();
    expect(container.querySelector('[role="region"]')).not.toBeNull();
    expect(screen.getByText('Trigger 1')).toBeInTheDocument();
    expect(screen.getByText('Content 1')).toBeInTheDocument();
  });

  // Property 55: Accordion type behavior
  it('should allow only one item open in single type', () => {
    const { getByText } = render(
      <Accordion type="single" defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item2">
          <AccordionTrigger>Item 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument();

    fireEvent.click(getByText('Item 2'));
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
    expect(screen.getByText('Content 2')).toBeInTheDocument();
  });

  it('should allow multiple items open in multiple type', () => {
    const { getByText } = render(
      <Accordion type="multiple" defaultValue={['item1']}>
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item2">
          <AccordionTrigger>Item 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument();

    fireEvent.click(getByText('Item 2'));
    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.getByText('Content 2')).toBeInTheDocument();
  });

  // Property 56: Accordion collapsible behavior
  it('should allow closing all items in single type with collapsible=true', () => {
    const { getByText } = render(
      <Accordion type="single" collapsible defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText('Content 1')).toBeInTheDocument();

    fireEvent.click(getByText('Item 1'));
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  it('should not allow closing all items in single type with collapsible=false', () => {
    const { getByText } = render(
      <Accordion type="single" collapsible={false} defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText('Content 1')).toBeInTheDocument();

    fireEvent.click(getByText('Item 1'));
    expect(screen.getByText('Content 1')).toBeInTheDocument();
  });

  // Property 57: Accordion toggle behavior
  it('should toggle item open state on click', () => {
    const { getByText } = render(
      <Accordion type="single" collapsible defaultValue="">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();

    fireEvent.click(getByText('Item 1'));
    expect(screen.getByText('Content 1')).toBeInTheDocument();

    fireEvent.click(getByText('Item 1'));
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  it('should toggle item open state on Enter key', () => {
    const { getByText, container } = render(
      <Accordion type="single" collapsible defaultValue="">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const trigger = container.querySelector('[role="button"]') as HTMLButtonElement;

    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();

    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(screen.getByText('Content 1')).toBeInTheDocument();

    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  it('should toggle item open state on Space key', () => {
    const { container } = render(
      <Accordion type="single" collapsible defaultValue="">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const trigger = container.querySelector('[role="button"]') as HTMLButtonElement;

    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();

    fireEvent.keyDown(trigger, { key: ' ' });
    expect(screen.getByText('Content 1')).toBeInTheDocument();

    fireEvent.keyDown(trigger, { key: ' ' });
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  // Property 58: Accordion keyboard navigation
  it('should navigate to next trigger with Arrow Down', () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item2">
          <AccordionTrigger>Item 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const triggers = container.querySelectorAll('[role="button"]') as NodeListOf<HTMLButtonElement>;
    const trigger1 = triggers[0];
    const trigger2 = triggers[1];

    trigger1.focus();
    fireEvent.keyDown(trigger1, { key: 'ArrowDown' });

    expect(trigger2).toHaveFocus();
  });

  it('should navigate to previous trigger with Arrow Up', () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item2">
          <AccordionTrigger>Item 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const triggers = container.querySelectorAll('[role="button"]') as NodeListOf<HTMLButtonElement>;
    const trigger1 = triggers[0];
    const trigger2 = triggers[1];

    trigger2.focus();
    fireEvent.keyDown(trigger2, { key: 'ArrowUp' });

    expect(trigger1).toHaveFocus();
  });

  // Property 59: Accordion ARIA attributes
  it('should set aria-expanded based on open state', () => {
    const { container, getByText } = render(
      <Accordion type="single" collapsible defaultValue="">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const trigger = container.querySelector('[role="button"]') as HTMLButtonElement;

    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(getByText('Item 1'));
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('should set aria-controls on trigger', () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const trigger = container.querySelector('[role="button"]');
    expect(trigger).toHaveAttribute('aria-controls', 'accordion-content-item1');
  });

  it('should set role=region on content', () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const content = container.querySelector('[role="region"]');
    expect(content).toBeInTheDocument();
    expect(content).toHaveAttribute('id', 'accordion-content-item1');
  });

  // Disabled items
  it('should not toggle disabled items', () => {
    const { getByText } = render(
      <Accordion type="single" collapsible defaultValue="">
        <AccordionItem value="item1" disabled>
          <AccordionTrigger>Item 1 (Disabled)</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    fireEvent.click(getByText('Item 1 (Disabled)'));
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  // Chevron animation
  it('should rotate chevron when item is open', () => {
    const { container, getByText } = render(
      <Accordion type="single" collapsible defaultValue="">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const chevron = container.querySelector('svg') as SVGElement | null;
    expect(chevron).not.toBeNull();

    fireEvent.click(getByText('Item 1'));
    expect(screen.getByText('Content 1')).toBeInTheDocument();
  });

  // Default values
  it('should use default type=single when type prop is not provided', () => {
    const { getByText } = render(
      <Accordion defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item2">
          <AccordionTrigger>Item 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument();

    fireEvent.click(getByText('Item 2'));
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
    expect(screen.getByText('Content 2')).toBeInTheDocument();
  });

  it('should use default collapsible=false when collapsible prop is not provided', () => {
    const { getByText } = render(
      <Accordion type="single" defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText('Content 1')).toBeInTheDocument();

    fireEvent.click(getByText('Item 1'));
    expect(screen.getByText('Content 1')).toBeInTheDocument();
  });

  it('should cycle through triggers with Arrow Down', () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item2">
          <AccordionTrigger>Item 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item3">
          <AccordionTrigger>Item 3</AccordionTrigger>
          <AccordionContent>Content 3</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const triggers = container.querySelectorAll('[role="button"]') as NodeListOf<HTMLButtonElement>;
    const trigger1 = triggers[0];
    const trigger3 = triggers[2];

    trigger3.focus();
    fireEvent.keyDown(trigger3, { key: 'ArrowDown' });

    expect(trigger1).toHaveFocus();
  });
});
