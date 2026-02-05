/**
 * Unit Tests for Select Component
 */
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Select, SelectOption } from './Select';

const defaultOptions: SelectOption[] = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
  { value: '3', label: 'Option 3' },
];

const optionsWithDisabled: SelectOption[] = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2', disabled: true },
  { value: '3', label: 'Option 3' },
];

const optionsWithIcons: SelectOption[] = [
  { value: '1', label: 'Option 1', icon: <span data-testid="icon-1">🔵</span> },
  { value: '2', label: 'Option 2', icon: <span data-testid="icon-2">🟢</span> },
];

describe('Select', () => {
  describe('Rendering', () => {
    it('renders with placeholder', () => {
      render(<Select options={defaultOptions} placeholder="Select an option" />);
      expect(screen.getByText('Select an option')).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Select options={defaultOptions} label="Choose option" />);
      expect(screen.getByText('Choose option')).toBeInTheDocument();
    });

    it('renders with helper text', () => {
      render(<Select options={defaultOptions} helperText="This is helper text" />);
      expect(screen.getByText('This is helper text')).toBeInTheDocument();
    });

    it('renders required indicator when required', () => {
      render(<Select options={defaultOptions} label="Required field" required />);
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('renders selected option label', () => {
      render(<Select options={defaultOptions} value="2" />);
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('renders with default value in uncontrolled mode', () => {
      render(<Select options={defaultOptions} defaultValue="3" />);
      expect(screen.getByText('Option 3')).toBeInTheDocument();
    });
  });

  describe('Dropdown behavior', () => {
    it('opens dropdown on click', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);

      expect(screen.getByRole('listbox')).toBeInTheDocument();
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('closes dropdown on second click', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');

      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('renders all options in dropdown', () => {
      render(<Select options={defaultOptions} />);
      fireEvent.click(screen.getByRole('combobox'));

      defaultOptions.forEach((opt) => {
        expect(screen.getByText(opt.label)).toBeInTheDocument();
      });
    });

    it('renders options with icons', () => {
      render(<Select options={optionsWithIcons} />);
      fireEvent.click(screen.getByRole('combobox'));

      expect(screen.getByTestId('icon-1')).toBeInTheDocument();
      expect(screen.getByTestId('icon-2')).toBeInTheDocument();
    });
  });

  describe('Selection', () => {
    it('calls onChange when option is selected', () => {
      const handleChange = vi.fn();
      render(<Select options={defaultOptions} onChange={handleChange} />);

      fireEvent.click(screen.getByRole('combobox'));
      fireEvent.click(screen.getByText('Option 2'));

      expect(handleChange).toHaveBeenCalledWith('2');
    });

    it('closes dropdown after selection', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);
      fireEvent.click(screen.getByText('Option 2'));

      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('updates display after selection in uncontrolled mode', () => {
      render(<Select options={defaultOptions} />);

      fireEvent.click(screen.getByRole('combobox'));
      fireEvent.click(screen.getByText('Option 2'));

      expect(screen.getByRole('combobox')).toHaveTextContent('Option 2');
    });

    it('does not select disabled option', () => {
      const handleChange = vi.fn();
      render(<Select options={optionsWithDisabled} onChange={handleChange} />);

      fireEvent.click(screen.getByRole('combobox'));
      fireEvent.click(screen.getByText('Option 2'));

      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe('Clearable', () => {
    it('shows clear button when clearable and has value', () => {
      render(<Select options={defaultOptions} value="1" clearable />);
      expect(screen.getByLabelText('Limpiar selección')).toBeInTheDocument();
    });

    it('does not show clear button when no value', () => {
      render(<Select options={defaultOptions} clearable />);
      expect(screen.queryByLabelText('Limpiar selección')).not.toBeInTheDocument();
    });

    it('clears selection when clear button is clicked', () => {
      const handleChange = vi.fn();
      render(<Select options={defaultOptions} value="1" clearable onChange={handleChange} />);

      fireEvent.click(screen.getByLabelText('Limpiar selección'));

      expect(handleChange).toHaveBeenCalledWith('');
    });
  });


  describe('Keyboard navigation', () => {
    it('opens dropdown with Enter key', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.keyDown(trigger, { key: 'Enter' });

      expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('opens dropdown with Space key', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.keyDown(trigger, { key: ' ' });

      expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('opens dropdown with ArrowDown key', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.keyDown(trigger, { key: 'ArrowDown' });

      expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('closes dropdown with Escape key', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');

      fireEvent.keyDown(trigger, { key: 'Escape' });
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('navigates options with ArrowDown', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);
      fireEvent.keyDown(trigger, { key: 'ArrowDown' });

      // Should highlight next option
      const options = screen.getAllByRole('option');
      expect(options.some((opt) => opt.className.includes('highlighted'))).toBe(true);
    });

    it('navigates options with ArrowUp', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);
      fireEvent.keyDown(trigger, { key: 'ArrowUp' });

      const options = screen.getAllByRole('option');
      expect(options.some((opt) => opt.className.includes('highlighted'))).toBe(true);
    });

    it('selects highlighted option with Enter', () => {
      const handleChange = vi.fn();
      render(<Select options={defaultOptions} onChange={handleChange} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.keyDown(trigger, { key: 'ArrowDown' }); // Open and highlight first
      fireEvent.keyDown(trigger, { key: 'Enter' }); // Select

      expect(handleChange).toHaveBeenCalled();
    });

    it('skips disabled options when navigating', () => {
      render(<Select options={optionsWithDisabled} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);

      // Navigate down from first option (index 0)
      // Should skip disabled option 2 (index 1) and go to option 3 (index 2)
      fireEvent.keyDown(trigger, { key: 'ArrowDown' });

      // Should skip disabled option 2 and highlight option 3
      const option3 = screen.getByText('Option 3').closest('[role="option"]');
      expect(option3?.className).toContain('highlighted');
    });
  });

  describe('States', () => {
    it('applies disabled state', () => {
      render(<Select options={defaultOptions} disabled />);
      const trigger = screen.getByRole('combobox');

      expect(trigger).toBeDisabled();
      expect(trigger.className).toContain('disabled');
    });

    it('does not open when disabled', () => {
      render(<Select options={defaultOptions} disabled />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);

      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('applies error state', () => {
      render(<Select options={defaultOptions} error />);
      const trigger = screen.getByRole('combobox');

      expect(trigger).toHaveAttribute('aria-invalid', 'true');
      expect(trigger.className).toContain('error');
    });

    it('shows error message', () => {
      render(<Select options={defaultOptions} error errorMessage="This field is required" />);

      expect(screen.getByRole('alert')).toHaveTextContent('This field is required');
    });

    it('hides helper text when error is shown', () => {
      render(
        <Select
          options={defaultOptions}
          helperText="Helper text"
          error
          errorMessage="Error message"
        />
      );

      expect(screen.queryByText('Helper text')).not.toBeInTheDocument();
      expect(screen.getByText('Error message')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has combobox role', () => {
      render(<Select options={defaultOptions} />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('has aria-expanded attribute', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('has aria-haspopup attribute', () => {
      render(<Select options={defaultOptions} />);
      expect(screen.getByRole('combobox')).toHaveAttribute('aria-haspopup', 'listbox');
    });

    it('has aria-controls pointing to listbox', () => {
      render(<Select options={defaultOptions} />);
      const trigger = screen.getByRole('combobox');

      fireEvent.click(trigger);

      const listboxId = trigger.getAttribute('aria-controls');
      expect(screen.getByRole('listbox')).toHaveAttribute('id', listboxId);
    });

    it('has aria-labelledby when label is provided', () => {
      render(<Select options={defaultOptions} label="My Label" />);
      const trigger = screen.getByRole('combobox');

      expect(trigger).toHaveAttribute('aria-labelledby');
    });

    it('has aria-required when required', () => {
      render(<Select options={defaultOptions} required />);
      expect(screen.getByRole('combobox')).toHaveAttribute('aria-required', 'true');
    });

    it('options have correct role', () => {
      render(<Select options={defaultOptions} />);
      fireEvent.click(screen.getByRole('combobox'));

      const options = screen.getAllByRole('option');
      expect(options).toHaveLength(defaultOptions.length);
    });

    it('selected option has aria-selected', () => {
      render(<Select options={defaultOptions} value="2" />);
      fireEvent.click(screen.getByRole('combobox'));

      const selectedOption = screen.getByRole('option', { selected: true });
      expect(selectedOption).toHaveTextContent('Option 2');
    });

    it('disabled options have aria-disabled', () => {
      render(<Select options={optionsWithDisabled} />);
      fireEvent.click(screen.getByRole('combobox'));

      const disabledOption = screen.getByText('Option 2').closest('[role="option"]');
      expect(disabledOption).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('fullWidth', () => {
    it('applies fullWidth class by default', () => {
      const { container } = render(<Select options={defaultOptions} />);
      expect((container.firstChild as HTMLElement).className).toContain('fullWidth');
    });

    it('does not apply fullWidth class when false', () => {
      const { container } = render(<Select options={defaultOptions} fullWidth={false} />);
      expect((container.firstChild as HTMLElement).className).not.toContain('fullWidth');
    });
  });
});
