import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { LineChart, BarChart, PieChart, AreaChart } from './Charts';

const mockData = [
  { name: 'Jan', value: 100 },
  { name: 'Feb', value: 200 },
  { name: 'Mar', value: 150 },
];

describe('Charts', () => {
  it('renders LineChart with data', () => {
    const { container } = render(
      <LineChart data={mockData} xKey="name" yKey="value" />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
    expect(chartContainer).toHaveStyle({ height: '300px' });
  });

  it('renders LineChart with custom height', () => {
    const { container } = render(
      <LineChart data={mockData} xKey="name" yKey="value" height={400} />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toHaveStyle({ height: '400px' });
  });

  it('renders BarChart with data', () => {
    const { container } = render(
      <BarChart data={mockData} xKey="name" yKey="value" />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
    expect(chartContainer).toHaveStyle({ height: '300px' });
  });

  it('renders BarChart with multiple yKeys', () => {
    const multiData = [
      { name: 'Jan', value1: 100, value2: 80 },
      { name: 'Feb', value1: 200, value2: 150 },
      { name: 'Mar', value1: 150, value2: 120 },
    ];
    const { container } = render(
      <BarChart data={multiData} xKey="name" yKey={['value1', 'value2']} />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
  });

  it('renders PieChart with data', () => {
    const { container } = render(
      <PieChart data={mockData} dataKey="value" nameKey="name" />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
    expect(chartContainer).toHaveStyle({ height: '300px' });
  });

  it('renders AreaChart with data', () => {
    const { container } = render(
      <AreaChart data={mockData} xKey="name" yKey="value" />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
    expect(chartContainer).toHaveStyle({ height: '300px' });
  });

  it('renders AreaChart with multiple yKeys', () => {
    const multiData = [
      { name: 'Jan', value1: 100, value2: 80 },
      { name: 'Feb', value1: 200, value2: 150 },
      { name: 'Mar', value1: 150, value2: 120 },
    ];
    const { container } = render(
      <AreaChart data={multiData} xKey="name" yKey={['value1', 'value2']} />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
  });

  it('shows "No data available" message when data is empty', () => {
    render(<LineChart data={[]} xKey="name" yKey="value" />);
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('shows "No data available" message for BarChart when data is empty', () => {
    render(<BarChart data={[]} xKey="name" yKey="value" />);
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('shows "No data available" message for PieChart when data is empty', () => {
    render(<PieChart data={[]} dataKey="value" nameKey="name" />);
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('shows "No data available" message for AreaChart when data is empty', () => {
    render(<AreaChart data={[]} xKey="name" yKey="value" />);
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('renders LineChart with custom colors', () => {
    const customColors = ['#ff0000', '#00ff00', '#0000ff'];
    const { container } = render(
      <LineChart data={mockData} xKey="name" yKey="value" colors={customColors} />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
  });

  it('renders LineChart with showGrid=false', () => {
    const { container } = render(
      <LineChart data={mockData} xKey="name" yKey="value" showGrid={false} />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
  });

  it('renders LineChart with showLegend=false', () => {
    const { container } = render(
      <LineChart data={mockData} xKey="name" yKey="value" showLegend={false} />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
  });

  it('renders LineChart with showTooltip=false', () => {
    const { container } = render(
      <LineChart data={mockData} xKey="name" yKey="value" showTooltip={false} />
    );
    const chartContainer = container.querySelector('[class*="container"]');
    expect(chartContainer).toBeInTheDocument();
  });

  it('applies custom className to LineChart', () => {
    const { container } = render(
      <LineChart data={mockData} xKey="name" yKey="value" className="custom-chart" />
    );
    const chartContainer = container.querySelector('.custom-chart');
    expect(chartContainer).toBeInTheDocument();
  });

  it('applies custom className to BarChart', () => {
    const { container } = render(
      <BarChart data={mockData} xKey="name" yKey="value" className="custom-bar" />
    );
    const chartContainer = container.querySelector('.custom-bar');
    expect(chartContainer).toBeInTheDocument();
  });

  it('applies custom className to PieChart', () => {
    const { container } = render(
      <PieChart data={mockData} dataKey="value" nameKey="name" className="custom-pie" />
    );
    const chartContainer = container.querySelector('.custom-pie');
    expect(chartContainer).toBeInTheDocument();
  });

  it('applies custom className to AreaChart', () => {
    const { container } = render(
      <AreaChart data={mockData} xKey="name" yKey="value" className="custom-area" />
    );
    const chartContainer = container.querySelector('.custom-area');
    expect(chartContainer).toBeInTheDocument();
  });
});
