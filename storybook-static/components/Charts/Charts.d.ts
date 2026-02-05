import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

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
/**
 * LineChart component - line chart visualization
 */
export declare const LineChart: React.ForwardRefExoticComponent<LineChartProps & React.RefAttributes<HTMLDivElement>>;
/**
 * BarChart component - bar chart visualization
 */
export declare const BarChart: React.ForwardRefExoticComponent<BarChartProps & React.RefAttributes<HTMLDivElement>>;
/**
 * PieChart component - pie chart visualization
 */
export declare const PieChart: React.ForwardRefExoticComponent<PieChartProps & React.RefAttributes<HTMLDivElement>>;
/**
 * AreaChart component - area chart visualization
 */
export declare const AreaChart: React.ForwardRefExoticComponent<AreaChartProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Charts.d.ts.map