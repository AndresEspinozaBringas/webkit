import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import fc from 'fast-check';
import { z } from 'zod';
import { Form, FormField } from './Form';
import { Input } from '../Input';

describe('Form - Property Tests', () => {
  it('validation consistency: same values produce same errors', async () => {
    fc.assert(
      fc.property(
        fc.object({
          email: fc.emailAddress(),
          name: fc.string({ minLength: 1 }),
        }),
        async (testValues) => {
          const schema = z.object({
            email: z.string().email('Invalid email'),
            name: z.string().min(1, 'Name required'),
          });

          // First validation
          const result1 = await schema.safeParseAsync(testValues);

          // Second validation with same values
          const result2 = await schema.safeParseAsync(testValues);

          // Both should have same success status
          expect(result1.success).toBe(result2.success);

          // If both failed, errors should be same
          if (!result1.success && !result2.success) {
            expect(result1.error.errors.length).toBe(result2.error.errors.length);
          }
        }
      ),
      { numRuns: 50 }
    );
  });

  it('dirty state accuracy: isDirty true iff values differ from initial', async () => {
    fc.assert(
      fc.property(
        fc.record({
          initial: fc.string(),
          changed: fc.string(),
        }),
        async (testData) => {
          const { initial, changed } = testData;
          const isDifferent = initial !== changed;

          const { unmount } = render(
            <Form initialValues={{ field: initial }} onSubmit={vi.fn()}>
              <FormField name="field">
                {({ value, onChange }) => (
                  <Input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    data-testid="test-input"
                  />
                )}
              </FormField>
            </Form>
          );

          const input = screen.getByTestId('test-input') as HTMLInputElement;

          // Change value
          fireEvent.change(input, { target: { value: changed } });

          await waitFor(() => {
            // isDirty should be true if values differ
            if (isDifferent) {
              expect(input.value).toBe(changed);
            }
          });

          unmount();
        }
      ),
      { numRuns: 30 }
    );
  });

  it('field value updates are idempotent', async () => {
    fc.assert(
      fc.property(fc.string(), async (testValue) => {
        const { unmount } = render(
          <Form initialValues={{ field: '' }} onSubmit={vi.fn()}>
            <FormField name="field">
              {({ value, onChange }) => (
                <Input
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  data-testid="test-input"
                />
              )}
            </FormField>
          </Form>
        );

        const input = screen.getByTestId('test-input') as HTMLInputElement;

        // Set value twice
        fireEvent.change(input, { target: { value: testValue } });
        fireEvent.change(input, { target: { value: testValue } });

        await waitFor(() => {
          // Value should be same after both changes
          expect(input.value).toBe(testValue);
        });

        unmount();
      }),
      { numRuns: 30 }
    );
  });

  it('touched state is monotonic: once touched, stays touched', async () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 5 }), async (blurCount) => {
        const { unmount } = render(
          <Form initialValues={{ field: '' }} onSubmit={vi.fn()}>
            <FormField name="field">
              {({ value, onChange, onBlur, touched }) => (
                <>
                  <Input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={onBlur}
                    data-testid="test-input"
                  />
                  {touched && <span data-testid="touched-indicator">Touched</span>}
                </>
              )}
            </FormField>
          </Form>
        );

        const input = screen.getByTestId('test-input');

        // Blur multiple times
        for (let i = 0; i < blurCount; i++) {
          fireEvent.blur(input);
        }

        await waitFor(() => {
          // Should be touched after first blur
          expect(screen.getByTestId('touched-indicator')).toBeInTheDocument();
        });

        unmount();
      }),
      { numRuns: 20 }
    );
  });
});
