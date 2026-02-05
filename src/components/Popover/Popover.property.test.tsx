import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import fc from 'fast-check';
import { Popover } from './Popover';
import { Button } from '../Button';

describe('Popover - Property Tests', () => {
  it('positioning stays within viewport bounds', async () => {
    fc.assert(
      fc.property(
        fc.constantFrom('top', 'bottom', 'left', 'right'),
        (position) => {
          const { unmount } = render(
            <Popover content="Content" trigger="click" position={position as any}>
              <button>Trigger</button>
            </Popover>
          );

          fireEvent.click(screen.getByRole('button', { name: /Trigger/i }));

          // Check that popover is rendered in viewport
          const popover = document.querySelector('[role="dialog"]');
          if (popover) {
            const rect = popover.getBoundingClientRect();
            expect(rect.left).toBeGreaterThanOrEqual(0);
            expect(rect.top).toBeGreaterThanOrEqual(0);
            expect(rect.right).toBeLessThanOrEqual(window.innerWidth);
            expect(rect.bottom).toBeLessThanOrEqual(window.innerHeight);
          }

          unmount();
        }
      ),
      { numRuns: 50 }
    );
  });

  it('open state toggles correctly on click', async () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 5 }), async (clicks) => {
        const { unmount } = render(
          <Popover content="Content" trigger="click">
            <button>Trigger</button>
          </Popover>
        );

        for (let i = 0; i < clicks; i++) {
          const triggerButton = screen.getByRole('button', { name: /Trigger/i });
          fireEvent.click(triggerButton);
          await waitFor(() => {
            const isOpen = screen.queryByText('Content') !== null;
            expect(isOpen).toBe(i % 2 === 0);
          });
        }

        unmount();
      }),
      { numRuns: 20 }
    );
  });

  it('onOpenChange callback fires for state changes', async () => {
    fc.assert(
      fc.property(fc.boolean(), async (initialOpen) => {
        const onOpenChange = vi.fn();
        const { rerender, unmount } = render(
          <Popover
            content="Content"
            trigger="manual"
            open={initialOpen}
            onOpenChange={onOpenChange}
          >
            <Button>Trigger</Button>
          </Popover>
        );

        rerender(
          <Popover
            content="Content"
            trigger="manual"
            open={!initialOpen}
            onOpenChange={onOpenChange}
          >
            <Button>Trigger</Button>
          </Popover>
        );

        await waitFor(() => {
          expect(onOpenChange).toHaveBeenCalled();
        });

        unmount();
      }),
      { numRuns: 20 }
    );
  });

  it('arrow rendering is consistent with arrow prop', async () => {
    fc.assert(
      fc.property(fc.boolean(), async (showArrow) => {
        const { unmount } = render(
          <Popover content="Content" trigger="click" arrow={showArrow}>
            <button>Trigger</button>
          </Popover>
        );

        fireEvent.click(screen.getByRole('button', { name: /Trigger/i }));

        await waitFor(() => {
          const arrow = document.querySelector('[class*="arrow"]');
          if (showArrow) {
            expect(arrow).toBeInTheDocument();
          } else {
            expect(arrow).not.toBeInTheDocument();
          }
        });

        unmount();
      }),
      { numRuns: 20 }
    );
  });
});
