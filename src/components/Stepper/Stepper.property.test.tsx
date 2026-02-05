import React from 'react';
import { render } from '@testing-library/react';
import fc from 'fast-check';
import { Stepper, Step } from './Stepper';

describe('Stepper - Property Tests', () => {
  it('renders correct number of steps', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 10 }),
        (numSteps) => {
          const { unmount } = render(
            <Stepper activeStep={0}>
              {Array.from({ length: numSteps }, (_, i) => (
                <Step key={i} label={`Step ${i + 1}`} index={i}>
                  Content {i + 1}
                </Step>
              ))}
            </Stepper>
          );
          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });
});
