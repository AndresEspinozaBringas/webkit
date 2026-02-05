import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RadioGroup } from './Radio';

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

describe('RadioGroup', () => {
  describe('Rendering', () => {
    it('renders all options', () => {
      render(<RadioGroup name="test" options={defaultOptions} />);

      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
      expect(screen.getByText('Option 3')).toBeInTheDocument();
    });

    it('renders radio inputs for each option', () => {
      render(<RadioGroup name="test" options={defaultOptions} />);

      const radios = screen.getAllByRole('radio');
      expect(radios).toHaveLength(3);
    });

    it('applies name attribute to all radios', () => {
      render(<RadioGroup name="my-group" options={defaultOptions} />);

      const radios = screen.getAllByRole('radio');
      radios.forEach((radio) => {
        expect(radio).toHaveAttribute('name', 'my-group');
      });
    });
  });

  describe('Controlled Mode', () => {
    it('reflects controlled value', () => {
      const { rerender } = render(
        <RadioGroup name="test" options={defaultOptions} value="option1" onChange={() => {}} />
      );

      expect(screen.getByLabelText('Option 1')).toBeChecked();
      expect(screen.getByLabelText('Option 2')).not.toBeChecked();

      rerender(
        <RadioGroup name="test" options={defaultOptions} value="option2" onChange={() => {}} />
      );

      expect(screen.getByLabelText('Option 1')).not.toBeChecked();
      expect(screen.getByLabelText('Option 2')).toBeChecked();
    });

    it('calls onChange when option is clicked', () => {
      const onChange = vi.fn();
      render(
        <RadioGroup name="test" options={defaultOptions} value="option1" onChange={onChange} />
      );

      fireEvent.click(screen.getByLabelText('Option 2'));
      expect(onChange).toHaveBeenCalledWith('option2');
    });
  });

  describe('Uncontrolled Mode', () => {
    it('uses defaultValue for initial selection', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} defaultValue="option2" />
      );

      expect(screen.getByLabelText('Option 1')).not.toBeChecked();
      expect(screen.getByLabelText('Option 2')).toBeChecked();
    });

    it('updates selection on click', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} defaultValue="option1" />
      );

      expect(screen.getByLabelText('Option 1')).toBeChecked();

      fireEvent.click(screen.getByLabelText('Option 3'));

      expect(screen.getByLabelText('Option 1')).not.toBeChecked();
      expect(screen.getByLabelText('Option 3')).toBeChecked();
    });
  });

  describe('Disabled State', () => {
    it('disables all options when group is disabled', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} disabled />
      );

      const radios = screen.getAllByRole('radio');
      radios.forEach((radio) => {
        expect(radio).toBeDisabled();
      });
    });

    it('disables individual options', () => {
      const options = [
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B', disabled: true },
        { value: 'c', label: 'C' },
      ];

      render(<RadioGroup name="test" options={options} />);

      expect(screen.getByLabelText('A')).not.toBeDisabled();
      expect(screen.getByLabelText('B')).toBeDisabled();
      expect(screen.getByLabelText('C')).not.toBeDisabled();
    });

    it('does not call onChange for disabled options', () => {
      const onChange = vi.fn();
      const options = [
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B', disabled: true },
      ];

      render(<RadioGroup name="test" options={options} onChange={onChange} />);

      fireEvent.click(screen.getByLabelText('B'));
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('Orientation', () => {
    it('defaults to vertical orientation', () => {
      render(<RadioGroup name="test" options={defaultOptions} />);

      const group = screen.getByRole('radiogroup');
      expect(group.className).toContain('vertical');
    });

    it('applies horizontal orientation', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} orientation="horizontal" />
      );

      const group = screen.getByRole('radiogroup');
      expect(group.className).toContain('horizontal');
    });

    it('sets aria-orientation attribute', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} orientation="horizontal" />
      );

      expect(screen.getByRole('radiogroup')).toHaveAttribute(
        'aria-orientation',
        'horizontal'
      );
    });
  });

  describe('Keyboard Navigation', () => {
    it('navigates with ArrowDown in vertical mode', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} defaultValue="option1" />
      );

      const group = screen.getByRole('radiogroup');

      fireEvent.keyDown(group, { key: 'ArrowDown' });
      expect(screen.getByLabelText('Option 2')).toBeChecked();

      fireEvent.keyDown(group, { key: 'ArrowDown' });
      expect(screen.getByLabelText('Option 3')).toBeChecked();
    });

    it('navigates with ArrowUp in vertical mode', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} defaultValue="option3" />
      );

      const group = screen.getByRole('radiogroup');

      fireEvent.keyDown(group, { key: 'ArrowUp' });
      expect(screen.getByLabelText('Option 2')).toBeChecked();
    });

    it('wraps around at boundaries', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} defaultValue="option3" />
      );

      const group = screen.getByRole('radiogroup');

      fireEvent.keyDown(group, { key: 'ArrowDown' });
      expect(screen.getByLabelText('Option 1')).toBeChecked();
    });

    it('skips disabled options', () => {
      const options = [
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B', disabled: true },
        { value: 'c', label: 'C' },
      ];

      render(<RadioGroup name="test" options={options} defaultValue="a" />);

      const group = screen.getByRole('radiogroup');

      fireEvent.keyDown(group, { key: 'ArrowDown' });
      expect(screen.getByLabelText('C')).toBeChecked();
    });
  });

  describe('ARIA Attributes', () => {
    it('has role="radiogroup" on container', () => {
      render(<RadioGroup name="test" options={defaultOptions} />);
      expect(screen.getByRole('radiogroup')).toBeInTheDocument();
    });

    it('has role="radio" on each option', () => {
      render(<RadioGroup name="test" options={defaultOptions} />);

      const radios = screen.getAllByRole('radio');
      expect(radios).toHaveLength(3);
    });

    it('sets aria-checked correctly', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} defaultValue="option2" />
      );

      expect(screen.getByLabelText('Option 1')).toHaveAttribute('aria-checked', 'false');
      expect(screen.getByLabelText('Option 2')).toHaveAttribute('aria-checked', 'true');
      expect(screen.getByLabelText('Option 3')).toHaveAttribute('aria-checked', 'false');
    });
  });

  describe('Custom className', () => {
    it('applies custom className to group', () => {
      render(
        <RadioGroup name="test" options={defaultOptions} className="custom-class" />
      );

      expect(screen.getByRole('radiogroup').className).toContain('custom-class');
    });
  });
});
