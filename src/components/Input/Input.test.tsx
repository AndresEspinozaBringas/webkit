import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

describe('Input', () => {
  // Rendering
  it('renders without crashing', () => {
    render(<Input />);
    expect(document.querySelector('input')).toBeInTheDocument();
  });

  it('renders with default type text', () => {
    render(<Input />);
    expect(document.querySelector('input')).toHaveAttribute('type', 'text');
  });

  // Types
  it('renders email type', () => {
    render(<Input type="email" />);
    expect(document.querySelector('input')).toHaveAttribute('type', 'email');
  });

  it('renders password type', () => {
    render(<Input type="password" />);
    expect(document.querySelector('input')).toHaveAttribute('type', 'password');
  });

  it('renders number type', () => {
    render(<Input type="number" />);
    expect(document.querySelector('input')).toHaveAttribute('type', 'number');
  });

  // Label
  it('renders label when provided', () => {
    render(<Input label="Username" />);
    expect(screen.getByText('Username')).toBeInTheDocument();
  });

  it('associates label with input via htmlFor', () => {
    render(<Input label="Email" />);
    const label = document.querySelector('label');
    const input = document.querySelector('input');
    expect(label).toHaveAttribute('for', input?.id);
  });

  it('shows required indicator when required', () => {
    render(<Input label="Name" required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  // Helper text
  it('renders helper text when provided', () => {
    render(<Input helperText="Enter your email address" />);
    expect(screen.getByText('Enter your email address')).toBeInTheDocument();
  });

  // Error state
  it('renders error message when error is true', () => {
    render(<Input error errorMessage="This field is required" />);
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('applies error class when error is true', () => {
    render(<Input error />);
    expect(document.querySelector('input')?.className).toContain('input--error');
  });

  it('sets aria-invalid when error is true', () => {
    render(<Input error />);
    expect(document.querySelector('input')).toHaveAttribute('aria-invalid', 'true');
  });

  it('error message has role alert', () => {
    render(<Input error errorMessage="Error" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('error message takes precedence over helper text', () => {
    render(<Input error errorMessage="Error" helperText="Helper" />);
    expect(screen.getByText('Error')).toBeInTheDocument();
    expect(screen.queryByText('Helper')).not.toBeInTheDocument();
  });

  // Success state
  it('applies success class when success is true', () => {
    render(<Input success />);
    expect(document.querySelector('input')?.className).toContain('input--success');
  });

  // Disabled state
  it('is disabled when disabled prop is true', () => {
    render(<Input disabled />);
    expect(document.querySelector('input')).toBeDisabled();
  });

  it('applies disabled class when disabled', () => {
    render(<Input disabled />);
    expect(document.querySelector('input')?.className).toContain('input--disabled');
  });

  // Icons
  it('renders left icon', () => {
    render(<Input leftIcon={<span data-testid="left-icon">L</span>} />);
    expect(screen.getByTestId('left-icon')).toBeInTheDocument();
  });

  it('renders right icon', () => {
    render(<Input rightIcon={<span data-testid="right-icon">R</span>} />);
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();
  });

  it('applies padding class for left icon', () => {
    render(<Input leftIcon={<span>L</span>} />);
    expect(document.querySelector('input')?.className).toContain('input--withLeftIcon');
  });

  it('applies padding class for right icon', () => {
    render(<Input rightIcon={<span>R</span>} />);
    expect(document.querySelector('input')?.className).toContain('input--withRightIcon');
  });

  // Interactions
  it('calls onChange when typing', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<Input onChange={onChange} />);
    
    const input = document.querySelector('input')!;
    await user.type(input, 'hello');
    
    expect(onChange).toHaveBeenCalled();
  });

  it('updates value when typing (uncontrolled)', async () => {
    const user = userEvent.setup();
    render(<Input defaultValue="" />);
    
    const input = document.querySelector('input')!;
    await user.type(input, 'test');
    
    expect(input).toHaveValue('test');
  });

  it('respects controlled value', () => {
    const { rerender } = render(<Input value="initial" onChange={() => {}} />);
    expect(document.querySelector('input')).toHaveValue('initial');
    
    rerender(<Input value="updated" onChange={() => {}} />);
    expect(document.querySelector('input')).toHaveValue('updated');
  });

  // Focus
  it('is focusable', async () => {
    const user = userEvent.setup();
    render(<Input />);
    
    await user.tab();
    expect(document.querySelector('input')).toHaveFocus();
  });

  // Placeholder
  it('renders placeholder', () => {
    render(<Input placeholder="Enter text..." />);
    expect(document.querySelector('input')).toHaveAttribute('placeholder', 'Enter text...');
  });

  // forwardRef
  it('forwards ref to input element', () => {
    const ref = { current: null } as React.RefObject<HTMLInputElement>;
    render(<Input ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  // fullWidth
  it('applies fullWidth class by default', () => {
    const { container } = render(<Input />);
    expect(container.firstChild?.className).toContain('container--fullWidth');
  });

  it('does not apply fullWidth class when false', () => {
    const { container } = render(<Input fullWidth={false} />);
    const containerDiv = container.querySelector('div');
    expect(containerDiv?.className).not.toContain('container--fullWidth');
  });

  // ARIA
  it('sets aria-describedby for error message', () => {
    render(<Input error errorMessage="Error" />);
    const input = document.querySelector('input');
    const errorSpan = screen.getByRole('alert');
    expect(input).toHaveAttribute('aria-describedby', errorSpan.id);
  });

  it('sets aria-describedby for helper text', () => {
    render(<Input helperText="Helper" />);
    const input = document.querySelector('input');
    expect(input).toHaveAttribute('aria-describedby');
  });
});
