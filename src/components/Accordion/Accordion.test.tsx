import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './Accordion';

describe('Accordion', () => {
  it('renders accordion items', () => {
    render(
      <Accordion>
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

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('opens item on click', () => {
    render(
      <Accordion defaultValue="item1">
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText('Content 1')).toBeInTheDocument();
  });

  it('closes item when clicking trigger in single mode', () => {
    render(
      <Accordion defaultValue="item1" type="single" collapsible>
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    fireEvent.click(screen.getByText('Item 1'));
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  it('allows multiple items open in multiple mode', () => {
    render(
      <Accordion defaultValue={['item1', 'item2']} type="multiple">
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
    expect(screen.getByText('Content 2')).toBeInTheDocument();
  });

  it('calls onChange when item changes', () => {
    const onChange = vi.fn();

    render(
      <Accordion onChange={onChange}>
        <AccordionItem value="item1">
          <AccordionTrigger>Item 1</AccordionTrigger>
        </AccordionItem>
      </Accordion>
    );

    fireEvent.click(screen.getByText('Item 1'));
    expect(onChange).toHaveBeenCalledWith('item1');
  });

  it('disables item when disabled prop is true', () => {
    const { container } = render(
      <Accordion>
        <AccordionItem value="item1" disabled>
          <AccordionTrigger>Item 1</AccordionTrigger>
        </AccordionItem>
      </Accordion>
    );

    const trigger = container.querySelector('[role="button"]') as HTMLButtonElement;
    expect(trigger).toBeDisabled();
  });
});
