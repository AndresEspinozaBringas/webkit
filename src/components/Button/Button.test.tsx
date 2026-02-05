import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  // Rendering
  it('renders children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('renders with default props', () => {
    const { container } = render(<Button>Test</Button>);
    const button = container.querySelector('button');
    expect(button?.className).toContain('button--primary');
    expect(button?.className).toContain('button--md');
  });

  // Variants
  it('applies primary variant class', () => {
    const { container } = render(<Button variant="primary">Test</Button>);
    expect(container.querySelector('button')?.className).toContain('button--primary');
  });

  it('applies secondary variant class', () => {
    const { container } = render(<Button variant="secondary">Test</Button>);
    expect(container.querySelector('button')?.className).toContain('button--secondary');
  });

  it('applies outline variant class', () => {
    const { container } = render(<Button variant="outline">Test</Button>);
    expect(container.querySelector('button')?.className).toContain('button--outline');
  });

  it('applies ghost variant class', () => {
    const { container } = render(<Button variant="ghost">Test</Button>);
    expect(container.querySelector('button')?.className).toContain('button--ghost');
  });

  // Sizes
  it('applies sm size class', () => {
    const { container } = render(<Button size="sm">Test</Button>);
    expect(container.querySelector('button')?.className).toContain('button--sm');
  });

  it('applies md size class', () => {
    const { container } = render(<Button size="md">Test</Button>);
    expect(container.querySelector('button')?.className).toContain('button--md');
  });

  it('applies lg size class', () => {
    const { container } = render(<Button size="lg">Test</Button>);
    expect(container.querySelector('button')?.className).toContain('button--lg');
  });

  // Interactions
  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('does not call onClick when loading', () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  // Loading state
  it('shows spinner when loading', () => {
    const { container } = render(<Button loading>Loading</Button>);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('hides icons when loading', () => {
    render(
      <Button loading leftIcon={<span data-testid="icon">Icon</span>}>
        Loading
      </Button>
    );
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
  });

  it('sets aria-busy when loading', () => {
    render(<Button loading>Loading</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('is disabled when loading', () => {
    render(<Button loading>Loading</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  // Disabled state
  it('applies disabled class when disabled', () => {
    const { container } = render(<Button disabled>Disabled</Button>);
    expect(container.querySelector('button')?.className).toContain('button--disabled');
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  // Accessibility
  it('applies aria-label when provided', () => {
    render(<Button ariaLabel="Custom label">Button</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Custom label');
  });

  it('is focusable', async () => {
    const user = userEvent.setup();
    render(<Button>Focus me</Button>);
    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
  });

  it('can be activated with keyboard', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={onClick}>Press me</Button>);
    await user.tab();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('can be activated with Space', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={onClick}>Press me</Button>);
    await user.tab();
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  // Icons
  it('renders leftIcon before children', () => {
    const { container } = render(
      <Button leftIcon={<span data-testid="left">L</span>}>Content</Button>
    );
    const button = container.querySelector('button');
    const leftIcon = screen.getByTestId('left');
    const content = screen.getByText('Content');
    
    expect(leftIcon).toBeInTheDocument();
    // Check order in DOM
    const children = Array.from(button?.children || []);
    const leftIndex = children.findIndex(el => el.contains(leftIcon));
    const contentIndex = children.findIndex(el => el.contains(content));
    expect(leftIndex).toBeLessThan(contentIndex);
  });

  it('renders rightIcon after children', () => {
    const { container } = render(
      <Button rightIcon={<span data-testid="right">R</span>}>Content</Button>
    );
    const button = container.querySelector('button');
    const rightIcon = screen.getByTestId('right');
    const content = screen.getByText('Content');
    
    expect(rightIcon).toBeInTheDocument();
    // Check order in DOM
    const children = Array.from(button?.children || []);
    const rightIndex = children.findIndex(el => el.contains(rightIcon));
    const contentIndex = children.findIndex(el => el.contains(content));
    expect(contentIndex).toBeLessThan(rightIndex);
  });

  // FullWidth
  it('applies fullWidth class when fullWidth is true', () => {
    const { container } = render(<Button fullWidth>Full Width</Button>);
    expect(container.querySelector('button')?.className).toContain('button--fullWidth');
  });

  // Type
  it('has type="button" by default', () => {
    render(<Button>Button</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('accepts type="submit"', () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  // forwardRef
  it('forwards ref to button element', () => {
    const ref = { current: null } as React.RefObject<HTMLButtonElement>;
    render(<Button ref={ref}>Ref Button</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  // Custom className
  it('accepts custom className', () => {
    const { container } = render(<Button className="custom-class">Custom</Button>);
    expect(container.querySelector('button')).toHaveClass('custom-class');
  });
});
