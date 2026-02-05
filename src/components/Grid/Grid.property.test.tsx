import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Grid, GridItem } from './Grid';

describe('Grid - Property-Based Tests', () => {
  // Property 40: Grid columns styling
  it('should apply cols-1 class', () => {
    const { container } = render(
      <Grid cols={1}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-1');
  });

  it('should apply cols-2 class', () => {
    const { container } = render(
      <Grid cols={2}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-2');
  });

  it('should apply cols-3 class', () => {
    const { container } = render(
      <Grid cols={3}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-3');
  });

  it('should apply cols-4 class', () => {
    const { container } = render(
      <Grid cols={4}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-4');
  });

  it('should apply cols-6 class', () => {
    const { container } = render(
      <Grid cols={6}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-6');
  });

  it('should apply cols-12 class', () => {
    const { container } = render(
      <Grid cols={12}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-12');
  });

  // Property 41: Grid gap styling
  it('should apply gap-0 class', () => {
    const { container } = render(
      <Grid gap={0}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('gap-0');
  });

  it('should apply gap-4 class', () => {
    const { container } = render(
      <Grid gap={4}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('gap-4');
  });

  it('should apply gap-8 class', () => {
    const { container } = render(
      <Grid gap={8}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('gap-8');
  });

  // Property 42: Grid auto-fill/auto-fit
  it('should apply autoFill class when autoFill prop is true', () => {
    const { container } = render(
      <Grid autoFill>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('autoFill');
  });

  it('should apply autoFit class when autoFit prop is true', () => {
    const { container } = render(
      <Grid autoFit>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('autoFit');
  });

  it('should not apply cols class when autoFill is true', () => {
    const { container } = render(
      <Grid cols={3} autoFill>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).not.toContain('cols-3');
    expect(grid?.className).toContain('autoFill');
  });

  it('should not apply cols class when autoFit is true', () => {
    const { container } = render(
      <Grid cols={3} autoFit>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).not.toContain('cols-3');
    expect(grid?.className).toContain('autoFit');
  });

  // Property 43: GridItem span styling
  it('should apply col-span-1 class', () => {
    const { container } = render(
      <Grid>
        <GridItem colSpan={1}>Item</GridItem>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    const item = grid?.querySelector('div') as HTMLElement;
    expect(item?.className).toContain('col-span-1');
  });

  it('should apply col-span-2 class', () => {
    const { container } = render(
      <Grid>
        <GridItem colSpan={2}>Item</GridItem>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    const item = grid?.querySelector('div') as HTMLElement;
    expect(item?.className).toContain('col-span-2');
  });

  it('should apply row-span-1 class', () => {
    const { container } = render(
      <Grid>
        <GridItem rowSpan={1}>Item</GridItem>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    const item = grid?.querySelector('div') as HTMLElement;
    expect(item?.className).toContain('row-span-1');
  });

  it('should apply row-span-2 class', () => {
    const { container } = render(
      <Grid>
        <GridItem rowSpan={2}>Item</GridItem>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    const item = grid?.querySelector('div') as HTMLElement;
    expect(item?.className).toContain('row-span-2');
  });

  // Responsive breakpoints
  it('should apply responsive column classes for sm breakpoint', () => {
    const { container } = render(
      <Grid responsive={{ sm: 2 }}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('sm-cols-2');
  });

  it('should apply responsive column classes for md breakpoint', () => {
    const { container } = render(
      <Grid responsive={{ md: 3 }}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('md-cols-3');
  });

  it('should apply responsive column classes for lg breakpoint', () => {
    const { container } = render(
      <Grid responsive={{ lg: 4 }}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('lg-cols-4');
  });

  it('should apply responsive column classes for xl breakpoint', () => {
    const { container } = render(
      <Grid responsive={{ xl: 6 }}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('xl-cols-6');
  });

  it('should apply multiple responsive classes', () => {
    const { container } = render(
      <Grid responsive={{ sm: 2, md: 3, lg: 4, xl: 6 }}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('sm-cols-2');
    expect(grid?.className).toContain('md-cols-3');
    expect(grid?.className).toContain('lg-cols-4');
    expect(grid?.className).toContain('xl-cols-6');
  });

  // Default values
  it('should use default cols=1 when cols prop is not provided', () => {
    const { container } = render(
      <Grid>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-1');
  });

  it('should not apply gap class when gap prop is not provided', () => {
    const { container } = render(
      <Grid>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).not.toContain('gap-0');
    expect(grid?.className).not.toContain('gap-1');
    expect(grid?.className).not.toContain('gap-2');
  });

  // Combination tests
  it('should apply both cols and gap classes together', () => {
    const { container } = render(
      <Grid cols={3} gap={4}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-3');
    expect(grid?.className).toContain('gap-4');
  });

  it('should apply cols, gap, and responsive classes together', () => {
    const { container } = render(
      <Grid cols={2} gap={4} responsive={{ md: 3, lg: 4 }}>
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-2');
    expect(grid?.className).toContain('gap-4');
    expect(grid?.className).toContain('md-cols-3');
    expect(grid?.className).toContain('lg-cols-4');
  });

  // Custom className
  it('should merge custom className with generated classes', () => {
    const { container } = render(
      <Grid cols={3} className="custom-class">
        <div>Item</div>
      </Grid>
    );
    const grid = container.querySelector('div') as HTMLElement;
    expect(grid?.className).toContain('cols-3');
    expect(grid?.className).toContain('custom-class');
  });
});
