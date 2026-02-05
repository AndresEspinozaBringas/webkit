import React from 'react';
import {
  LineChart as RechartsLineChart,
  BarChart as RechartsBarChart,
  PieChart as RechartsPieChart,
  AreaChart as RechartsAreaChart,
  Line,
  Bar,
  Pie,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import styles from './Charts.module.css';
import { cn } from '../../utils/cn';

export interface ChartProps {
  data: Array<Record<string, any>>;
  height?: number;
  showGrid?: boolean;
  showTooltip?: boolean;
  showLegend?: boolean;
  colors?: string[];
  className?: string;
}

export interface LineChartProps extends ChartProps {
  xKey: string;
  yKey: string | string[];
}

export interface BarChartProps extends ChartProps {
  xKey: string;
  yKey: string | string[];
}

export interface PieChartProps extends ChartProps {
  dataKey: string;
  nameKey: string;
}

export interface AreaChartProps extends ChartProps {
  xKey: string;
  yKey: string | string[];
}

const defaultColors = [
  '#2563eb',
  '#dc2626',
  '#16a34a',
  '#ea580c',
  '#7c3aed',
  '#0891b2',
];

/**
 * LineChart component - line chart visualization
 */
export const LineChart = React.forwardRef<HTMLDivElement, LineChartProps>(
  (
    {
      data,
      xKey,
      yKey,
      height = 300,
      showGrid = true,
      showTooltip = true,
      showLegend = true,
      colors = defaultColors,
      className,
    },
    ref
  ) => {
    const yKeys = Array.isArray(yKey) ? yKey : [yKey];

    // Validate data
    if (!Array.isArray(data) || data.length === 0) {
      return (
        <div 
          ref={ref} 
          className={cn(styles.container, className)}
          style={{ height: `${height}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <p style={{ color: 'var(--color-muted)', textAlign: 'center' }}>No data available</p>
        </div>
      );
    }

    return (
      <div 
        ref={ref} 
        className={cn(styles.container, className)}
        style={{ height: `${height}px` }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey={xKey} />
            <YAxis />
            {showTooltip && <Tooltip />}
            {showLegend && <Legend />}
            {yKeys.map((key, index) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={colors[index % colors.length]}
                dot={false}
              />
            ))}
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

LineChart.displayName = 'LineChart';

/**
 * BarChart component - bar chart visualization
 */
export const BarChart = React.forwardRef<HTMLDivElement, BarChartProps>(
  (
    {
      data,
      xKey,
      yKey,
      height = 300,
      showGrid = true,
      showTooltip = true,
      showLegend = true,
      colors = defaultColors,
      className,
    },
    ref
  ) => {
    const yKeys = Array.isArray(yKey) ? yKey : [yKey];

    // Validate data
    if (!Array.isArray(data) || data.length === 0) {
      return (
        <div 
          ref={ref} 
          className={cn(styles.container, className)}
          style={{ height: `${height}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <p style={{ color: 'var(--color-muted)', textAlign: 'center' }}>No data available</p>
        </div>
      );
    }

    return (
      <div 
        ref={ref} 
        className={cn(styles.container, className)}
        style={{ height: `${height}px` }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey={xKey} />
            <YAxis />
            {showTooltip && <Tooltip />}
            {showLegend && <Legend />}
            {yKeys.map((key, index) => (
              <Bar
                key={key}
                dataKey={key}
                fill={colors[index % colors.length]}
              />
            ))}
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

BarChart.displayName = 'BarChart';

/**
 * PieChart component - pie chart visualization
 */
export const PieChart = React.forwardRef<HTMLDivElement, PieChartProps>(
  (
    {
      data,
      dataKey,
      nameKey,
      height = 300,
      showTooltip = true,
      showLegend = true,
      colors = defaultColors,
      className,
    },
    ref
  ) => {
    // Validate data
    if (!Array.isArray(data) || data.length === 0) {
      return (
        <div 
          ref={ref} 
          className={cn(styles.container, className)}
          style={{ height: `${height}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <p style={{ color: 'var(--color-muted)', textAlign: 'center' }}>No data available</p>
        </div>
      );
    }

    return (
      <div 
        ref={ref} 
        className={cn(styles.container, className)}
        style={{ height: `${height}px` }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <Pie
              data={data}
              dataKey={dataKey}
              nameKey={nameKey}
              cx="50%"
              cy="50%"
              outerRadius={80}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            {showTooltip && <Tooltip />}
            {showLegend && <Legend />}
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

PieChart.displayName = 'PieChart';

/**
 * AreaChart component - area chart visualization
 */
export const AreaChart = React.forwardRef<HTMLDivElement, AreaChartProps>(
  (
    {
      data,
      xKey,
      yKey,
      height = 300,
      showGrid = true,
      showTooltip = true,
      showLegend = true,
      colors = defaultColors,
      className,
    },
    ref
  ) => {
    const yKeys = Array.isArray(yKey) ? yKey : [yKey];

    // Validate data
    if (!Array.isArray(data) || data.length === 0) {
      return (
        <div 
          ref={ref} 
          className={cn(styles.container, className)}
          style={{ height: `${height}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <p style={{ color: 'var(--color-muted)', textAlign: 'center' }}>No data available</p>
        </div>
      );
    }

    return (
      <div 
        ref={ref} 
        className={cn(styles.container, className)}
        style={{ height: `${height}px` }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <RechartsAreaChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey={xKey} />
            <YAxis />
            {showTooltip && <Tooltip />}
            {showLegend && <Legend />}
            {yKeys.map((key, index) => (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                fill={colors[index % colors.length]}
                stroke={colors[index % colors.length]}
                fillOpacity={0.6}
              />
            ))}
          </RechartsAreaChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

AreaChart.displayName = 'AreaChart';
