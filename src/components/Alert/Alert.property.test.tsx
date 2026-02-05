import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import { Alert } from './Alert';

afterEach(() => {
  cleanup();
});

const types = ['success', 'warning', 'error', 'info'] as const;
const variants = ['filled', 'outlined', 'soft'] as const;

/**
 * Property 28: Alert type and variant styling
 * For any valid combination of type and variant, the Alert SHALL apply
 * the corresponding CSS classes and colors.
 * **Validates: Requirements 6.1, 6.2**
 */
describe('Property 28: Alert type and variant styling', () => {
  it('applies correct type and variant classes', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...types),
        fc.constantFrom(...variants),
        (type, variant) => {
          cleanup();

          render(
            <Alert type={type} variant={variant}>
              Test
            </Alert>
          );

          const alert = screen.getByText('Test').parentElement;
          expect(alert?.className).toContain(type);
          expect(alert?.className).toContain(variant);
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 30: Alert icon rendering
 * For any Alert with icon=true or icon=undefined, an auto-icon based on type
 * SHALL render. For any Alert with icon as ReactNode, that custom icon SHALL render.
 * For any Alert with icon=false, no icon SHALL render.
 * **Validates: Requirements 6.4, 6.5, 6.6**
 */
describe('Property 30: Alert icon rendering', () => {
  it('renders auto icon by default', () => {
    fc.assert(
      fc.property(fc.constantFrom(...types), (type) => {
        cleanup();

        const { container } = render(<Alert type={type}>Test</Alert>);
        const icon = container.querySelector('[aria-hidden="true"]');
        expect(icon).toBeInTheDocument();
      }),
      { numRuns: 100 }
    );
  });

  it('does not render icon when icon=false', () => {
    cleanup();

    const { container } = render(<Alert icon={false}>Test</Alert>);
    const icon = container.querySelector('[aria-hidden="true"]');
    expect(icon).toBeNull();
  });

  it('renders custom icon', () => {
    render(
      <Alert icon={<span data-testid="custom">Custom</span>}>
        Test
      </Alert>
    );

    expect(screen.getByTestId('custom')).toBeInTheDocument();
  });
});

/**
 * Property 32: Alert ARIA role
 * For any Alert with type="error", role SHALL be "alert".
 * For any Alert with other types, role SHALL be "status".
 * **Validates: Requirements 6.8**
 */
describe('Property 32: Alert ARIA role', () => {
  it('has role="alert" for error type', () => {
    render(<Alert type="error">Test</Alert>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('has role="status" for non-error types', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('success', 'warning', 'info'),
        (type) => {
          cleanup();

          render(<Alert type={type as any}>Test</Alert>);
          expect(screen.getByRole('status')).toBeInTheDocument();
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 31: Alert closable behavior
 * For any Alert with closable=true, an X button SHALL render and clicking it
 * SHALL call onClose.
 * **Validates: Requirements 6.7**
 */
describe('Property 31: Alert closable behavior', () => {
  it('renders close button and calls onClose', () => {
    const onClose = vi.fn();
    render(
      <Alert closable onClose={onClose}>
        Test
      </Alert>
    );

    const closeButton = screen.getByLabelText('Cerrar');
    expect(closeButton).toBeInTheDocument();

    fireEvent.click(closeButton);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
