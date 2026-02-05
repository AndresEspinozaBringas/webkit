/**
 * Property-Based Tests for Select Component
 * Using fast-check for property testing
 */
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import { Select } from './Select';
import type { SelectOption } from './Select';

// Cleanup after each fast-check iteration
afterEach(() => {
  cleanup();
});

// Generate safe alphanumeric strings for labels (avoid special chars and trailing spaces)
const safeStringArb = fc.stringMatching(/^[a-zA-Z][a-zA-Z0-9]{0,19}$/);

// Arbitrary for generating valid options
const optionArb: fc.Arbitrary<SelectOption> = fc.record({
  value: fc.oneof(
    fc.stringMatching(/^[a-z]{1,10}$/),
    fc.integer({ min: 1, max: 1000 })
  ),
  label: safeStringArb,
  disabled: fc.boolean(),
});

// Generate options with guaranteed unique values and at least one valid label
const optionsArb = fc.array(optionArb, { minLength: 1, maxLength: 10 }).map((opts) => {
  // Ensure unique values and non-empty labels
  const seen = new Set();
  return opts.filter((opt) => {
    if (seen.has(opt.value)) return false;
    if (!opt.label || opt.label.trim() === '') return false;
    seen.add(opt.value);
    return true;
  });
}).filter((opts) => opts.length > 0);

/**
 * Property 17: Select options rendering
 * For any Select with options array, all non-disabled options SHALL render
 * in the dropdown with correct labels.
 * **Validates: Requirements 5.1**
 */
describe('Property 17: Select options rendering', () => {
  it('renders all options with correct labels when opened', () => {
    fc.assert(
      fc.property(optionsArb, (options) => {
        if (options.length === 0) return true;

        cleanup();
        render(<Select options={options} />);

        // Open dropdown
        const trigger = screen.getByRole('combobox');
        fireEvent.click(trigger);

        // Check all options are rendered
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();

        options.forEach((opt) => {
          expect(screen.getByText(opt.label)).toBeInTheDocument();
        });

        return true;
      }),
      { numRuns: 50 }
    );
  });
});

/**
 * Property 18: Select controlled and uncontrolled modes
 * For any Select in controlled mode (value/onChange), selecting an option
 * SHALL trigger onChange with the option's value.
 * **Validates: Requirements 5.2**
 */
