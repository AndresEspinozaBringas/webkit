import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { LineChart, BarChart, PieChart, AreaChart } from './Charts';

const mockData = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Apr', sales: 2780, revenue: 3908 },
  { name: 'May', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
];

const pieData = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
  { name: 'Group D', value: 200 },
];

const meta = {
  title: 'Components/Charts',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;

export const LineChartStory: StoryObj = {
  render: () => (
    <div style={{ width: '100%', maxWidth: '800px', padding: '20px' }}>
      <h3>Line Chart - Sales vs Revenue</h3>
      <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
        <LineChart
          data={mockData}
          xKey="name"
          yKey={['sales', 'revenue']}
          height={300}
          showGrid={true}
          showLegend={true}
          showTooltip={true}
        />
      </div>
      <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        Data points: {mockData.length} | Series: 2 (sales, revenue)
      </p>
    </div>
  ),
};

export const BarChartStory: StoryObj = {
  render: () => (
    <div style={{ width: '100%', maxWidth: '800px', padding: '20px' }}>
      <h3>Bar Chart - Monthly Comparison</h3>
      <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
        <BarChart
          data={mockData}
          xKey="name"
          yKey={['sales', 'revenue']}
          height={300}
          showGrid={true}
          showLegend={true}
          showTooltip={true}
        />
      </div>
      <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        Data points: {mockData.length} | Series: 2 (sales, revenue)
      </p>
    </div>
  ),
};

export const PieChartStory: StoryObj = {
  render: () => (
    <div style={{ width: '100%', maxWidth: '600px', padding: '20px' }}>
      <h3>Pie Chart - Market Distribution</h3>
      <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
        <PieChart
          data={pieData}
          dataKey="value"
          nameKey="name"
          height={300}
          showLegend={true}
          showTooltip={true}
        />
      </div>
      <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        Data points: {pieData.length} | Total value: {pieData.reduce((sum, item) => sum + item.value, 0)}
      </p>
    </div>
  ),
};

export const AreaChartStory: StoryObj = {
  render: () => (
    <div style={{ width: '100%', maxWidth: '800px', padding: '20px' }}>
      <h3>Area Chart - Trend Analysis</h3>
      <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
        <AreaChart
          data={mockData}
          xKey="name"
          yKey={['sales', 'revenue']}
          height={300}
          showGrid={true}
          showLegend={true}
          showTooltip={true}
        />
      </div>
      <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        Data points: {mockData.length} | Series: 2 (sales, revenue)
      </p>
    </div>
  ),
};

export const AllCharts: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', padding: '20px' }}>
      <div>
        <h4>Line Chart</h4>
        <LineChart data={mockData} xKey="name" yKey="sales" height={250} />
      </div>
      <div>
        <h4>Bar Chart</h4>
        <BarChart data={mockData} xKey="name" yKey="revenue" height={250} />
      </div>
      <div>
        <h4>Pie Chart</h4>
        <PieChart data={pieData} dataKey="value" nameKey="name" height={250} />
      </div>
      <div>
        <h4>Area Chart</h4>
        <AreaChart data={mockData} xKey="name" yKey="sales" height={250} />
      </div>
    </div>
  ),
};

export const MobileResponsive: StoryObj = {
  parameters: {
    viewport: {
      defaultViewport: 'iphone12',
    },
  },
  render: () => (
    <div style={{ width: '100%', padding: '20px', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
      <h3>Mobile View - Charts</h3>
      <div style={{ marginBottom: '20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
        <h4 style={{ padding: '10px', margin: 0, borderBottom: '1px solid #ddd' }}>Line Chart</h4>
        <LineChart data={mockData} xKey="name" yKey="sales" height={250} />
      </div>
      <div style={{ marginBottom: '20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
        <h4 style={{ padding: '10px', margin: 0, borderBottom: '1px solid #ddd' }}>Bar Chart</h4>
        <BarChart data={mockData} xKey="name" yKey="revenue" height={250} />
      </div>
      <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
        <h4 style={{ padding: '10px', margin: 0, borderBottom: '1px solid #ddd' }}>Pie Chart</h4>
        <PieChart data={pieData} dataKey="value" nameKey="name" height={250} />
      </div>
    </div>
  ),
};

export const TabletResponsive: StoryObj = {
  parameters: {
    viewport: {
      defaultViewport: 'ipad',
    },
  },
  render: () => (
    <div style={{ width: '100%', padding: '20px', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
      <h3>Tablet View - Charts</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
          <h4 style={{ padding: '10px', margin: 0, borderBottom: '1px solid #ddd' }}>Line Chart</h4>
          <LineChart data={mockData} xKey="name" yKey="sales" height={250} />
        </div>
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
          <h4 style={{ padding: '10px', margin: 0, borderBottom: '1px solid #ddd' }}>Bar Chart</h4>
          <BarChart data={mockData} xKey="name" yKey="revenue" height={250} />
        </div>
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
          <h4 style={{ padding: '10px', margin: 0, borderBottom: '1px solid #ddd' }}>Pie Chart</h4>
          <PieChart data={pieData} dataKey="value" nameKey="name" height={250} />
        </div>
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden' }}>
          <h4 style={{ padding: '10px', margin: 0, borderBottom: '1px solid #ddd' }}>Area Chart</h4>
          <AreaChart data={mockData} xKey="name" yKey="sales" height={250} />
        </div>
      </div>
    </div>
  ),
};
