import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Alert, AlertTitle, AlertDescription } from './Alert';

describe('Alert', () => {
  describe('Rendering', () => {
    it('renders children', () => {
      render(<Alert>Alert message</Alert>);
      expect(screen.getByText('Alert message')).toBeInTheDocument();
    });

    it('renders with role="alert" for error type', () => {
      render(<Alert type="error">Error</Alert>);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('renders with role="status" for non-error types', () => {
      render(<Alert type="success">Success</Alert>);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });
  });

  describe('Types', () => {
    it.each(['success', 'warning', 'error', 'info'] as const)('renders %s type', (type) => {
      render(<Alert type={type}>Message</Alert>);
      expect(screen.getByText('Message').parentElement?.className).toContain(type);
    });

    it('defaults to info type', () => {
      render(<Alert>Message</Alert>);
      expect(screen.getByText('Message').parentElement?.className).toContain('info');
    });
  });

  describe('Variants', () => {
    it.each(['filled', 'outlined', 'soft'] as const)('applies %s variant', (variant) => {
      render(<Alert variant={variant}>Message</Alert>);
      expect(screen.getByText('Message').parentElement?.className).toContain(variant);
    });

    it('defaults to soft variant', () => {
      render(<Alert>Message</Alert>);
      expect(screen.getByText('Message').parentElement?.className).toContain('soft');
    });
  });

  describe('Icons', () => {
    it('renders auto icon by default', () => {
      const { container } = render(<Alert>Message</Alert>);
      const icon = container.querySelector('[aria-hidden="true"]');
      expect(icon).toBeInTheDocument();
    });

    it('does not render icon when icon=false', () => {
      const { container } = render(<Alert icon={false}>Message</Alert>);
      const icon = container.querySelector('[aria-hidden="true"]');
      expect(icon).toBeNull();
    });

    it('renders custom icon', () => {
      render(
        <Alert icon={<span data-testid="custom-icon">🎉</span>}>
          Message
        </Alert>
      );
      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    });
  });

  describe('Closable', () => {
    it('renders close button when closable is true', () => {
      render(<Alert closable>Message</Alert>);
      expect(screen.getByLabelText('Cerrar')).toBeInTheDocument();
    });

    it('does not render close button by default', () => {
      render(<Alert>Message</Alert>);
      expect(screen.queryByLabelText('Cerrar')).not.toBeInTheDocument();
    });

    it('calls onClose when close button is clicked', () => {
      const onClose = vi.fn();
      render(
        <Alert closable onClose={onClose}>
          Message
        </Alert>
      );

      fireEvent.click(screen.getByLabelText('Cerrar'));
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Compound Components', () => {
    it('renders AlertTitle and AlertDescription', () => {
      render(
        <Alert>
          <AlertTitle>Title</AlertTitle>
          <AlertDescription>Description</AlertDescription>
        </Alert>
      );

      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
    });
  });

  describe('Custom className', () => {
    it('applies custom className', () => {
      render(<Alert className="custom-class">Message</Alert>);
      expect(screen.getByText('Message').parentElement?.className).toContain('custom-class');
    });
  });
});
