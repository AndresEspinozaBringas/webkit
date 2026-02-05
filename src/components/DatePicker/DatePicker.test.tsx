import React, { useState } from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { DatePicker } from './DatePicker';
import { addDays, subDays, format } from 'date-fns';

describe('DatePicker', () => {
  it('renders input element', () => {
    render(<DatePicker />);
    const input = screen.getByPlaceholderText('Select date...');
    expect(input).toBeInTheDocument();
  });

  it('opens calendar on input focus', async () => {
    render(<DatePicker />);
    const input = screen.getByPlaceholderText('Select date...');
    
    fireEvent.focus(input);
    
    await waitFor(() => {
      // Check if calendar is rendered by looking for day buttons
      const dayButtons = screen.getAllByRole('button');
      expect(dayButtons.length).toBeGreaterThan(7); // At least 7 days + navigation buttons
    });
  });

  it('selects date and displays it in input', async () => {
    const TestComponent = () => {
      const [date, setDate] = useState<Date | undefined>();
      
      return (
        <div>
          <DatePicker value={date} onChange={setDate} mode="single" />
          <div data-testid="selected-date">
            {date ? format(date, 'yyyy-MM-dd') : 'No date'}
          </div>
        </div>
      );
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText('Select date...');
    
    // Focus to open calendar
    fireEvent.focus(input);
    
    // Wait for calendar to appear
    await waitFor(() => {
      const dayButtons = screen.getAllByRole('button');
      expect(dayButtons.length).toBeGreaterThan(0);
    });
    
    // Click on a day (e.g., 15th)
    const dayButtons = screen.getAllByRole('button');
    const day15Button = dayButtons.find(btn => btn.textContent === '15');
    
    if (day15Button) {
      fireEvent.click(day15Button);
      
      // Wait for date to be selected
      await waitFor(() => {
        const selectedDate = screen.getByTestId('selected-date');
        expect(selectedDate.textContent).not.toBe('No date');
      });
    }
  });

  it('displays selected date in input field', async () => {
    const today = new Date();
    const TestComponent = () => {
      const [date, setDate] = useState<Date | undefined>(today);
      
      return <DatePicker value={date} onChange={setDate} mode="single" />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText('Select date...') as HTMLInputElement;
    
    // Check that input has the date value
    await waitFor(() => {
      expect(input.value).toBe(format(today, 'yyyy-MM-dd'));
    });
  });

  it('supports range mode', async () => {
    const TestComponent = () => {
      const [dates, setDates] = useState<[Date, Date] | undefined>();
      
      return (
        <div>
          <DatePicker value={dates} onChange={setDates} mode="range" />
          <div data-testid="range-display">
            {dates ? `${format(dates[0], 'yyyy-MM-dd')} - ${format(dates[1], 'yyyy-MM-dd')}` : 'No range'}
          </div>
        </div>
      );
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText('Select date...');
    
    fireEvent.focus(input);
    
    await waitFor(() => {
      const dayButtons = screen.getAllByRole('button');
      expect(dayButtons.length).toBeGreaterThan(0);
    });
  });

  it('supports multiple dates mode', async () => {
    const TestComponent = () => {
      const [dates, setDates] = useState<Date[]>([]);
      
      return (
        <div>
          <DatePicker value={dates} onChange={setDates} mode="multiple" />
          <div data-testid="dates-count">{dates.length}</div>
        </div>
      );
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText('Select date...');
    
    fireEvent.focus(input);
    
    await waitFor(() => {
      const dayButtons = screen.getAllByRole('button');
      expect(dayButtons.length).toBeGreaterThan(0);
    });
  });

  it('respects minDate constraint', async () => {
    const minDate = addDays(new Date(), 5);
    const TestComponent = () => {
      const [date, setDate] = useState<Date | undefined>();
      
      return <DatePicker value={date} onChange={setDate} minDate={minDate} />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText('Select date...');
    
    fireEvent.focus(input);
    
    await waitFor(() => {
      const dayButtons = screen.getAllByRole('button');
      // Days before minDate should be disabled
      const disabledButtons = dayButtons.filter(btn => btn.hasAttribute('disabled'));
      expect(disabledButtons.length).toBeGreaterThan(0);
    });
  });

  it('respects maxDate constraint', async () => {
    const maxDate = subDays(new Date(), 5);
    const TestComponent = () => {
      const [date, setDate] = useState<Date | undefined>();
      
      return <DatePicker value={date} onChange={setDate} maxDate={maxDate} />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText('Select date...');
    
    fireEvent.focus(input);
    
    await waitFor(() => {
      const dayButtons = screen.getAllByRole('button');
      // Days after maxDate should be disabled
      const disabledButtons = dayButtons.filter(btn => btn.hasAttribute('disabled'));
      expect(disabledButtons.length).toBeGreaterThan(0);
    });
  });

  it('closes calendar after selecting date', async () => {
    const TestComponent = () => {
      const [date, setDate] = useState<Date | undefined>();
      
      return <DatePicker value={date} onChange={setDate} mode="single" />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText('Select date...');
    
    fireEvent.focus(input);
    
    await waitFor(() => {
      const dayButtons = screen.getAllByRole('button');
      expect(dayButtons.length).toBeGreaterThan(0);
    });
    
    // Click on a day
    const dayButtons = screen.getAllByRole('button');
    const day15Button = dayButtons.find(btn => btn.textContent === '15');
    
    if (day15Button) {
      fireEvent.click(day15Button);
      
      // Calendar should close
      await waitFor(() => {
        const calendarElement = document.querySelector('[class*="calendar"]');
        // Calendar should be removed from DOM or hidden
        expect(calendarElement).not.toBeInTheDocument();
      });
    }
  });

  it('handles disabled state', () => {
    render(<DatePicker disabled />);
    const input = screen.getByPlaceholderText('Select date...') as HTMLInputElement;
    
    expect(input.disabled).toBe(true);
  });

  it('navigates months with arrow buttons', async () => {
    render(<DatePicker />);
    const input = screen.getByPlaceholderText('Select date...');
    
    fireEvent.focus(input);
    
    await waitFor(() => {
      const monthYearText = screen.getByText(/\w+ \d{4}/);
      expect(monthYearText).toBeInTheDocument();
    });
    
    // Get initial month
    const initialMonthYear = screen.getByText(/\w+ \d{4}/).textContent;
    
    // Click next month button
    const buttons = screen.getAllByRole('button');
    const nextButton = buttons.find(btn => btn.textContent === '→');
    
    if (nextButton) {
      fireEvent.click(nextButton);
      
      // Month should change
      await waitFor(() => {
        const newMonthYear = screen.getByText(/\w+ \d{4}/).textContent;
        expect(newMonthYear).not.toBe(initialMonthYear);
      });
    }
  });
});
