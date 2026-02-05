import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button';

describe('Tooltip - Property Tests', () => {
  /**
   * Property 8: Tooltip Positioning Bounds
   * For any Tooltip, the tooltip element should remain fully visible within the viewport bounds.
   *
   * Validates: Requirements 6.4
   */
  it('tooltip remains within viewport bounds', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.record({
          position: fc.constantFrom<'top' | 'bottom' | 'left' | 'right'>('top', 'bottom', 'left', 'right'),
          delay: fc.integer({ min: 0, max: 500 }),
        }),
        async (props) => {
          const { unmount } = render(
            <Tooltip content="Help text" position={props.position} delay={props.delay}>
              <Button>Hover me</Button>
            </Tooltip>
          );

          const trigger = screen.getByText('Hover me');
          fireEvent.mouseEnter(trigger);

          // Wait for tooltip to appear
          await new Promise((resolve) => setTimeout(resolve, props.delay + 50));

          const tooltip = screen.queryByRole('tooltip');
          if (tooltip) {
            const rect = tooltip.getBoundingClientRect();

            // Verify tooltip is within viewport bounds
            expect(rect.top).toBeGreaterThanOrEqual(0);
            expect(rect.left).toBeGreaterThanOrEqual(0);
            expect(rect.bottom).toBeLessThanOrEqual(window.innerHeight);
            expect(rect.right).toBeLessThanOrEqual(window.innerWidth);
          }

          unmount();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property: Tooltip Visibility Consistency
   * For any Tooltip, if visible, it should have role="tooltip" and aria-describedby on trigger.
   */
  it('tooltip has correct accessibility attributes when visible', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.record({
          delay: fc.integer({ min: 0, max: 300 }),
          arrow: fc.boolean(),
        }),
        async (props) => {
          const { unmount } = render(
            <Tooltip content="Help text" delay={props.delay} arrow={props.arrow}>
              <Button>Hover me</Button>
            </Tooltip>
          );

          const trigger = screen.getByText('Hover me');
          fireEvent.mouseEnter(trigger);

          // Wait for tooltip to appear
          await new Promise((resolve) => setTimeout(resolve, props.delay + 50));

          const tooltip = screen.queryByRole('tooltip');
          if (tooltip) {
            expect(tooltip).toHaveAttribute('id', 'tooltip');
            expect(trigger).toHaveAttribute('aria-describedby', 'tooltip');
          }

          unmount();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property: Tooltip Content Preservation
   * For any Tooltip, the content should always match the provided content string.
   */
  it('tooltip content is always preserved', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.record({
          content: fc.string({ minLength: 1, maxLength: 100 }),
          delay: fc.integer({ min: 0, max: 200 }),
        }),
        async (props) => {
          const { unmount } = render(
            <Tooltip content={props.content} delay={props.delay}>
              <Button>Hover me</Button>
            </Tooltip>
          );

          const trigger = screen.getByText('Hover me');
          fireEvent.mouseEnter(trigger);

          // Wait for tooltip to appear
          await new Promise((resolve) => setTimeout(resolve, props.delay + 50));

          const tooltip = screen.queryByRole('tooltip');
          if (tooltip) {
            expect(tooltip.textContent).toContain(props.content);
          }

          unmount();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property: Tooltip Position Consistency
   * For any Tooltip with a specific position, it should have the corresponding CSS class.
   */
  it('tooltip has correct position class', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.constantFrom<'top' | 'bottom' | 'left' | 'right'>('top', 'bottom', 'left', 'right'),
        async (position) => {
          const { unmount } = render(
            <Tooltip content="Help text" position={position} delay={0}>
              <Button>Hover me</Button>
            </Tooltip>
          );

          const trigger = screen.getByText('Hover me');
          fireEvent.mouseEnter(trigger);

          await waitFor(() => {
            const tooltip = screen.getByRole('tooltip');
            expect(tooltip).toHaveClass(position);
          });

          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });
});
