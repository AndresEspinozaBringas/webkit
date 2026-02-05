import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import fc from 'fast-check';
import { Card, CardHeader, CardBody, CardFooter } from './Card';

/**
 * Property-Based Tests for Card Component
 * **Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**
 */

afterEach(() => {
  cleanup();
});

describe('Card Property Tests', () => {
  /**
   * Property 10: Card composition
   * For any Card containing CardHeader, CardBody, and/or CardFooter children,
   * all sub-components SHALL render correctly within the Card container.
   * **Validates: Requirements 3.1**
   */
  it('renders sub-components correctly', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        fc.boolean(),
        fc.boolean(),
        (hasHeader, hasBody, hasFooter) => {
          cleanup();
          render(
            <Card>
              {hasHeader && <CardHeader>Header</CardHeader>}
              {hasBody && <CardBody>Body</CardBody>}
              {hasFooter && <CardFooter>Footer</CardFooter>}
            </Card>
          );
          
          if (hasHeader) {
            expect(screen.getByText('Header')).toBeInTheDocument();
          }
          if (hasBody) {
            expect(screen.getByText('Body')).toBeInTheDocument();
          }
          if (hasFooter) {
            expect(screen.getByText('Footer')).toBeInTheDocument();
          }
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 11: Card variant styling
   * For any valid variant prop, the Card SHALL render with the corresponding CSS class.
   * **Validates: Requirements 3.2**
   */
  it('applies correct variant classes', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('elevated', 'outlined', 'flat'),
        (variant) => {
          cleanup();
          const { container } = render(
            <Card variant={variant}>Content</Card>
          );
          const card = container.firstChild;
          expect((card as HTMLElement)?.className).toContain(`card--${variant}`);
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 12: Card clickable behavior
   * For any Card with clickable=true, clicking the Card SHALL trigger the onClick callback.
   * **Validates: Requirements 3.3**
   */
  it('triggers onClick when clickable', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        (clickable) => {
          cleanup();
          const onClick = vi.fn();
          const { container } = render(
            <Card clickable={clickable} onClick={onClick}>
              Content
            </Card>
          );
          
          const card = container.firstChild as HTMLElement;
          fireEvent.click(card);
          
          // onClick is always called when provided, but clickable adds styling/role
          expect(onClick).toHaveBeenCalledTimes(1);
          
          if (clickable) {
            expect(card).toHaveAttribute('role', 'button');
            expect(card).toHaveAttribute('tabIndex', '0');
          } else {
            expect(card).not.toHaveAttribute('role');
          }
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 13: Card sub-component props
   * For any CardHeader with avatar and/or action props, the content SHALL render.
   * For any CardFooter with align prop, the corresponding CSS class SHALL be applied.
   * **Validates: Requirements 3.4, 3.5**
   */
  it('renders CardHeader props correctly', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        fc.boolean(),
        (hasAvatar, hasAction) => {
          cleanup();
          render(
            <Card>
              <CardHeader
                avatar={hasAvatar ? <span data-testid="avatar">A</span> : undefined}
                action={hasAction ? <span data-testid="action">X</span> : undefined}
              >
                Title
              </CardHeader>
            </Card>
          );
          
          expect(screen.getByText('Title')).toBeInTheDocument();
          
          if (hasAvatar) {
            expect(screen.getByTestId('avatar')).toBeInTheDocument();
          } else {
            expect(screen.queryByTestId('avatar')).not.toBeInTheDocument();
          }
          
          if (hasAction) {
            expect(screen.getByTestId('action')).toBeInTheDocument();
          } else {
            expect(screen.queryByTestId('action')).not.toBeInTheDocument();
          }
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  it('applies CardFooter align classes', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('left', 'center', 'right', 'space-between'),
        (align) => {
          cleanup();
          const { container } = render(
            <Card>
              <CardFooter align={align}>Footer</CardFooter>
            </Card>
          );
          
          const footer = container.querySelector('[class*="footer"]');
          expect(footer?.className).toContain(`footer--${align}`);
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });
});
