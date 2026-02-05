import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Card, CardHeader, CardBody, CardFooter } from './Card';

describe('Card', () => {
  // Rendering
  it('renders children', () => {
    render(<Card>Content</Card>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders with default variant elevated', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild?.className).toContain('card--elevated');
  });

  // Variants
  it('applies elevated variant', () => {
    const { container } = render(<Card variant="elevated">Content</Card>);
    expect(container.firstChild?.className).toContain('card--elevated');
  });

  it('applies outlined variant', () => {
    const { container } = render(<Card variant="outlined">Content</Card>);
    expect(container.firstChild?.className).toContain('card--outlined');
  });

  it('applies flat variant', () => {
    const { container } = render(<Card variant="flat">Content</Card>);
    expect(container.firstChild?.className).toContain('card--flat');
  });

  // Clickable
  it('applies clickable class when clickable', () => {
    const { container } = render(<Card clickable>Content</Card>);
    expect(container.firstChild?.className).toContain('card--clickable');
  });

  it('has role button when clickable', () => {
    render(<Card clickable>Content</Card>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('is focusable when clickable', () => {
    const { container } = render(<Card clickable>Content</Card>);
    expect(container.firstChild).toHaveAttribute('tabIndex', '0');
  });

  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    const { container } = render(<Card clickable onClick={onClick}>Content</Card>);
    fireEvent.click(container.firstChild!);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('calls onClick on Enter key', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Card clickable onClick={onClick}>Content</Card>);
    
    await user.tab();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('calls onClick on Space key', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Card clickable onClick={onClick}>Content</Card>);
    
    await user.tab();
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  // forwardRef
  it('forwards ref', () => {
    const ref = { current: null } as React.RefObject<HTMLDivElement>;
    render(<Card ref={ref}>Content</Card>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  // Custom className
  it('accepts custom className', () => {
    const { container } = render(<Card className="custom">Content</Card>);
    expect(container.firstChild).toHaveClass('custom');
  });
});

describe('CardHeader', () => {
  it('renders children', () => {
    render(<Card><CardHeader>Title</CardHeader></Card>);
    expect(screen.getByText('Title')).toBeInTheDocument();
  });

  it('renders avatar', () => {
    render(
      <Card>
        <CardHeader avatar={<span data-testid="avatar">A</span>}>Title</CardHeader>
      </Card>
    );
    expect(screen.getByTestId('avatar')).toBeInTheDocument();
  });

  it('renders action', () => {
    render(
      <Card>
        <CardHeader action={<button data-testid="action">X</button>}>Title</CardHeader>
      </Card>
    );
    expect(screen.getByTestId('action')).toBeInTheDocument();
  });

  it('renders avatar and action together', () => {
    render(
      <Card>
        <CardHeader
          avatar={<span data-testid="avatar">A</span>}
          action={<button data-testid="action">X</button>}
        >
          Title
        </CardHeader>
      </Card>
    );
    expect(screen.getByTestId('avatar')).toBeInTheDocument();
    expect(screen.getByTestId('action')).toBeInTheDocument();
    expect(screen.getByText('Title')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = { current: null } as React.RefObject<HTMLDivElement>;
    render(<Card><CardHeader ref={ref}>Title</CardHeader></Card>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe('CardBody', () => {
  it('renders children', () => {
    render(<Card><CardBody>Body content</CardBody></Card>);
    expect(screen.getByText('Body content')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = { current: null } as React.RefObject<HTMLDivElement>;
    render(<Card><CardBody ref={ref}>Body</CardBody></Card>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('accepts custom className', () => {
    const { container } = render(
      <Card><CardBody className="custom-body">Body</CardBody></Card>
    );
    expect(container.querySelector('.custom-body')).toBeInTheDocument();
  });
});

describe('CardFooter', () => {
  it('renders children', () => {
    render(<Card><CardFooter>Footer content</CardFooter></Card>);
    expect(screen.getByText('Footer content')).toBeInTheDocument();
  });

  it('applies left align by default', () => {
    const { container } = render(<Card><CardFooter>Footer</CardFooter></Card>);
    const footer = container.querySelector('[class*="footer"]');
    expect(footer?.className).toContain('footer--left');
  });

  it('applies center align', () => {
    const { container } = render(<Card><CardFooter align="center">Footer</CardFooter></Card>);
    const footer = container.querySelector('[class*="footer"]');
    expect(footer?.className).toContain('footer--center');
  });

  it('applies right align', () => {
    const { container } = render(<Card><CardFooter align="right">Footer</CardFooter></Card>);
    const footer = container.querySelector('[class*="footer"]');
    expect(footer?.className).toContain('footer--right');
  });

  it('applies space-between align', () => {
    const { container } = render(<Card><CardFooter align="space-between">Footer</CardFooter></Card>);
    const footer = container.querySelector('[class*="footer"]');
    expect(footer?.className).toContain('footer--space-between');
  });

  it('forwards ref', () => {
    const ref = { current: null } as React.RefObject<HTMLDivElement>;
    render(<Card><CardFooter ref={ref}>Footer</CardFooter></Card>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe('Card Composition', () => {
  it('renders all sub-components together', () => {
    render(
      <Card>
        <CardHeader>Header</CardHeader>
        <CardBody>Body</CardBody>
        <CardFooter>Footer</CardFooter>
      </Card>
    );
    
    expect(screen.getByText('Header')).toBeInTheDocument();
    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('renders complex composition', () => {
    render(
      <Card variant="outlined" clickable>
        <CardHeader
          avatar={<span data-testid="avatar">JD</span>}
          action={<button>...</button>}
        >
          John Doe
        </CardHeader>
        <CardBody>
          <p>Card body content here</p>
        </CardBody>
        <CardFooter align="right">
          <button>Cancel</button>
          <button>Save</button>
        </CardFooter>
      </Card>
    );
    
    expect(screen.getByTestId('avatar')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Card body content here')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
    expect(screen.getByText('Save')).toBeInTheDocument();
  });
});
