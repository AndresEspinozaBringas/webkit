import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  describe('Rendering', () => {
    it('renders a checkbox input', () => {
      render(<Checkbox />);
      expect(screen.getByRole('checkbox')).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Checkbox label="Accept terms" />);
      expect(screen.getByText('Accept terms')).toBeInTheDocument();
    });

    it('renders without label', () => {
      render(<Checkbox />);
      expect(screen.getByRole('checkbox')).toBeInTheDocument();
    });
  });

  describe('Controlled Mode', () => {
    it('reflects controlled checked state', () => {
      const { rerender } = render(
        <Checkbox checked={false} onChange={() => {}} />
      );

      expect(screen.getByRole('checkbox')).not.toBeChecked();

      rerender(<Checkbox checked={true} onChange={() => {}} />);
      expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('calls onChange with new value on click', () => {
      const onChange = vi.fn();
      render(<Checkbox checked={false} onChange={onChange} />);

      fireEvent.click(screen.getByRole('checkbox'));
      expect(onChange).toHaveBeenCalledWith(true);
    });

    it('calls onChange with false when unchecking', () => {
      const onChange = vi.fn();
      render(<Checkbox checked={true} onChange={onChange} />);

      fireEvent.click(screen.getByRole('checkbox'));
      expect(onChange).toHaveBeenCalledWith(false);
    });
  });

  describe('Uncontrolled Mode', () => {
    it('uses defaultChecked for initial state', () => {
      render(<Checkbox defaultChecked={true} />);
      expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('toggles state on click', () => {
      render(<Checkbox defaultChecked={false} />);

      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).not.toBeChecked();

      fireEvent.click(checkbox);
      expect(checkbox).toBeChecked();

      fireEvent.click(checkbox);
      expect(checkbox).not.toBeChecked();
    });

    it('calls onChange when provided', () => {
      const onChange = vi.fn();
      render(<Checkbox defaultChecked={false} onChange={onChange} />);

      fireEvent.click(screen.getByRole('checkbox'));
      expect(onChange).toHaveBeenCalledWith(true);
    });
  });

  describe('Indeterminate State', () => {
    it('sets indeterminate property on input', () => {
      render(<Checkbox indeterminate={true} />);

      const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
      expect(checkbox.indeterminate).toBe(true);
    });

    it('has aria-checked="mixed" when indeterminate', () => {
      render(<Checkbox indeterminate={true} />);

      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed');
    });

    it('indeterminate takes precedence over checked for aria-checked', () => {
      render(<Checkbox checked={true} indeterminate={true} onChange={() => {}} />);

      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed');
    });

    it('renders indeterminate icon', () => {
      const { container } = render(<Checkbox indeterminate={true} />);

      // Should have the minus icon (horizontal line)
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });
  });

  describe('Disabled State', () => {
    it('is disabled when disabled prop is true', () => {
      render(<Checkbox disabled={true} />);
      expect(screen.getByRole('checkbox')).toBeDisabled();
    });

    it('does not call onChange when disabled', () => {
      const onChange = vi.fn();
      render(<Checkbox disabled={true} onChange={onChange} />);

      fireEvent.click(screen.getByRole('checkbox'));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('applies disabled styling', () => {
      const { container } = render(<Checkbox disabled={true} label="Test" />);

      const label = container.querySelector('label');
      expect(label?.className).toContain('disabled');
    });
  });

  describe('ARIA Attributes', () => {
    it('has aria-checked="true" when checked', () => {
      render(<Checkbox checked={true} onChange={() => {}} />);
      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');
    });

    it('has aria-checked="false" when unchecked', () => {
      render(<Checkbox checked={false} onChange={() => {}} />);
      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'false');
    });

    it('has aria-checked="mixed" when indeterminate', () => {
      render(<Checkbox indeterminate={true} />);
      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed');
    });
  });

  describe('Label Association', () => {
    it('associates label with checkbox via htmlFor', () => {
      render(<Checkbox label="My Label" />);

      const checkbox = screen.getByRole('checkbox');
      const label = screen.getByText('My Label').closest('label');

      expect(label?.getAttribute('for')).toBe(checkbox.id);
    });

    it('uses provided id', () => {
      render(<Checkbox id="custom-id" label="Test" />);

      const checkbox = screen.getByRole('checkbox');
      expect(checkbox.id).toBe('custom-id');
    });

    it('clicking label toggles checkbox', () => {
      render(<Checkbox label="Click me" defaultChecked={false} />);

      const label = screen.getByText('Click me');
      fireEvent.click(label);

      expect(screen.getByRole('checkbox')).toBeChecked();
    });
  });

  describe('Custom className', () => {
    it('applies custom className to container', () => {
      const { container } = render(<Checkbox className="custom-class" />);

      const label = container.querySelector('label');
      expect(label?.className).toContain('custom-class');
    });
  });

  describe('Visual States', () => {
    it('shows checkmark icon when checked', () => {
      const { container } = render(
        <Checkbox checked={true} onChange={() => {}} />
      );

      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('does not show icon when unchecked', () => {
      const { container } = render(
        <Checkbox checked={false} onChange={() => {}} />
      );

      const svg = container.querySelector('svg');
      expect(svg).not.toBeInTheDocument();
    });
  });
});
