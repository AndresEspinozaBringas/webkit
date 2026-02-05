import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import { Switch } from './Switch';

afterEach(() => {
  cleanup();
});

/**
 * Property 19: Switch size styling
 * For any valid size prop (sm, md, lg), the Switch SHALL apply the corresponding
 * CSS class with correct dimensions.
 * **Validates: Requirements 4.2**
 */
describe('Property 19: Switch size styling', () => {
  it('applies correct size class', () => {
    const sizes = ['sm', 'md', 'lg'] as const;

    fc.assert(
      fc.property(fc.constantFrom(...sizes), (size) => {
        cleanup();

        render(<Switch size={size} />);

        const switchEl = screen.getByRole('switch');
        expect(switchEl.className).toContain(size);
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 20: Switch toggle behavior
 * For any Switch, clicking SHALL toggle the checked state and call onChange
 * with the new value. For any disabled Switch, clicking SHALL NOT trigger onChange.
 * **Validates: Requirements 4.3, 4.4, 4.5**
 */
describe('Property 20: Switch toggle behavior', () => {
  it('toggles state and calls onChange on click', () => {
    fc.assert(
      fc.property(fc.boolean(), (initialChecked) => {
        cleanup();

        const onChange = vi.fn();
        render(
          <Switch checked={initialChecked} onChange={onChange} />
        );

        const switchEl = screen.getByRole('switch');
        fireEvent.click(switchEl);

        expect(onChange).toHaveBeenCalledWith(!initialChecked);
      }),
      { numRuns: 100 }
    );
  });

  it('does not trigger onChange when disabled', () => {
    fc.assert(
      fc.property(fc.boolean(), (checked) => {
        cleanup();

        const onChange = vi.fn();
        render(
          <Switch checked={checked} onChange={onChange} disabled />
        );

        const switchEl = screen.getByRole('switch');
        fireEvent.click(switchEl);

        expect(onChange).not.toHaveBeenCalled();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 21: Switch ARIA attributes
 * For any Switch, the component SHALL have role="switch" and aria-checked
 * reflecting the current state ("true" or "false").
 * **Validates: Requirements 4.7**
 */
describe('Property 21: Switch ARIA attributes', () => {
  it('has correct ARIA attributes', () => {
    fc.assert(
      fc.property(fc.boolean(), (checked) => {
        cleanup();

        render(<Switch checked={checked} onChange={() => {}} />);

        const switchEl = screen.getByRole('switch');
        expect(switchEl.getAttribute('aria-checked')).toBe(
          checked ? 'true' : 'false'
        );
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 22: Switch label association
 * For any Switch with label prop, the label text SHALL render and be properly
 * associated with the switch control.
 * **Validates: Requirements 4.6**
 */
describe('Property 22: Switch label association', () => {
  it('renders label and associates with switch', () => {
    const safeStringArb = fc.stringMatching(/^[A-Za-z][a-z]{2,15}$/);

    fc.assert(
      fc.property(safeStringArb, (labelText) => {
        cleanup();

        render(<Switch label={labelText} />);

        const label = screen.getByText(labelText);
        const switchEl = screen.getByRole('switch');

        expect(label).toBeInTheDocument();
        expect(label.getAttribute('for')).toBe(switchEl.id);
      }),
      { numRuns: 100 }
    );
  });
});
