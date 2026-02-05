import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Stepper, Step } from './Stepper';
import { Button } from '../Button';

const meta = {
  title: 'Components/Stepper',
  component: Stepper,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => {
    const [activeStep, setActiveStep] = useState(0);

    return (
      <div style={{ width: '100%' }}>
        <Stepper activeStep={activeStep} onStepChange={setActiveStep}>
          <Step label="Personal Info" index={0}>
            <p>Enter your personal information</p>
          </Step>
          <Step label="Address" index={1}>
            <p>Enter your address</p>
          </Step>
          <Step label="Confirmation" index={2}>
            <p>Confirm your details</p>
          </Step>
        </Stepper>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <Button
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
            disabled={activeStep === 0}
          >
            Back
          </Button>
          <Button
            onClick={() => setActiveStep(Math.min(2, activeStep + 1))}
            disabled={activeStep === 2}
          >
            Next
          </Button>
        </div>
      </div>
    );
  },
};

export const Vertical: Story = {
  render: () => {
    const [activeStep, setActiveStep] = useState(0);

    return (
      <div style={{ width: '100%' }}>
        <Stepper activeStep={activeStep} onStepChange={setActiveStep} orientation="vertical">
          <Step label="Step 1" index={0}>
            <p>Content for step 1</p>
          </Step>
          <Step label="Step 2" index={1}>
            <p>Content for step 2</p>
          </Step>
          <Step label="Step 3" index={2}>
            <p>Content for step 3</p>
          </Step>
        </Stepper>
      </div>
    );
  },
};

export const Linear: Story = {
  render: () => {
    const [activeStep, setActiveStep] = useState(0);

    return (
      <div style={{ width: '100%' }}>
        <Stepper activeStep={activeStep} onStepChange={setActiveStep} linear>
          <Step label="Step 1" index={0}>
            <p>Complete this step to proceed</p>
          </Step>
          <Step label="Step 2" index={1}>
            <p>Complete this step to proceed</p>
          </Step>
          <Step label="Step 3" index={2}>
            <p>Final step</p>
          </Step>
        </Stepper>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <Button
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
            disabled={activeStep === 0}
          >
            Back
          </Button>
          <Button
            onClick={() => setActiveStep(Math.min(2, activeStep + 1))}
            disabled={activeStep === 2}
          >
            Next
          </Button>
        </div>
      </div>
    );
  },
};

export const Playground: Story = {
  render: () => {
    const [activeStep, setActiveStep] = useState(0);
    const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <label>
          <input
            type="checkbox"
            checked={orientation === 'vertical'}
            onChange={(e) => setOrientation(e.target.checked ? 'vertical' : 'horizontal')}
          />
          Vertical
        </label>
        <Stepper activeStep={activeStep} onStepChange={setActiveStep} orientation={orientation}>
          <Step label="Step 1" index={0}>
            <p>Content 1</p>
          </Step>
          <Step label="Step 2" index={1}>
            <p>Content 2</p>
          </Step>
          <Step label="Step 3" index={2}>
            <p>Content 3</p>
          </Step>
        </Stepper>
      </div>
    );
  },
};
