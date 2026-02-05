import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from './DatePicker';
import { addDays, subDays } from 'date-fns';

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    
    const handleDateChange = (newDate: any) => {
      console.log('onChange called with:', newDate, 'Type:', typeof newDate);
      if (newDate instanceof Date) {
        setDate(newDate);
      } else if (newDate === undefined) {
        setDate(undefined);
      }
    };

    return (
      <div style={{ width: '300px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>Single Date Selection</h3>
        <DatePicker 
          value={date} 
          onChange={handleDateChange}
          mode="single"
        />
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
          <strong>Selected Date:</strong>
          <p>{date ? date.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'No date selected'}</p>
          <p style={{ fontSize: '12px', color: '#666' }}>ISO: {date ? date.toISOString() : 'N/A'}</p>
          <p style={{ fontSize: '12px', color: '#666' }}>Type: {date ? typeof date : 'undefined'}</p>
        </div>
      </div>
    );
  },
};

export const RangeMode: Story = {
  render: () => {
    const [dates, setDates] = useState<[Date, Date] | undefined>();
    return (
      <div style={{ width: '300px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>Date Range Selection</h3>
        <DatePicker mode="range" value={dates} onChange={(newDates) => {
          console.log('Range changed to:', newDates);
          setDates(newDates as [Date, Date]);
        }} />
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
          <strong>Selected Range:</strong>
          {dates ? (
            <p>{dates[0].toLocaleDateString()} → {dates[1].toLocaleDateString()}</p>
          ) : (
            <p>No range selected</p>
          )}
        </div>
      </div>
    );
  },
};

export const MultipleMode: Story = {
  render: () => {
    const [dates, setDates] = useState<Date[]>([]);
    return (
      <div style={{ width: '300px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>Multiple Dates Selection</h3>
        <DatePicker mode="multiple" value={dates} onChange={(newDates) => {
          console.log('Multiple dates changed to:', newDates);
          setDates(newDates as Date[]);
        }} />
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
          <strong>Selected Dates ({dates.length}):</strong>
          {dates.length > 0 ? (
            <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
              {dates.map((d, i) => (
                <li key={i}>{d.toLocaleDateString()}</li>
              ))}
            </ul>
          ) : (
            <p>No dates selected</p>
          )}
        </div>
      </div>
    );
  },
};

export const WithConstraints: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    const minDate = subDays(new Date(), 7);
    const maxDate = addDays(new Date(), 7);

    return (
      <div style={{ width: '300px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>With Date Constraints</h3>
        <p style={{ fontSize: '12px', color: '#666' }}>
          Valid range: {minDate.toLocaleDateString()} to {maxDate.toLocaleDateString()}
        </p>
        <DatePicker
          value={date}
          onChange={(newDate) => {
            console.log('Constrained date changed to:', newDate);
            setDate(newDate as Date);
          }}
          minDate={minDate}
          maxDate={maxDate}
        />
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
          <strong>Selected Date:</strong>
          <p>{date ? date.toLocaleDateString() : 'No date selected'}</p>
        </div>
      </div>
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ width: '300px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Disabled State</h3>
      <DatePicker disabled placeholder="This is disabled" />
    </div>
  ),
};

export const MobileResponsive: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'iphone12',
    },
  },
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <div style={{ width: '100%', padding: '20px', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
        <h3>Mobile View (iPhone 12)</h3>
        <DatePicker value={date} onChange={(newDate) => {
          console.log('Mobile date changed to:', newDate);
          setDate(newDate as Date);
        }} />
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #ddd' }}>
          <strong>Selected Date:</strong>
          <p>{date ? date.toLocaleDateString() : 'No date selected'}</p>
        </div>
      </div>
    );
  },
};

export const TabletResponsive: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'ipad',
    },
  },
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <div style={{ width: '100%', padding: '20px', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
        <h3>Tablet View (iPad)</h3>
        <DatePicker value={date} onChange={(newDate) => {
          console.log('Tablet date changed to:', newDate);
          setDate(newDate as Date);
        }} />
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #ddd' }}>
          <strong>Selected Date:</strong>
          <p>{date ? date.toLocaleDateString() : 'No date selected'}</p>
        </div>
      </div>
    );
  },
};
