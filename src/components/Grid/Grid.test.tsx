import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Grid, GridItem } from './Grid';

describe('Grid', () => {
  it('renders children', () => {
    render(
      <Grid>
        <div>Item 1</div>
        <div>Item 2</div>
      </Grid>
    );

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it.each([1, 2, 3, 4, 6, 12] as const)('applies cols-%s class', (cols) => {
    const { container } = render(<Grid cols={cols}>Content</Grid>);
    expect((container.firstChild as HTMLElement)?.className).toContain(`cols-${cols}`);
  });

  it.each([0, 1, 2, 3, 4, 6, 8] as const)('applies gap-%s class', (gap) => {
    const { container } = render(<Grid gap={gap}>Content</Grid>);
    expect((container.firstChild as HTMLElement)?.className).toContain(`gap-${gap}`);
  });
});

describe('GridItem', () => {
  it('renders children', () => {
    render(<GridItem>Item Content</GridItem>);
    expect(screen.getByText('Item Content')).toBeInTheDocument();
  });

  it.each([1, 2, 3, 4, 6, 12] as const)('applies col-span-%s class', (span) => {
    const { container } = render(<GridItem colSpan={span}>Content</GridItem>);
    expect((container.firstChild as HTMLElement)?.className).toContain(`col-span-${span}`);
  });

  it('applies row-span class', () => {
    const { container } = render(<GridItem rowSpan={2}>Content</GridItem>);
    expect((container.firstChild as HTMLElement)?.className).toContain('row-span-2');
  });
});
