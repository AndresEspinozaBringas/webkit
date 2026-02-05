import React from 'react';
import { render } from '@testing-library/react';
import { vi } from 'vitest';
import fc from 'fast-check';
import { Drawer } from './Drawer';

describe('Drawer - Property Tests', () => {
  it('drawer renders when open is true', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('left', 'right', 'top', 'bottom'),
        (position) => {
          const { unmount } = render(
            <Drawer open position={position as any} onOpenChange={vi.fn()}>
              <div>Content</div>
            </Drawer>
          );
          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });
});
