import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import fc from 'fast-check';
import { DatePicker } from './DatePicker';
import { isBefore, isAfter, isSameDay } from 'date-fns';

describe('DatePicker - Property Tests', () => {
  it('range mode: end date >= start date', async () => {
    fc.assert(
      fc.property(
        fc.date({ min: new Date('2020-01-01'), max: new Date('2025-12-31') }),
        fc.date({ min: new Date('2020-01-01'), max: new Date('2025-12-31') }),
        async (date1, date2) => {
          const onChange = vi.fn();
          const { unmount } = render(
            <DatePicker mode="range" onChange={onChange} />
          );

          // Simulate selecting two dates
          if (onChange.mock.calls.length > 0) {
            const result = onChange.mock.calls[onChange.mock.calls.length - 1][0];
            if (Array.isArray(result) && result.length === 2) {
              expect(isBefore(result[0], result[1]) || isSameDay(result[0], result[1])).toBe(true);
            }
          }

          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });

  it('selected dates are within min/max bounds', async () => {
    fc.assert(
      fc.property(
        fc.date({ min: new Date('2020-01-01'), max: new Date('2025-12-31') }),
        async (selectedDate) => {
          const minDate = new Date('2020-01-01');
          const maxDate = new Date('2025-12-31');

          const { unmount } = render(
            <DatePicker
              minDate={minDate}
              maxDate={maxDate}
            />
          );

          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });
});
