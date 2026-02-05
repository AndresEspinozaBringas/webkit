import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Flex, Stack } from './Flex';

describe('Flex', () => {
  it('renders children', () => {
    render(
      <Flex>
        <div>Item 1</div>
        <div>Item 2</div>
      </Flex>
    );

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it.each(['row', 'column', 'row-reverse', 'column-reverse'] as const)(
    'applies direction-%s class',
    (direction) => {
      const { container } = render(<Flex direction={direction}>Content</Flex>);
      expect((container.firstChild as HTMLElement)?.className).toContain(`direction-${direction}`);
    }
  );

  it('applies wrap class', () => {
    const { container } = render(<Flex wrap>Content</Flex>);
    expect((container.firstChild as HTMLElement)?.className).toContain('wrap');
  });
});

describe('Stack', () => {
  it('renders as Flex with column direction', () => {
    const { container } = render(<Stack>Content</Stack>);
    expect((container.firstChild as HTMLElement)?.className).toContain('direction-column');
  });

  it('uses spacing prop as gap', () => {
    const { container } = render(<Stack spacing={4}>Content</Stack>);
    expect((container.firstChild as HTMLElement)?.className).toContain('gap-4');
  });
});
