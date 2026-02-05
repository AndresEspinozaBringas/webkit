import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import { RadioGroup } from './Radio';

afterEach(() => {
  cleanup();
});

// Helper to generate valid options
const optionArb = fc.record({
  value: fc.stringMatching(/^[a-z]{1,10}$/),
  label: fc.stringMatching(/^[A-Z][a-z]{2,10}$/), // Unique labels starting with uppercase
  disabled: fc.boolean(),
});

const optionsArb = fc.array(optionArb, { minLength: 2, maxLength: 5 })
  .filter(opts => {
    const values = opts.map(o => o.value);
    const labels = opts.map(o => o.label);
    // Ensure unique values AND unique labels
    return new Set(values).size === values.length && 
           new Set(labels).size === labels.length;
  });

/**
 * Property 14: RadioGroup options rendering
 * For any RadioGroup with options array, all non-disabled options SHALL render
 * with correct labels and values.
 * **Validates: Requirements 3.1**
 */
describe('Property 14: RadioGroup options rendering', () => {
  it('renders all options with correct labels', () => {
    fc.assert(
      fc.property(optionsArb, (options) => {
        cleanup();

        render(<RadioGroup name="test" options={options} />);

        options.forEach((option) => {
          expect(screen.getByText(option.label)).toBeInTheDocument();
        });
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 15: RadioGroup selection behavior
 * For any RadioGroup, clicking an option SHALL select it (deselecting others)
 * and call onChange with the option's value.
 * **Validates: Requirements 3.2, 3.3**
 */
describe('Property 15: RadioGroup selection behavior', () => {
  it('selects clicked option and calls onChange', () => {
    fc.assert(
      fc.property(
        optionsArb.filter(opts => opts.some(o => !o.disabled)),
        (options) => {
          cleanup();

          const onChange = vi.fn();
          render(<RadioGroup name="test" options={options} onChange={onChange} />);

          // Find first non-disabled option
          const enabledOption = options.find((o) => !o.disabled);
          if (!enabledOption) return;

          const radio = screen.getByLabelText(enabledOption.label);
          fireEvent.click(radio);

          expect(onChange).toHaveBeenCalledWith(enabledOption.value);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('only one option can be selected at a time', () => {
    const options = [
      { value: 'a', label: 'Option A', disabled: false },
      { value: 'b', label: 'Option B', disabled: false },
      { value: 'c', label: 'Option C', disabled: false },
    ];

    render(<RadioGroup name="test" options={options} defaultValue="a" />);

    const radios = screen.getAllByRole('radio');
    
    // Initially first is checked
    expect(radios[0]).toBeChecked();
    expect(radios[1]).not.toBeChecked();
    expect(radios[2]).not.toBeChecked();

    // Click second option
    fireEvent.click(radios[1]);

    // Now second is checked, first is not
    expect(radios[0]).not.toBeChecked();
    expect(radios[1]).toBeChecked();
    expect(radios[2]).not.toBeChecked();
  });
});

/**
 * Property 16: RadioGroup keyboard navigation
 * For any RadioGroup, Arrow Down/Right SHALL move focus to next enabled option,
 * Arrow Up/Left SHALL move focus to previous enabled option, skipping disabled options.
 * **Validates: Requirements 3.4, 3.5, 3.10**
 */
describe('Property 16: RadioGroup keyboard navigation', () => {
  it('navigates with arrow keys in vertical orientation', () => {
    const options = [
      { value: 'a', label: 'Option A', disabled: false },
      { value: 'b', label: 'Option B', disabled: false },
      { value: 'c', label: 'Option C', disabled: false },
    ];

    render(
      <RadioGroup
        name="test"
        options={options}
        defaultValue="a"
        orientation="vertical"
      />
    );

    const container = screen.getByRole('radiogroup');

    // Press ArrowDown to go to next
    fireEvent.keyDown(container, { key: 'ArrowDown' });
    expect(screen.getByLabelText('Option B')).toBeChecked();

    // Press ArrowDown again
    fireEvent.keyDown(container, { key: 'ArrowDown' });
    expect(screen.getByLabelText('Option C')).toBeChecked();

    // Press ArrowDown to wrap around
    fireEvent.keyDown(container, { key: 'ArrowDown' });
    expect(screen.getByLabelText('Option A')).toBeChecked();
  });

  it('skips disabled options during navigation', () => {
    const options = [
      { value: 'a', label: 'Option A', disabled: false },
      { value: 'b', label: 'Option B', disabled: true },
      { value: 'c', label: 'Option C', disabled: false },
    ];

    render(
      <RadioGroup name="test" options={options} defaultValue="a" />
    );

    const container = screen.getByRole('radiogroup');

    // Press ArrowDown - should skip B and go to C
    fireEvent.keyDown(container, { key: 'ArrowDown' });
    expect(screen.getByLabelText('Option C')).toBeChecked();
  });
});

/**
 * Property 17: RadioGroup ARIA attributes
 * For any RadioGroup, the container SHALL have role="radiogroup", and each option
 * SHALL have role="radio" with aria-checked reflecting selection state.
 * **Validates: Requirements 3.7, 3.8**
 */
describe('Property 17: RadioGroup ARIA attributes', () => {
  it('has correct ARIA attributes', () => {
    fc.assert(
      fc.property(optionsArb, (options) => {
        cleanup();

        const defaultValue = options[0]?.value || '';
        render(
          <RadioGroup name="test" options={options} defaultValue={defaultValue} />
        );

        // Container has role="radiogroup"
        expect(screen.getByRole('radiogroup')).toBeInTheDocument();

        // Each option has role="radio"
        const radios = screen.getAllByRole('radio');
        expect(radios.length).toBe(options.length);

        // Selected option has aria-checked="true"
        radios.forEach((radio, index) => {
          const isSelected = options[index].value === defaultValue;
          expect(radio.getAttribute('aria-checked')).toBe(
            isSelected ? 'true' : 'false'
          );
        });
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 18: RadioGroup orientation styling
 * For any valid orientation prop, the RadioGroup SHALL apply the corresponding
 * CSS class for layout direction.
 * **Validates: Requirements 3.6**
 */
describe('Property 18: RadioGroup orientation styling', () => {
  it('applies correct orientation class', () => {
    const orientations = ['horizontal', 'vertical'] as const;

    fc.assert(
      fc.property(fc.constantFrom(...orientations), (orientation) => {
        cleanup();

        const options = [
          { value: 'a', label: 'A', disabled: false },
          { value: 'b', label: 'B', disabled: false },
        ];

        render(
          <RadioGroup name="test" options={options} orientation={orientation} />
        );

        const group = screen.getByRole('radiogroup');
        expect(group.className).toContain(orientation);
        expect(group.getAttribute('aria-orientation')).toBe(orientation);
      }),
      { numRuns: 100 }
    );
  });
});