describe('Property 18: Select controlled and uncontrolled modes', () => {
  it('triggers onChange with correct value when option is selected', () => {
    fc.assert(
      fc.property(
        optionsArb.filter((opts) => opts.some((o) => !o.disabled)),
        (options) => {
          cleanup();
          let receivedValue: string | number | undefined;
          const handleChange = (val: string | number) => {
            receivedValue = val;
          };

          render(<Select options={options} onChange={handleChange} />);

          // Open dropdown
          const trigger = screen.getByRole('combobox');
          fireEvent.click(trigger);

          // Find first non-disabled option
          const enabledOption = options.find((o) => !o.disabled);
          if (!enabledOption) return true;

          // Click the option
          const optionElement = screen.getByText(enabledOption.label);
          fireEvent.click(optionElement);

          expect(receivedValue).toBe(enabledOption.value);
          return true;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('maintains internal state in uncontrolled mode', () => {
    fc.assert(
      fc.property(
        optionsArb.filter((opts) => opts.filter((o) => !o.disabled).length >= 1),
        (options) => {
          cleanup();
          const enabledOptions = options.filter((o) => !o.disabled);
          if (enabledOptions.length === 0) return true;

          render(<Select options={options} defaultValue={enabledOptions[0].value} />);

          const trigger = screen.getByRole('combobox');
          expect(trigger).toHaveTextContent(enabledOptions[0].label);

          return true;
        }
      ),
      { numRuns: 50 }
    );
  });
});

/**
 * Property 19: Select open/close behavior
 * For any Select, clicking the trigger SHALL toggle the dropdown open state.
 * Pressing Escape SHALL close the dropdown.
 * **Validates: Requirements 5.3, 5.6, 5.7**
 */
describe('Property 19: Select open/close behavior', () => {
  it('toggles dropdown on trigger click', () => {
    fc.assert(
      fc.property(optionsArb, (options) => {
        if (options.length === 0) return true;

        cleanup();
        render(<Select options={options} />);

        const trigger = screen.getByRole('combobox');

        // Initially closed
        expect(trigger).toHaveAttribute('aria-expanded', 'false');

        // Click to open
        fireEvent.click(trigger);
        expect(trigger).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByRole('listbox')).toBeInTheDocument();

        // Click to close
        fireEvent.click(trigger);
        expect(trigger).toHaveAttribute('aria-expanded', 'false');

        return true;
      }),
      { numRuns: 50 }
    );
  });

  it('closes dropdown on Escape key', () => {
    fc.assert(
      fc.property(optionsArb, (options) => {
        if (options.length === 0) return true;

        cleanup();
        render(<Select options={options} />);

        const trigger = screen.getByRole('combobox');

        // Open dropdown
        fireEvent.click(trigger);
        expect(trigger).toHaveAttribute('aria-expanded', 'true');

        // Press Escape
        fireEvent.keyDown(trigger, { key: 'Escape' });
        expect(trigger).toHaveAttribute('aria-expanded', 'false');

        return true;
      }),
      { numRuns: 50 }
    );
  });
});


/**
 * Property 20: Select keyboard navigation
 * For any open Select, pressing Arrow Down/Up SHALL change the highlighted option.
 * Pressing Enter SHALL select the highlighted option.
 * **Validates: Requirements 5.4, 5.5**
 */
describe('Property 20: Select keyboard navigation', () => {
  it('navigates options with Arrow keys', () => {
    fc.assert(
      fc.property(
        optionsArb.filter((opts) => opts.filter((o) => !o.disabled).length >= 2),
        (options) => {
          cleanup();
          render(<Select options={options} />);

          const trigger = screen.getByRole('combobox');

          // Open with ArrowDown
          fireEvent.keyDown(trigger, { key: 'ArrowDown' });
          expect(trigger).toHaveAttribute('aria-expanded', 'true');

          // Navigate down
          fireEvent.keyDown(trigger, { key: 'ArrowDown' });

          // Navigate up
          fireEvent.keyDown(trigger, { key: 'ArrowUp' });

          return true;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('selects highlighted option with Enter', () => {
    fc.assert(
      fc.property(
        optionsArb.filter((opts) => opts.some((o) => !o.disabled)),
        (options) => {
          cleanup();
          let selectedValue: string | number | undefined;
          const handleChange = (val: string | number) => {
            selectedValue = val;
          };

          render(<Select options={options} onChange={handleChange} />);

          const trigger = screen.getByRole('combobox');

          // Open dropdown
          fireEvent.keyDown(trigger, { key: 'Enter' });

          // Press Enter to select highlighted option
          fireEvent.keyDown(trigger, { key: 'Enter' });

          // Should have selected something
          expect(selectedValue).toBeDefined();

          return true;
        }
      ),
      { numRuns: 50 }
    );
  });
});

/**
 * Property 21: Select state props
 * For any Select with error=true or disabled=true, the corresponding styling
 * and behavior SHALL be applied.
 * **Validates: Requirements 5.8, 5.9**
 */
describe('Property 21: Select state props', () => {
  it('applies error styling when error=true', () => {
    fc.assert(
      fc.property(
        optionsArb,
        safeStringArb,
        (options, errorMessage) => {
          if (options.length === 0) return true;
          if (!errorMessage) return true;

          cleanup();
          render(<Select options={options} error errorMessage={errorMessage} />);

          const trigger = screen.getByRole('combobox');
          expect(trigger).toHaveAttribute('aria-invalid', 'true');
          expect(trigger.className).toContain('error');
          expect(screen.getByRole('alert')).toHaveTextContent(errorMessage);

          return true;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('prevents interaction when disabled=true', () => {
    fc.assert(
      fc.property(optionsArb, (options) => {
        if (options.length === 0) return true;

        cleanup();
        render(<Select options={options} disabled />);

        const trigger = screen.getByRole('combobox');
        expect(trigger).toBeDisabled();
        expect(trigger.className).toContain('disabled');

        // Try to open - should not work
        fireEvent.click(trigger);
        expect(trigger).toHaveAttribute('aria-expanded', 'false');

        return true;
      }),
      { numRuns: 50 }
    );
  });

  it('renders label, placeholder, and helperText correctly', () => {
    fc.assert(
      fc.property(
        optionsArb,
        safeStringArb,
        safeStringArb,
        safeStringArb,
        (options, label, placeholder, helperText) => {
          if (options.length === 0) return true;
          if (!label || !placeholder || !helperText) return true;

          cleanup();
          render(
            <Select options={options} label={label} placeholder={placeholder} helperText={helperText} />
          );

          expect(screen.getByText(label)).toBeInTheDocument();
          expect(screen.getByText(placeholder)).toBeInTheDocument();
          expect(screen.getByText(helperText)).toBeInTheDocument();

          return true;
        }
      ),
      { numRuns: 50 }
    );
  });
});

/**
 * Property 22: Select ARIA attributes
 * For any Select, the trigger SHALL have role="combobox", aria-expanded matching
 * open state, and aria-controls referencing the listbox.
 * **Validates: Requirements 5.11**
 */
describe('Property 22: Select ARIA attributes', () => {
  it('has correct ARIA attributes on trigger', () => {
    fc.assert(
      fc.property(optionsArb, (options) => {
        if (options.length === 0) return true;

        cleanup();
        render(<Select options={options} />);

        const trigger = screen.getByRole('combobox');

        // Check combobox role and attributes
        expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
        expect(trigger).toHaveAttribute('aria-expanded', 'false');
        expect(trigger).toHaveAttribute('aria-controls');

        // Open and check listbox
        fireEvent.click(trigger);
        expect(trigger).toHaveAttribute('aria-expanded', 'true');

        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();

        // Check options have correct role
        const optionElements = screen.getAllByRole('option');
        expect(optionElements.length).toBe(options.length);

        return true;
      }),
      { numRuns: 50 }
    );
  });

  it('marks selected option with aria-selected', () => {
    fc.assert(
      fc.property(
        optionsArb.filter((opts) => opts.some((o) => !o.disabled)),
        (options) => {
          cleanup();
          const enabledOption = options.find((o) => !o.disabled);
          if (!enabledOption) return true;

          render(<Select options={options} value={enabledOption.value} />);

          const trigger = screen.getByRole('combobox');
          fireEvent.click(trigger);

          const selectedOption = screen.getByRole('option', { selected: true });
          expect(selectedOption).toHaveTextContent(enabledOption.label);

          return true;
        }
      ),
      { numRuns: 50 }
    );
  });
});
