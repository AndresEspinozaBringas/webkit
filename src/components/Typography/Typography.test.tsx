import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Heading, Text, Label } from './Typography';

describe('Heading', () => {
  // Semantic rendering
  it('renders h1 for level 1', () => {
    render(<Heading level={1}>Title</Heading>);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('renders h2 for level 2', () => {
    render(<Heading level={2}>Title</Heading>);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('renders h3 for level 3', () => {
    render(<Heading level={3}>Title</Heading>);
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
  });

  it('renders h4 for level 4', () => {
    render(<Heading level={4}>Title</Heading>);
    expect(screen.getByRole('heading', { level: 4 })).toBeInTheDocument();
  });

  it('renders h5 for level 5', () => {
    render(<Heading level={5}>Title</Heading>);
    expect(screen.getByRole('heading', { level: 5 })).toBeInTheDocument();
  });

  it('renders h6 for level 6', () => {
    render(<Heading level={6}>Title</Heading>);
    expect(screen.getByRole('heading', { level: 6 })).toBeInTheDocument();
  });

  // Default size based on level
  it('uses default size 3xl for h1', () => {
    const { container } = render(<Heading level={1}>Title</Heading>);
    expect(container.firstChild?.className).toContain('heading--3xl');
  });

  it('uses default size 2xl for h2', () => {
    const { container } = render(<Heading level={2}>Title</Heading>);
    expect(container.firstChild?.className).toContain('heading--2xl');
  });

  // Custom size overrides default
  it('allows custom size to override default', () => {
    const { container } = render(<Heading level={1} size="sm">Title</Heading>);
    expect(container.firstChild?.className).toContain('heading--sm');
  });

  // Weight
  it('applies bold weight by default', () => {
    const { container } = render(<Heading level={1}>Title</Heading>);
    expect(container.firstChild?.className).toContain('weight--bold');
  });

  it('applies custom weight', () => {
    const { container } = render(<Heading level={1} weight="medium">Title</Heading>);
    expect(container.firstChild?.className).toContain('weight--medium');
  });

  // Color
  it('applies default color by default', () => {
    const { container } = render(<Heading level={1}>Title</Heading>);
    expect(container.firstChild?.className).toContain('color--default');
  });

  it('applies muted color', () => {
    const { container } = render(<Heading level={1} color="muted">Title</Heading>);
    expect(container.firstChild?.className).toContain('color--muted');
  });

  it('applies primary color', () => {
    const { container } = render(<Heading level={1} color="primary">Title</Heading>);
    expect(container.firstChild?.className).toContain('color--primary');
  });

  // Alignment
  it('applies left alignment by default', () => {
    const { container } = render(<Heading level={1}>Title</Heading>);
    expect(container.firstChild?.className).toContain('align--left');
  });

  it('applies center alignment', () => {
    const { container } = render(<Heading level={1} align="center">Title</Heading>);
    expect(container.firstChild?.className).toContain('align--center');
  });

  // forwardRef
  it('forwards ref', () => {
    const ref = { current: null } as React.RefObject<HTMLHeadingElement>;
    render(<Heading level={1} ref={ref}>Title</Heading>);
    expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
  });

  // Custom className
  it('accepts custom className', () => {
    const { container } = render(<Heading level={1} className="custom">Title</Heading>);
    expect(container.firstChild).toHaveClass('custom');
  });
});

describe('Text', () => {
  // Rendering
  it('renders children', () => {
    render(<Text>Content</Text>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders as p by default', () => {
    const { container } = render(<Text>Content</Text>);
    expect(container.firstChild?.nodeName).toBe('P');
  });

  it('renders as span when specified', () => {
    const { container } = render(<Text as="span">Content</Text>);
    expect(container.firstChild?.nodeName).toBe('SPAN');
  });

  it('renders as div when specified', () => {
    const { container } = render(<Text as="div">Content</Text>);
    expect(container.firstChild?.nodeName).toBe('DIV');
  });

  // Size
  it('applies base size by default', () => {
    const { container } = render(<Text>Content</Text>);
    expect(container.firstChild?.className).toContain('text--base');
  });

  it('applies xs size', () => {
    const { container } = render(<Text size="xs">Content</Text>);
    expect(container.firstChild?.className).toContain('text--xs');
  });

  it('applies lg size', () => {
    const { container } = render(<Text size="lg">Content</Text>);
    expect(container.firstChild?.className).toContain('text--lg');
  });

  // Weight
  it('applies normal weight by default', () => {
    const { container } = render(<Text>Content</Text>);
    expect(container.firstChild?.className).toContain('weight--normal');
  });

  it('applies bold weight', () => {
    const { container } = render(<Text weight="bold">Content</Text>);
    expect(container.firstChild?.className).toContain('weight--bold');
  });

  // Color
  it('applies default color by default', () => {
    const { container } = render(<Text>Content</Text>);
    expect(container.firstChild?.className).toContain('color--default');
  });

  it('applies muted color', () => {
    const { container } = render(<Text color="muted">Content</Text>);
    expect(container.firstChild?.className).toContain('color--muted');
  });

  // Alignment
  it('applies left alignment by default', () => {
    const { container } = render(<Text>Content</Text>);
    expect(container.firstChild?.className).toContain('align--left');
  });

  it('applies right alignment', () => {
    const { container } = render(<Text align="right">Content</Text>);
    expect(container.firstChild?.className).toContain('align--right');
  });

  // forwardRef
  it('forwards ref', () => {
    const ref = { current: null } as React.RefObject<HTMLParagraphElement>;
    render(<Text ref={ref}>Content</Text>);
    expect(ref.current).toBeInstanceOf(HTMLParagraphElement);
  });
});

describe('Label', () => {
  // Rendering
  it('renders children', () => {
    render(<Label>Field</Label>);
    expect(screen.getByText('Field')).toBeInTheDocument();
  });

  it('renders as label element', () => {
    const { container } = render(<Label>Field</Label>);
    expect(container.firstChild?.nodeName).toBe('LABEL');
  });

  // htmlFor
  it('applies htmlFor attribute', () => {
    render(<Label htmlFor="input-id">Field</Label>);
    expect(screen.getByText('Field').closest('label')).toHaveAttribute('for', 'input-id');
  });

  // Required
  it('does not show asterisk by default', () => {
    render(<Label>Field</Label>);
    expect(screen.queryByText('*')).not.toBeInTheDocument();
  });

  it('shows asterisk when required', () => {
    render(<Label required>Field</Label>);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  // forwardRef
  it('forwards ref', () => {
    const ref = { current: null } as React.RefObject<HTMLLabelElement>;
    render(<Label ref={ref}>Field</Label>);
    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
  });

  // Custom className
  it('accepts custom className', () => {
    const { container } = render(<Label className="custom">Field</Label>);
    expect(container.firstChild).toHaveClass('custom');
  });
});
