import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import fc from 'fast-check';
import { Button } from './Button';

/**
 * Property-Based Tests for Button Component
 * **Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 1.9, 1.11, 1.12**
 */

afterEach(() => {
  cleanup();
});

describe('Button Property Tests', () => {
  /**
   * Property 1: Button CSS class application
   * For any valid combination of variant, size, and fullWidth props,
   * the Button SHALL render with the corresponding CSS classes applied.
   * **Validates: Requirements 1.1, 1.2, 1.9**
   */
  it('applies correct CSS classes for any valid prop combination', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('primary', 'secondary', 'outline', 'ghost'),
        fc.constantFrom('sm', 'md', 'lg'),
        fc.boolean(),
        (variant, size, fullWidth) => {
          cleanup();
          const { container } = render(
            <Button variant={variant} size={size} fullWidth={fullWidth}>
              Test
            </Button>
          );
          const button = container.querySelector('button');
          
          expect(button?.className).toContain(`button--${variant}`);
          expect(button?.className).toContain(`button--${size}`);
          
          if (fullWidth) {
            expect(button?.className).toContain('button--fullWidth');
          }
          cleanup();
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Button non-interactive states prevent clicks
   * For any Button with disabled=true OR loading=true,
   * clicking the button SHALL NOT trigger the onClick callback.
   * **Validates: Requirements 1.3, 1.4**
   */
  it('prevents onClick when disabled or loading', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        fc.boolean(),
        (disabled, loading) => {
          cleanup();
          const shouldPreventClick = disabled || loading;
          const onClick = vi.fn();
          
          render(
            <Button disabled={disabled} loading={loading} onClick={onClick}>
              Test
            </Button>
          );
          
          const button = screen.getByRole('button');
          fireEvent.click(button);
          
          if (shouldPreventClick) {
            expect(onClick).not.toHaveBeenCalled();
          } else {
            expect(onClick).toHaveBeenCalledTimes(1);
          }
          cleanup();
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Button icon rendering
   * For any Button with leftIcon and/or rightIcon props,
   * the icons SHALL render in the correct positions.
   * **Validates: Requirements 1.5**
   */
  it('renders icons in correct positions', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        fc.boolean(),
        (hasLeftIcon, hasRightIcon) => {
          cleanup();
          const leftIcon = hasLeftIcon ? <span data-testid="left-icon">L</span> : undefined;
          const rightIcon = hasRightIcon ? <span data-testid="right-icon">R</span> : undefined;
          
          render(
            <Button leftIcon={leftIcon} rightIcon={rightIcon}>
              Content
            </Button>
          );
          
          if (hasLeftIcon) {
            expect(screen.getByTestId('left-icon')).toBeInTheDocument();
          } else {
            expect(screen.queryByTestId('left-icon')).not.toBeInTheDocument();
          }
          
          if (hasRightIcon) {
            expect(screen.getByTestId('right-icon')).toBeInTheDocument();
          } else {
            expect(screen.queryByTestId('right-icon')).not.toBeInTheDocument();
          }
          cleanup();
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Button ARIA attributes
   * For any Button with loading=true, aria-busy SHALL be "true".
   * For any Button with ariaLabel prop, aria-label SHALL match the provided value.
   * **Validates: Requirements 1.11, 1.12**
   */
  it('applies correct ARIA attributes', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        fc.option(fc.string({ minLength: 1, maxLength: 50 })),
        (loading, ariaLabelOption) => {
          cleanup();
          const ariaLabel = ariaLabelOption ?? undefined;
          
          render(
            <Button loading={loading} ariaLabel={ariaLabel}>
              Test
            </Button>
          );
          
          const button = screen.getByRole('button');
          
          if (loading) {
            expect(button).toHaveAttribute('aria-busy', 'true');
          }
          
          if (ariaLabel) {
            expect(button).toHaveAttribute('aria-label', ariaLabel);
          }
          cleanup();
        }
      ),
      { numRuns: 100 }
    );
  });
});
