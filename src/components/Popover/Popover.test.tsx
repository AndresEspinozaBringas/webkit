import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Popover } from './Popover';
import { Button } from '../Button';

describe('Popover', () => {
  it('renders trigger element', () => {
    render(
      <Popover content="Popover content">
        <Button>Trigger</Button>
      </Popover>
    );
    expect(screen.getByText('Trigger')).toBeInTheDocument();
  });

  it('shows content on click trigger', async () => {
    render(
      <Popover content="Popover content" trigger="click">
        <Button>Trigger</Button>
      </Popover>
    );
    fireEvent.click(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(screen.getByText('Popover content')).toBeInTheDocument();
    });
  });

  it('hides content on click outside', async () => {
    render(
      <div>
        <Popover content="Popover content" trigger="click">
          <Button>Trigger</Button>
        </Popover>
        <div data-testid="outside">Outside</div>
      </div>
    );
    fireEvent.click(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(screen.getByText('Popover content')).toBeInTheDocument();
    });
    fireEvent.mouseDown(screen.getByTestId('outside'));
    await waitFor(() => {
      expect(screen.queryByText('Popover content')).not.toBeInTheDocument();
    });
  });

  it('closes on Escape key', async () => {
    render(
      <Popover content="Popover content" trigger="click">
        <Button>Trigger</Button>
      </Popover>
    );
    fireEvent.click(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(screen.getByText('Popover content')).toBeInTheDocument();
    });
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByText('Popover content')).not.toBeInTheDocument();
    });
  });

  it('shows content on hover trigger', async () => {
    render(
      <Popover content="Popover content" trigger="hover">
        <Button>Trigger</Button>
      </Popover>
    );
    fireEvent.mouseEnter(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(screen.getByText('Popover content')).toBeInTheDocument();
    });
  });

  it('hides content on mouse leave', async () => {
    render(
      <Popover content="Popover content" trigger="hover">
        <Button>Trigger</Button>
      </Popover>
    );
    fireEvent.mouseEnter(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(screen.getByText('Popover content')).toBeInTheDocument();
    });
    fireEvent.mouseLeave(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(screen.queryByText('Popover content')).not.toBeInTheDocument();
    });
  });

  it('supports controlled open state', async () => {
    const { rerender } = render(
      <Popover content="Popover content" open={false}>
        <Button>Trigger</Button>
      </Popover>
    );
    expect(screen.queryByText('Popover content')).not.toBeInTheDocument();

    rerender(
      <Popover content="Popover content" open={true}>
        <Button>Trigger</Button>
      </Popover>
    );
    await waitFor(() => {
      expect(screen.getByText('Popover content')).toBeInTheDocument();
    });
  });

  it('calls onOpenChange callback', async () => {
    const onOpenChange = vi.fn();
    render(
      <Popover content="Popover content" trigger="click" onOpenChange={onOpenChange}>
        <Button>Trigger</Button>
      </Popover>
    );
    fireEvent.click(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(true);
    });
  });

  it('renders arrow when arrow prop is true', async () => {
    render(
      <Popover content="Popover content" trigger="click" arrow>
        <Button>Trigger</Button>
      </Popover>
    );
    fireEvent.click(screen.getByText('Trigger'));
    await waitFor(() => {
      const arrow = document.querySelector('[class*="arrow"]');
      expect(arrow).toBeInTheDocument();
    });
  });

  it('renders rich content', async () => {
    render(
      <Popover
        content={
          <div>
            <h3>Title</h3>
            <p>Description</p>
          </div>
        }
        trigger="click"
      >
        <Button>Trigger</Button>
      </Popover>
    );
    fireEvent.click(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
    });
  });

  it('has accessible dialog role', async () => {
    render(
      <Popover content="Popover content" trigger="click">
        <Button>Trigger</Button>
      </Popover>
    );
    fireEvent.click(screen.getByText('Trigger'));
    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });
});
