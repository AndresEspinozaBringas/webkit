import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Stepper, Step } from './Stepper';

describe('Stepper', () => {
  it('renders steps', () => {
    render(
      <Stepper activeStep={0}>
        <Step label="Step 1" index={0}>Content 1</Step>
        <Step label="Step 2" index={1}>Content 2</Step>
      </Stepper>
    );
    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Step 2')).toBeInTheDocument();
  });

  it('shows active step content', () => {
    render(
      <Stepper activeStep={0}>
        <Step label="Step 1" index={0}>Content 1</Step>
        <Step label="Step 2" index={1}>Content 2</Step>
      </Stepper>
    );
    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
  });

  it('changes step on click', () => {
    const onStepChange = jest.fn();
    render(
      <Stepper activeStep={0} onStepChange={onStepChange}>
        <Step label="Step 1" index={0}>Content 1</Step>
        <Step label="Step 2" index={1}>Content 2</Step>
      </Stepper>
    );

    fireEvent.click(screen.getByText('Step 2'));
    expect(onStepChange).toHaveBeenCalledWith(1);
  });
});
