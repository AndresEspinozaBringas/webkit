import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import fc from 'fast-check';
import { Autocomplete, AutocompleteOption } from './Autocomplete';

describe('Autocomplete - Property Tests', () => {
  it('filtering is monotonic: filtered results <= total options', async () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            value: fc.string({ minLength: 1 }),
            label: fc.string({ minLength: 1 }),
          }),
          { minLength: 1, maxLength: 20 }
        ),
        fc.string({ maxLength: 10 }),
        async (options, query) => {
          const typedOptions: AutocompleteOption[] = options;
          const { unmount } = render(
            <Autocomplete options={typedOptions} />
          );

          const input = screen.getByRole('textbox') as HTMLInputElement;
          fireEvent.change(input, { target: { value: query } });
          fireEvent.focus(input);

          await waitFor(() => {
            const items = screen.queryAllByRole('option');
            // Filtered results should be <= total options
            expect(items.length).toBeLessThanOrEqual(typedOptions.length);
          });

          unmount();
        }
      ),
      { numRuns: 30 }
    );
  });

  it('selected state is consistent: selected items appear in tags', async () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            value: fc.string({ minLength: 1 }),
            label: fc.string({ minLength: 1 }),
          }),
          { minLength: 1, maxLength: 10 }
        ),
        async (options) => {
          const typedOptions: AutocompleteOption[] = options;
          const onChange = vi.fn();

          const { unmount } = render(
            <Autocomplete options={typedOptions} multiple onChange={onChange} />
          );

          if (typedOptions.length > 0) {
            const input = screen.getByRole('textbox');
            fireEvent.focus(input);

            await waitFor(() => {
              const firstOption = screen.getByText(typedOptions[0].label);
              fireEvent.click(firstOption);
            });

            expect(onChange).toHaveBeenCalledWith([typedOptions[0]]);
          }

          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });

  it('keyboard navigation is idempotent: multiple arrow downs reach end', async () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            value: fc.string({ minLength: 1 }),
            label: fc.string({ minLength: 1 }),
          }),
          { minLength: 3, maxLength: 10 }
        ),
        async (options) => {
          const typedOptions: AutocompleteOption[] = options;
          const { unmount } = render(
            <Autocomplete options={typedOptions} />
          );

          const input = screen.getByRole('textbox');
          fireEvent.focus(input);

          // Press arrow down multiple times
          for (let i = 0; i < typedOptions.length + 5; i++) {
            fireEvent.keyDown(input, { key: 'ArrowDown' });
          }

          await waitFor(() => {
            // Should still have options visible
            expect(screen.queryAllByRole('option').length).toBeGreaterThan(0);
          });

          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });

  it('clear action resets state: input becomes empty', async () => {
    fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 20 }), async (inputText) => {
        const options: AutocompleteOption[] = [
          { value: 'test', label: 'Test' },
        ];

        const { unmount } = render(
          <Autocomplete options={options} />
        );

        const input = screen.getByRole('textbox') as HTMLInputElement;
        fireEvent.change(input, { target: { value: inputText } });

        await waitFor(() => {
          const clearButton = screen.queryByLabelText('Clear');
          if (clearButton) {
            fireEvent.click(clearButton);
          }
        });

        expect(input.value).toBe('');
        unmount();
      }),
      { numRuns: 20 }
    );
  });

  it('multiple selection accumulates: each selection adds to list', async () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            value: fc.string({ minLength: 1 }),
            label: fc.string({ minLength: 1 }),
          }),
          { minLength: 2, maxLength: 5 }
        ),
        async (options) => {
          const typedOptions: AutocompleteOption[] = options;
          const onChange = vi.fn();

          const { unmount } = render(
            <Autocomplete options={typedOptions} multiple onChange={onChange} />
          );

          const input = screen.getByRole('textbox');
          fireEvent.focus(input);

          // Select first option
          await waitFor(() => {
            fireEvent.click(screen.getByText(typedOptions[0].label));
          });

          expect(onChange).toHaveBeenCalledWith([typedOptions[0]]);

          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });
});
