import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface Column<T> {
    id: string;
    header: string;
    accessor: keyof T | ((row: T) => any);
    sortable?: boolean;
    width?: number | string;
}
export interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    sortable?: boolean;
    filterable?: boolean;
    pagination?: boolean;
    pageSize?: number;
    loading?: boolean;
    className?: string;
}
/**
 * DataTable component - table with sorting, filtering, pagination
 */
export declare const DataTable: React.ForwardRefExoticComponent<DataTableProps<any> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=DataTable.d.ts.map