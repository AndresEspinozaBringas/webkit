import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';

describe('Tabs - Property-Based Tests', () => {
  // Property 50: Tabs variant and orientation styling
  it('should apply correct variant class for underline variant', () => {
    const { container } = render(
      <Tabs defaultValue="tab1" variant="underline">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );
    const trigger = container.querySelector('[role="tab"]') as HTMLElement;
    expect(trigger?.className).toContain('underline');
  });

  it('should apply correct variant class for enclosed variant', () => {
    const { container } = render(
      <Tabs defaultValue="tab1" variant="enclosed">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );
    const trigger = container.querySelector('[role="tab"]') as HTMLElement;
    expect(trigger?.className).toContain('enclosed');
  });

  it('should apply correct variant class for soft variant', () => {
    const { container } = render(
      <Tabs defaultValue="tab1" variant="soft">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );
    const trigger = container.querySelector('[role="tab"]') as HTMLElement;
    expect(trigger?.className).toContain('soft');
  });

  it('should apply correct orientation class for horizontal orientation', () => {
    const { container } = render(
      <Tabs defaultValue="tab1" orientation="horizontal">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );
    const tabsContainer = container.querySelector('[role="tablist"]')?.parentElement as HTMLElement;
    // Check that the container has the horizontal class (which is transformed by CSS Modules)
    expect(tabsContainer?.className).toMatch(/horizontal/);
  });

  it('should apply correct orientation class for vertical orientation', () => {
    const { container } = render(
      <Tabs defaultValue="tab1" orientation="vertical">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );
    const tabsContainer = container.querySelector('[role="tablist"]')?.parentElement as HTMLElement;
    // Check that the container has the vertical class (which is transformed by CSS Modules)
    expect(tabsContainer?.className).toMatch(/vertical/);
  });

  // Property 51: Tabs keyboard navigation
  it('should navigate to next tab with Arrow Right in horizontal orientation', () => {
    const { container } = render(
      <Tabs defaultValue="tab1" orientation="horizontal">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>
    );

    const tab1 = container.querySelector('[role="tab"][data-value="tab1"]') as HTMLButtonElement;
    const tab2 = container.querySelector('[role="tab"][data-value="tab2"]') as HTMLButtonElement;

    tab1.focus();
    fireEvent.keyDown(tab1, { key: 'ArrowRight' });

    expect(tab2).toHaveFocus();
  });

  it('should navigate to previous tab with Arrow Left in horizontal orientation', () => {
    const { container } = render(
      <Tabs defaultValue="tab2" orientation="horizontal">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>
    );

    const tab1 = container.querySelector('[role="tab"][data-value="tab1"]') as HTMLButtonElement;
    const tab2 = container.querySelector('[role="tab"][data-value="tab2"]') as HTMLButtonElement;

    tab2.focus();
    fireEvent.keyDown(tab2, { key: 'ArrowLeft' });

    expect(tab1).toHaveFocus();
  });

  it('should navigate to next tab with Arrow Down in vertical orientation', () => {
    const { container } = render(
      <Tabs defaultValue="tab1" orientation="vertical">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>
    );

    const tab1 = container.querySelector('[role="tab"][data-value="tab1"]') as HTMLButtonElement;
    const tab2 = container.querySelector('[role="tab"][data-value="tab2"]') as HTMLButtonElement;

    tab1.focus();
    fireEvent.keyDown(tab1, { key: 'ArrowDown' });

    expect(tab2).toHaveFocus();
  });

  it('should navigate to previous tab with Arrow Up in vertical orientation', () => {
    const { container } = render(
      <Tabs defaultValue="tab2" orientation="vertical">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>
    );

    const tab1 = container.querySelector('[role="tab"][data-value="tab1"]') as HTMLButtonElement;
    const tab2 = container.querySelector('[role="tab"][data-value="tab2"]') as HTMLButtonElement;

    tab2.focus();
    fireEvent.keyDown(tab2, { key: 'ArrowUp' });

    expect(tab1).toHaveFocus();
  });

  it('should focus first tab with Home key', () => {
    const { container } = render(
      <Tabs defaultValue="tab3">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>
    );

    const tab1 = container.querySelector('[role="tab"][data-value="tab1"]') as HTMLButtonElement;
    const tab3 = container.querySelector('[role="tab"][data-value="tab3"]') as HTMLButtonElement;

    tab3.focus();
    fireEvent.keyDown(tab3, { key: 'Home' });

    expect(tab1).toHaveFocus();
  });

  it('should focus last tab with End key', () => {
    const { container } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>
    );

    const tab1 = container.querySelector('[role="tab"][data-value="tab1"]') as HTMLButtonElement;
    const tab3 = container.querySelector('[role="tab"][data-value="tab3"]') as HTMLButtonElement;

    tab1.focus();
    fireEvent.keyDown(tab1, { key: 'End' });

    expect(tab3).toHaveFocus();
  });

  // Property 52: Tabs lazy mounting
  it('should not mount lazy content initially', () => {
    const { queryByText } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2" lazy>
          Content 2 (Lazy)
        </TabsContent>
      </Tabs>
    );

    expect(queryByText('Content 2 (Lazy)')).not.toBeInTheDocument();
  });

  it('should mount lazy content on first activation', () => {
    const { getByText, queryByText } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2" lazy>
          Content 2 (Lazy)
        </TabsContent>
      </Tabs>
    );

    const tab2Trigger = getByText('Tab 2');
    fireEvent.click(tab2Trigger);

    expect(queryByText('Content 2 (Lazy)')).toBeInTheDocument();
  });

  it('should keep lazy content mounted after deactivation', () => {
    const { getByText, queryByText } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2" lazy>
          Content 2 (Lazy)
        </TabsContent>
      </Tabs>
    );

    const tab2Trigger = getByText('Tab 2');
    fireEvent.click(tab2Trigger);
    expect(queryByText('Content 2 (Lazy)')).toBeInTheDocument();

    const tab1Trigger = getByText('Tab 1');
    fireEvent.click(tab1Trigger);
    const lazyContent = queryByText('Content 2 (Lazy)');
    expect(lazyContent).toBeInTheDocument();
  });

  // Property 53: Tabs ARIA attributes
  it('should set correct ARIA attributes on TabsList', () => {
    const { container } = render(
      <Tabs defaultValue="tab1" orientation="horizontal">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );

    const tablist = container.querySelector('[role="tablist"]');
    expect(tablist).toHaveAttribute('aria-orientation', 'horizontal');
  });

  it('should set correct ARIA attributes on TabsTrigger', () => {
    const { container } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    );

    const tab1 = container.querySelector('[role="tab"][data-value="tab1"]');
    const tab2 = container.querySelector('[role="tab"][data-value="tab2"]');

    expect(tab1).toHaveAttribute('aria-selected', 'true');
    expect(tab1).toHaveAttribute('aria-controls', 'tab-content-tab1');

    expect(tab2).toHaveAttribute('aria-selected', 'false');
    expect(tab2).toHaveAttribute('aria-controls', 'tab-content-tab2');
  });

  it('should set correct ARIA attributes on TabsContent', () => {
    const { container } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );

    const content = container.querySelector('[role="tabpanel"]');
    expect(content).toHaveAttribute('id', 'tab-content-tab1');
  });

  // Default values
  it('should use default variant=underline when variant prop is not provided', () => {
    const { container } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );

    const trigger = container.querySelector('[role="tab"]') as HTMLElement;
    expect(trigger?.className).toContain('underline');
  });

  it('should use default orientation=horizontal when orientation prop is not provided', () => {
    const { container } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content</TabsContent>
      </Tabs>
    );

    const tabsContainer = container.querySelector('[role="tablist"]')?.parentElement as HTMLElement;
    expect(tabsContainer?.className).toMatch(/horizontal/);
  });
});
