import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import { Badge } from './Badge';

afterEach(() => {
  cleanup();
});

const variants = ['solid', 'outline', 'soft'] as const;
const colors = ['primary', 'secondary', 'success', 'warning', 'error', 'info', 'neutral'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

/**
 * Property 23: Badge styling props
 * For any valid combination of variant, color, and size, the Badge SHALL apply
 * the corresponding CSS classes.
 * **Validates: Requirements 5.1, 5.2, 5.3**
 */
describe('Property 23: Badge styling props', () => {
  it('applies correct variant, color, and size classes', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...variants),
        fc.constantFrom(...colors),
        fc.constantFrom(...sizes),
        (variant, color, size) => {
          cleanup();

          render(
            <Badge variant={variant} color={color} size={size}>
              Test
            </Badge>
          );

          const badge = screen.getByText('Test');
          expect(badge.className).toContain(variant);
          expect(badge.className).toContain(color);
          expect(badge.className).toContain(size);
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 25: Badge max count display
 * For any Badge with numeric children exceeding max prop, the displayed text
 * SHALL be "{max}+" (e.g., "99+").
 * **Validates: Requirements 5.5**
 */
describe('Property 25: Badge max count display', () => {
  it('displays max+ when count exceeds max', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }),
        fc.integer({ min: 101, max: 1000 }),
        (max, count) => {
          cleanup();

          render(<Badge max={max}>{count}</Badge>);

          expect(screen.getByText(`${max}+`)).toBeInTheDocument();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('displays actual count when below max', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 50, max: 100 }),
        fc.integer({ min: 1, max: 49 }),
        (max, count) => {
          cleanup();

          render(<Badge max={max}>{count}</Badge>);

          expect(screen.getByText(String(count))).toBeInTheDocument();
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 27: Badge zero visibility
 * For any Badge with children=0 and showZero=false, the Badge SHALL not render.
 * For any Badge with children=0 and showZero=true, the Badge SHALL render showing "0".
 * **Validates: Requirements 5.7**
 */
describe('Property 27: Badge zero visibility', () => {
  it('does not render when count is 0 and showZero is false', () => {
    const { container } = render(<Badge showZero={false}>{0}</Badge>);
    expect(container.firstChild).toBeNull();
  });

  it('renders "0" when count is 0 and showZero is true', () => {
    render(<Badge showZero={true}>{0}</Badge>);
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});

/**
 * Additional: Badge dot rendering
 * For any Badge with dot=true, the component SHALL render as a small dot.
 * **Validates: Requirements 5.4**
 */
describe('Badge dot rendering', () => {
  it('renders as dot when dot prop is true', () => {
    fc.assert(
      fc.property(fc.constantFrom(...colors), (color) => {
        cleanup();

        const { container } = render(<Badge dot color={color} />);

        const badge = container.firstChild as HTMLElement;
        expect(badge.className).toContain('dot');
        expect(badge.className).toContain(color);
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Additional: Badge removable behavior
 * For any Badge with removable=true, an X button SHALL render and clicking it
 * SHALL call onRemove.
 * **Validates: Requirements 5.6**
 */
describe('Badge removable behavior', () => {
  it('renders remove button and calls onRemove', () => {
    const onRemove = vi.fn();
    render(
      <Badge removable onRemove={onRemove}>
        Tag
      </Badge>
    );

    const removeButton = screen.getByLabelText('Remover');
    expect(removeButton).toBeInTheDocument();

    fireEvent.click(removeButton);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
