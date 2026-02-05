import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import fc from 'fast-check';
import { Input } from './Input';

/**
 * Property-Based Tests for Input Component
 * **Validates: Requirements 2.1, 2.2, 2.3, 2.5, 2.6, 2.7, 2.9, 2.10, 2.11**
 */

afterEach(() => {
  cleanup();
});

describe('Input Property Tests', () => {
  /**
   * Property 5: Input type attribute
   * For any valid type prop, the input element SHALL have the corresponding type attribute.
   * **Validates: Requirements 2.1**
   */
  it('applies correct type attribute for any valid type', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('text', 'email', 'password', 'number', 'tel', 'url'),
        (type) => {
          cleanup();
          render(<Input type={type} />);
          const inputElement = document.querySelector('input');
          expect(inputElement).toHaveAttribute('type', type);
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 6: Input state styling
   * For any Input with error=true, success=true, or disabled=true,
   * the corresponding CSS class SHALL be applied.
   * **Validates: Requirements 2.2, 2.6, 2.7**
   */
  it('applies correct state classes', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        fc.boolean(),
        fc.boolean(),
        (error, success, disabled) => {
          cleanup();
          render(<Input error={error} success={success} disabled={disabled} />);
          const input = document.querySelector('input');
          
          if (error) {
            expect(input?.className).toContain('input--error');
          }
          if (success) {
            expect(input?.className).toContain('input--success');
          }
          if (disabled) {
            expect(input?.className).toContain('input--disabled');
            expect(input).toBeDisabled();
          }
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 7: Input text content rendering
   * For any Input with label, helperText, or errorMessage props,
   * the corresponding text content SHALL render.
   * **Validates: Requirements 2.3, 2.5, 2.6**
   */
  it('renders text content correctly', () => {
    fc.assert(
      fc.property(
        fc.option(fc.constantFrom('Label Text', 'Username', 'Email')),
        fc.option(fc.constantFrom('Helper text here', 'Enter your value')),
        fc.option(fc.constantFrom('This field is required', 'Invalid input')),
        (labelOpt, helperOpt, errorOpt) => {
          cleanup();
          const label = labelOpt ?? undefined;
          const helperText = helperOpt ?? undefined;
          const errorMessage = errorOpt ?? undefined;
          const error = !!errorMessage;
          
          render(
            <Input
              label={label}
              helperText={helperText}
              errorMessage={errorMessage}
              error={error}
            />
          );
          
          if (label) {
            expect(screen.getByText(label)).toBeInTheDocument();
          }
          
          // Error message takes precedence over helper text
          if (error && errorMessage) {
            expect(screen.getByRole('alert')).toHaveTextContent(errorMessage);
          } else if (helperText) {
            expect(document.body).toHaveTextContent(helperText);
          }
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 8: Input controlled and uncontrolled modes
   * For any Input, onChange SHALL be triggered when typing.
   * **Validates: Requirements 2.9**
   */
  it('triggers onChange when typing', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 20 }),
        (text) => {
          cleanup();
          const onChange = vi.fn();
          render(<Input onChange={onChange} />);
          
          const input = document.querySelector('input')!;
          fireEvent.change(input, { target: { value: text } });
          
          expect(onChange).toHaveBeenCalled();
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 9: Input ARIA attributes
   * For any Input with label, htmlFor SHALL match input id.
   * For any Input with error=true, aria-invalid SHALL be "true".
   * **Validates: Requirements 2.10, 2.11**
   */
  it('applies correct ARIA attributes', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        fc.option(fc.string({ minLength: 2, maxLength: 20 }).filter(s => s.trim().length > 0)),
        (error, labelOpt) => {
          cleanup();
          const label = labelOpt ?? undefined;
          const errorMessage = error ? 'Error message' : undefined;
          
          render(
            <Input
              label={label}
              error={error}
              errorMessage={errorMessage}
            />
          );
          
          const input = document.querySelector('input')!;
          
          if (error) {
            expect(input).toHaveAttribute('aria-invalid', 'true');
          }
          
          if (label) {
            const labelElement = document.querySelector('label');
            expect(labelElement).toHaveAttribute('for', input.id);
          }
          
          if (error && errorMessage) {
            expect(input).toHaveAttribute('aria-describedby');
          }
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });
});
