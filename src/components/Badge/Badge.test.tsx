import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Badge } from './Badge';

describe('Badge', () => {
  describe('Rendering', () => {
    it('renders children', () => {
      render(<Badge>New</Badge>);
      expect(screen.getByText('New')).toBeInTheDocument();
    });

    it('renders numeric children', () => {
      render(<Badge>{42}</Badge>);
      expect(screen.getByText('42')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it.each(['solid', 'outline', 'soft'] as const)('applies %s variant', (variant) => {
      render(<Badge variant={variant}>Test</Badge>);
      expect(screen.getByText('Test').className).toContain(variant);
    });

    it('defaults to solid variant', () => {
      render(<Badge>Test</Badge>);
      expect(screen.getByText('Test').className).toContain('solid');
    });
  });

  describe('Colors', () => {
    it.each(['primary', 'secondary', 'success', 'warning', 'error', 'info', 'neutral'] as const)(
      'applies %s color',
      (color) => {
        render(<Badge color={color}>Test</Badge>);
        expect(screen.getByText('Test').className).toContain(color);
      }
    );

    it('defaults to primary color', () => {
      render(<Badge>Test</Badge>);
      expect(screen.getByText('Test').className).toContain('primary');
    });
  });

  describe('Sizes', () => {
    it.each(['sm', 'md', 'lg'] as const)('applies %s size', (size) => {
      render(<Badge size={size}>Test</Badge>);
      expect(screen.getByText('Test').className).toContain(size);
    });

    it('defaults to md size', () => {
      render(<Badge>Test</Badge>);
      expect(screen.getByText('Test').className).toContain('md');
    });
  });

  describe('Dot Badge', () => {
    it('renders as dot when dot prop is true', () => {
      const { container } = render(<Badge dot />);
      expect((container.firstChild as HTMLElement).className).toContain('dot');
    });

    it('does not render children when dot is true', () => {
      render(<Badge dot>Should not show</Badge>);
      expect(screen.queryByText('Should not show')).not.toBeInTheDocument();
    });

    it('applies color to dot', () => {
      const { container } = render(<Badge dot color="success" />);
      expect((container.firstChild as HTMLElement).className).toContain('success');
    });
  });

  describe('Max Count', () => {
    it('displays count when below max', () => {
      render(<Badge max={99}>{50}</Badge>);
      expect(screen.getByText('50')).toBeInTheDocument();
    });

    it('displays max+ when count exceeds max', () => {
      render(<Badge max={99}>{150}</Badge>);
      expect(screen.getByText('99+')).toBeInTheDocument();
    });

    it('displays count when equal to max', () => {
      render(<Badge max={99}>{99}</Badge>);
      expect(screen.getByText('99')).toBeInTheDocument();
    });
  });

  describe('Show Zero', () => {
    it('does not render when count is 0 and showZero is false', () => {
      const { container } = render(<Badge>{0}</Badge>);
      expect(container.firstChild).toBeNull();
    });

    it('renders 0 when showZero is true', () => {
      render(<Badge showZero>{0}</Badge>);
      expect(screen.getByText('0')).toBeInTheDocument();
    });
  });

  describe('Removable', () => {
    it('renders remove button when removable is true', () => {
      render(<Badge removable>Tag</Badge>);
      expect(screen.getByLabelText('Remover')).toBeInTheDocument();
    });

    it('does not render remove button by default', () => {
      render(<Badge>Tag</Badge>);
      expect(screen.queryByLabelText('Remover')).not.toBeInTheDocument();
    });

    it('calls onRemove when remove button is clicked', () => {
      const onRemove = vi.fn();
      render(
        <Badge removable onRemove={onRemove}>
          Tag
        </Badge>
      );

      fireEvent.click(screen.getByLabelText('Remover'));
      expect(onRemove).toHaveBeenCalledTimes(1);
    });
  });

  describe('Custom className', () => {
    it('applies custom className', () => {
      render(<Badge className="custom-class">Test</Badge>);
      expect(screen.getByText('Test').className).toContain('custom-class');
    });
  });
});
