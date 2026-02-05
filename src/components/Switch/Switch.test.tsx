import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Switch } from './Switch';

describe('Switch', () => {
  describe('Rendering', () => {
    it('renders a switch', () => {
      render(<Switch />);
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Switch label="Enable notifications" />);
      expect(screen.getByText('Enable notifications')).toBeInTheDocument();
    });
  });

  describe('Controlled Mode', () => {
    it('reflects controlled checked state', () => {
      const { rerender } = render(
        <Switch checked={false} onChange={() => {}} />
      );

      expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');

      rerender(<Switch checked={true} onChange={() => {}} />);
      expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
    });

    it('calls onChange with new value on click', () => {
      const onChange = vi.fn();
      render(<Switch checked={false} onChange={onChange} />);

      fireEvent.click(screen.getByRole('switch'));
      expect(onChange).toHaveBeenCalledWith(true);
    });

    it('calls onChange with false when turning off', () => {
      const onChange = vi.fn();
      render(<Switch checked={true} onChange={onChange} />);

      fireEvent.click(screen.getByRole('switch'));
      expect(onChange).toHaveBeenCalledWith(false);
    });
  });

  describe('Uncontrolled Mode', () => {
    it('uses defaultChecked for initial state', () => {
      render(<Switch defaultChecked={true} />);
      expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
    });

    it('toggles state on click', () => {
      render(<Switch defaultChecked={false} />);

      const switchEl = screen.getByRole('switch');
      expect(switchEl).toHaveAttribute('aria-checked', 'false');

      fireEvent.click(switchEl);
      expect(switchEl).toHaveAttribute('aria-checked', 'true');

      fireEvent.click(switchEl);
      expect(switchEl).toHaveAttribute('aria-checked', 'false');
    });

    it('calls onChange when provided', () => {
      const onChange = vi.fn();
      render(<Switch defaultChecked={false} onChange={onChange} />);

      fireEvent.click(screen.getByRole('switch'));
      expect(onChange).toHaveBeenCalledWith(true);
    });
  });

  describe('Disabled State', () => {
    it('is disabled when disabled prop is true', () => {
      render(<Switch disabled />);
      expect(screen.getByRole('switch')).toBeDisabled();
    });

    it('does not call onChange when disabled', () => {
      const onChange = vi.fn();
      render(<Switch disabled onChange={onChange} />);

      fireEvent.click(screen.getByRole('switch'));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('applies disabled styling', () => {
      const { container } = render(<Switch disabled label="Test" />);

      const wrapper = container.firstChild;
      expect((wrapper as HTMLElement).className).toContain('disabled');
    });
  });

  describe('Sizes', () => {
    it.each(['sm', 'md', 'lg'] as const)('applies %s size class', (size) => {
      render(<Switch size={size} />);

      expect(screen.getByRole('switch').className).toContain(size);
    });

    it('defaults to md size', () => {
      render(<Switch />);

      expect(screen.getByRole('switch').className).toContain('md');
    });
  });

  describe('ARIA Attributes', () => {
    it('has role="switch"', () => {
      render(<Switch />);
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('has aria-checked="true" when checked', () => {
      render(<Switch checked={true} onChange={() => {}} />);
      expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
    });

    it('has aria-checked="false" when unchecked', () => {
      render(<Switch checked={false} onChange={() => {}} />);
      expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
    });

    it('has aria-label when no visible label', () => {
      render(<Switch />);
      expect(screen.getByRole('switch')).toHaveAttribute('aria-label', 'Toggle');
    });

    it('uses label as aria-label when provided', () => {
      render(<Switch label="Dark mode" />);
      expect(screen.getByRole('switch')).toHaveAttribute('aria-label', 'Dark mode');
    });
  });

  describe('Keyboard Interaction', () => {
    it('toggles on Enter key', () => {
      const onChange = vi.fn();
      render(<Switch checked={false} onChange={onChange} />);

      fireEvent.keyDown(screen.getByRole('switch'), { key: 'Enter' });
      expect(onChange).toHaveBeenCalledWith(true);
    });

    it('toggles on Space key', () => {
      const onChange = vi.fn();
      render(<Switch checked={false} onChange={onChange} />);

      fireEvent.keyDown(screen.getByRole('switch'), { key: ' ' });
      expect(onChange).toHaveBeenCalledWith(true);
    });

    it('does not toggle on other keys', () => {
      const onChange = vi.fn();
      render(<Switch checked={false} onChange={onChange} />);

      fireEvent.keyDown(screen.getByRole('switch'), { key: 'a' });
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('Label Association', () => {
    it('associates label with switch via htmlFor', () => {
      render(<Switch label="My Label" />);

      const switchEl = screen.getByRole('switch');
      const label = screen.getByText('My Label');

      expect(label.getAttribute('for')).toBe(switchEl.id);
    });

    it('clicking label toggles switch', () => {
      const onChange = vi.fn();
      render(<Switch label="Click me" checked={false} onChange={onChange} />);

      fireEvent.click(screen.getByText('Click me'));
      expect(onChange).toHaveBeenCalledWith(true);
    });
  });

  describe('Custom className', () => {
    it('applies custom className to container', () => {
      const { container } = render(<Switch className="custom-class" />);

      expect(container.firstChild).toHaveClass('custom-class');
    });
  });
});
