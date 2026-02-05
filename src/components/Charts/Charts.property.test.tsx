import React from 'react';
import { render } from '@testing-library/react';
import fc from 'fast-check';
import { LineChart, BarChart } from './Charts';

describe('Charts - Property Tests', () => {
  it('renders with any data array', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            name: fc.string({ maxLength: 10 }),
            value: fc.integer({ min: 0, max: 1000 }),
          }),
          { minLength: 1, maxLength: 20 }
        ),
        (data) => {
          const { unmount } = render(
            <LineChart data={data} xKey="name" yKey="value" />
          );
          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });
});
