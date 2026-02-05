import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ToastProvider, useToast } from './Toast';

// Test component that uses the toast hook
function TestComponent() {
  const { toast, dismissAll } = useToast();

  return (
    <div>
      <button onClick={() => toast({ title: 'Success', type: 'success' })}>
        Show Success
      </button>
      <button onClick={() => toast({ title: 'Error', type: 'error', duration: 0 })}>
        Show Error
      </button>
      <button onClick={() => dismissAll()}>Dismiss All</button>
    </div>
  );
}

describe('Toast', () => {
  describe('ToastProvider', () => {
    it('renders children', () => {
      render(
        <ToastProvider>
          <div>Content</div>
        </ToastProvider>
      );

      expect(screen.getByText('Content')).toBeInTheDocument();
    });
  });

  describe('useToast', () => {
    it('throws error when used outside provider', () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => {
        render(
          <div>
            <TestComponent />
          </div>
        );
      }).toThrow();

      consoleError.mockRestore();
    });

    it('shows toast when toast() is called', async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show Success'));

      await waitFor(() => {
        expect(screen.getByText('Success')).toBeInTheDocument();
      });
    });

    it('auto-dismisses toast after duration', async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show Success'));

      await waitFor(() => {
        expect(screen.getByText('Success')).toBeInTheDocument();
      });

      // Wait for auto-dismiss (default 5000ms)
      await waitFor(
        () => {
          expect(screen.queryByText('Success')).not.toBeInTheDocument();
        },
        { timeout: 6000 }
      );
    }, 10000);

    it('does not auto-dismiss when duration is 0', async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show Error'));

      await waitFor(() => {
        expect(screen.getByText('Error')).toBeInTheDocument();
      });

      // Wait a bit and verify it's still there
      await new Promise((resolve) => setTimeout(resolve, 1000));
      expect(screen.getByText('Error')).toBeInTheDocument();
    });

    it('dismisses all toasts', async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show Success'));
      fireEvent.click(screen.getByText('Show Error'));

      await waitFor(() => {
        expect(screen.getByText('Success')).toBeInTheDocument();
        expect(screen.getByText('Error')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Dismiss All'));

      await waitFor(() => {
        expect(screen.queryByText('Success')).not.toBeInTheDocument();
        expect(screen.queryByText('Error')).not.toBeInTheDocument();
      });
    });
  });

  describe('Toast position', () => {
    it('renders in correct position', async () => {
      render(
        <ToastProvider position="bottom-right">
          <TestComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show Success'));

      await waitFor(() => {
        const toastContainer = document.body.querySelector('[class*="bottom-right"]');
        expect(toastContainer).toBeInTheDocument();
      });
    });
  });

  describe('Toast maxToasts', () => {
    it('limits number of visible toasts', async () => {
      render(
        <ToastProvider maxToasts={2}>
          <TestComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show Success'));
      fireEvent.click(screen.getByText('Show Error'));
      fireEvent.click(screen.getByText('Show Success'));

      await waitFor(() => {
        const toasts = screen.getAllByRole('status');
        expect(toasts.length).toBeLessThanOrEqual(2);
      });
    });
  });
});
