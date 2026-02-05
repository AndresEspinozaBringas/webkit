import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import { Checkbox } from './Checkbox';

afterEach(() => {
  cleanup();
});

/**
 * Property 10: Checkbox state rendering
 * For any Checkbox with checked, unchecked, indeterminate, or disabled state,
 * the component SHALL render the correct visual state and set aria-checked
 * to "true", "false", or "mixed" respectively.
 * **Validates: Requirements 2.1, 2.4, 2.7**
 */
describe('Property 10: Checkbox state rendering', () => {
  it('renders correct aria-checked for checked/unchecked states', () => {
    fc.assert(
      fc.property(fc.boolean(), (checked) => {
        cleanup();

        render(<Checkbox checked={checked} onChange={() => {}} label="Test" />);

        const checkbox = screen.getByRole('checkbox');
        expect(checkbox.getAttribute('aria-checked')).toBe(checked ? 'true' : 'false');
      }),
      { numRuns: 100 }
    );
  });

  it('renders aria-checked="mixed" for indeterminate state', () => {
    fc.assert(
      fc.property(fc.boolean(), (checked) => {
        cleanup();

        render(
          <Checkbox
            checked={checked}
            onChange={() => {}}
            indeterminate={true}
            label="Test"
          />
        );

        const checkbox = screen.getByRole('checkbox');
        expect(checkbox.getAttribute('aria-checked')).toBe('mixed');
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 11: Checkbox controlled/uncontrolled modes
 * For any Checkbox in controlled mode (checked/onChange), clicking SHALL call
 * onChange with toggled value. For any Checkbox in uncontrolled mode (defaultChecked),
 * the component SHALL maintain its own state.
 * **Validates: Requirements 2.2, 2.3**
 */
describe('Property 11: Checkbox controlled/uncontrolled modes', () => {
  it('calls onChange with toggled value in controlled mode', () => {
    fc.assert(
      fc.property(fc.boolean(), (initialChecked) => {
        cleanup();

        const onChange = vi.fn();
        render(
          <Checkbox checked={initialChecked} onChange={onChange} label="Test" />
        );

        const checkbox = screen.getByRole('checkbox');
        fireEvent.click(checkbox);

        expect(onChange).toHaveBeenCalledWith(!initialChecked);
      }),
      { numRuns: 100 }
    );
  });

  it('maintains internal state in uncontrolled mode', () => {
    fc.assert(
      fc.property(fc.boolean(), (defaultChecked) => {
        cleanup();

        render(<Checkbox defaultChecked={defaultChecked} label="Test" />);

        const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
        expect(checkbox.checked).toBe(defaultChecked);

        fireEvent.click(checkbox);
        expect(checkbox.checked).toBe(!defaultChecked);
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 12: Checkbox disabled behavior
 * For any Checkbox with disabled=true, clicking SHALL NOT trigger onChange
 * and the component SHALL have disabled styling.
 * **Validates: Requirements 2.5**
 */
describe('Property 12: Checkbox disabled behavior', () => {
  it('does not trigger onChange when disabled', () => {
    fc.assert(
      fc.property(fc.boolean(), (checked) => {
        cleanup();

        const onChange = vi.fn();
        render(
          <Checkbox
            checked={checked}
            onChange={onChange}
            disabled={true}
            label="Test"
          />
        );

        const checkbox = screen.getByRole('checkbox');
        fireEvent.click(checkbox);

        expect(onChange).not.toHaveBeenCalled();
      }),
      { numRuns: 100 }
    );
  });

  it('has disabled attribute when disabled', () => {
    cleanup();

    render(<Checkbox disabled={true} label="Test" />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });
});

/**
 * Additional: Checkbox label association
 * For any Checkbox with label prop, the label text SHALL render and be
 * properly associated with the input via htmlFor/id.
 * **Validates: Requirements 2.6**
 */
describe('Checkbox label association', () => {
  it('associates label with checkbox via htmlFor', () => {
    // Use alphanumeric strings only to avoid text matching issues
    const safeStringArb = fc.stringMatching(/^[a-zA-Z][a-zA-Z0-9 ]{0,20}$/)
      .filter(s => s.trim().length > 0);

    fc.assert(
      fc.property(safeStringArb, (labelText) => {
        cleanup();

        render(<Checkbox label={labelText} />);

        const checkbox = screen.getByRole('checkbox');
        const labelElement = checkbox.closest('label');

        // Label should be associated with checkbox
        expect(checkbox.id).toBeTruthy();
        expect(labelElement?.getAttribute('for')).toBe(checkbox.id);
      }),
      { numRuns: 100 }
    );
  });
});
