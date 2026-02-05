import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Flex, Stack } from './Flex';

describe('Flex - Property-Based Tests', () => {
  // Property 44: Flex direction styling
  it('should apply direction-row class', () => {
    const { container } = render(
      <Flex direction="row">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('direction-row');
  });

  it('should apply direction-column class', () => {
    const { container } = render(
      <Flex direction="column">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('direction-column');
  });

  it('should apply direction-row-reverse class', () => {
    const { container } = render(
      <Flex direction="row-reverse">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('direction-row-reverse');
  });

  it('should apply direction-column-reverse class', () => {
    const { container } = render(
      <Flex direction="column-reverse">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('direction-column-reverse');
  });

  // Property 45: Flex justify and align styling
  it('should apply justify-start class', () => {
    const { container } = render(
      <Flex justify="start">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('justify-start');
  });

  it('should apply justify-center class', () => {
    const { container } = render(
      <Flex justify="center">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('justify-center');
  });

  it('should apply justify-end class', () => {
    const { container } = render(
      <Flex justify="end">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('justify-end');
  });

  it('should apply justify-space-between class', () => {
    const { container } = render(
      <Flex justify="space-between">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('justify-space-between');
  });

  it('should apply align-start class', () => {
    const { container } = render(
      <Flex align="start">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('align-start');
  });

  it('should apply align-center class', () => {
    const { container } = render(
      <Flex align="center">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('align-center');
  });

  it('should apply align-end class', () => {
    const { container } = render(
      <Flex align="end">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('align-end');
  });

  it('should apply align-stretch class', () => {
    const { container } = render(
      <Flex align="stretch">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('align-stretch');
  });

  // Property 46: Flex gap and wrap styling
  it('should apply gap-4 class', () => {
    const { container } = render(
      <Flex gap={4}>
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('gap-4');
  });

  it('should apply wrap class when wrap prop is true', () => {
    const { container } = render(
      <Flex wrap>
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('wrap');
  });

  it('should not apply wrap class when wrap prop is false', () => {
    const { container } = render(
      <Flex wrap={false}>
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).not.toContain('wrap');
  });

  // Property 47: Stack as Flex alias
  it('should render Stack with direction column by default', () => {
    const { container } = render(
      <Stack>
        <div>Item</div>
      </Stack>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('direction-column');
  });

  it('should apply spacing prop as gap in Stack', () => {
    const { container } = render(
      <Stack spacing={4}>
        <div>Item</div>
      </Stack>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('gap-4');
  });

  // Default values
  it('should use default direction=row when direction prop is not provided', () => {
    const { container } = render(
      <Flex>
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('direction-row');
  });

  it('should use default justify=start when justify prop is not provided', () => {
    const { container } = render(
      <Flex>
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('justify-start');
  });

  it('should use default align=stretch when align prop is not provided', () => {
    const { container } = render(
      <Flex>
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('align-stretch');
  });

  it('should not apply gap class when gap prop is not provided', () => {
    const { container } = render(
      <Flex>
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).not.toContain('gap-0');
    expect(flex?.className).not.toContain('gap-1');
    expect(flex?.className).not.toContain('gap-2');
  });

  // Combination tests
  it('should apply multiple classes together', () => {
    const { container } = render(
      <Flex direction="column" justify="center" align="center" gap={4} wrap>
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('direction-column');
    expect(flex?.className).toContain('justify-center');
    expect(flex?.className).toContain('align-center');
    expect(flex?.className).toContain('gap-4');
    expect(flex?.className).toContain('wrap');
  });

  // Custom className
  it('should merge custom className with generated classes', () => {
    const { container } = render(
      <Flex direction="row" className="custom-class">
        <div>Item</div>
      </Flex>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('direction-row');
    expect(flex?.className).toContain('custom-class');
  });

  // Stack specific tests
  it('should accept justify prop in Stack', () => {
    const { container } = render(
      <Stack justify="center">
        <div>Item</div>
      </Stack>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('justify-center');
  });

  it('should accept align prop in Stack', () => {
    const { container } = render(
      <Stack align="center">
        <div>Item</div>
      </Stack>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('align-center');
  });

  it('should accept wrap prop in Stack', () => {
    const { container } = render(
      <Stack wrap>
        <div>Item</div>
      </Stack>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('wrap');
  });

  it('should merge custom className in Stack', () => {
    const { container } = render(
      <Stack className="custom-stack">
        <div>Item</div>
      </Stack>
    );
    const flex = container.querySelector('div') as HTMLElement;
    expect(flex?.className).toContain('custom-stack');
  });
});
