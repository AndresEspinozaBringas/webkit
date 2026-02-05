import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button';

describe('Tooltip', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it('renders trigger element', () => {
    render(
      <Tooltip content="Help text">
        <Button>Hover me</Button>
      </Tooltip>
    );
    expect(screen.getByText('Hover me')).toBeInTheDocument();
  });

  it('shows tooltip on hover after delay', async () => {
    render(
      <Tooltip content="Help text" delay={200}>
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.mouseEnter(trigger);

    // Tooltip should not be visible immediately
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Fast-forward time
    vi.advanceTimersByTime(200);

    // Tooltip should be visible after delay
    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
      expect(screen.getByText('Help text')).toBeInTheDocument();
    });
  });

  it('hides tooltip on mouse leave', async () => {
    render(
      <Tooltip content="Help text" delay={0}>
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.mouseEnter(trigger);
    vi.advanceTimersByTime(0);

    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });

    fireEvent.mouseLeave(trigger);

    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  it('shows tooltip on focus', async () => {
    render(
      <Tooltip content="Help text">
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.focus(trigger);

    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
  });

  it('hides tooltip on blur', async () => {
    render(
      <Tooltip content="Help text">
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.focus(trigger);

    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });

    fireEvent.blur(trigger);

    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  it('has correct aria attributes', async () => {
    render(
      <Tooltip content="Help text" delay={0}>
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.mouseEnter(trigger);
    vi.advanceTimersByTime(0);

    await waitFor(() => {
      const tooltip = screen.getByRole('tooltip');
      expect(tooltip).toHaveAttribute('id', 'tooltip');
      expect(trigger).toHaveAttribute('aria-describedby', 'tooltip');
    });
  });

  it('renders with arrow when arrow prop is true', async () => {
    render(
      <Tooltip content="Help text" arrow delay={0}>
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.mouseEnter(trigger);
    vi.advanceTimersByTime(0);

    await waitFor(() => {
      const tooltip = screen.getByRole('tooltip');
      expect(tooltip.querySelector('.arrow')).toBeInTheDocument();
    });
  });

  it('applies position class', async () => {
    render(
      <Tooltip content="Help text" position="bottom" delay={0}>
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.mouseEnter(trigger);
    vi.advanceTimersByTime(0);

    await waitFor(() => {
      const tooltip = screen.getByRole('tooltip');
      expect(tooltip).toHaveClass('bottom');
    });
  });

  it('applies custom className', async () => {
    render(
      <Tooltip content="Help text" className="custom-class" delay={0}>
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.mouseEnter(trigger);
    vi.advanceTimersByTime(0);

    await waitFor(() => {
      const tooltip = screen.getByRole('tooltip');
      expect(tooltip).toHaveClass('custom-class');
    });
  });

  it('respects custom delay', async () => {
    render(
      <Tooltip content="Help text" delay={500}>
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.mouseEnter(trigger);

    // Tooltip should not be visible at 200ms
    vi.advanceTimersByTime(200);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Tooltip should be visible at 500ms
    vi.advanceTimersByTime(300);
    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
  });

  it('clears timeout on unmount', () => {
    const { unmount } = render(
      <Tooltip content="Help text" delay={200}>
        <Button>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByText('Hover me');
    fireEvent.mouseEnter(trigger);

    unmount();

    // Should not throw error
    vi.advanceTimersByTime(200);
  });
});
