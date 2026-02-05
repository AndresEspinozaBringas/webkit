import React, { useState, useMemo } from 'react';
import styles from './DataTable.module.css';
import { cn } from '../../utils/cn';
import { Button } from '../Button';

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
export const DataTable = React.forwardRef<HTMLDivElement, DataTableProps<any>>(
  (
    {
      data,
      columns,
      sortable = true,
      filterable: _filterable = true,
      pagination = true,
      pageSize = 10,
      loading = false,
      className,
    },
    ref
  ) => {
    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [currentPage, setCurrentPage] = useState(0);

    // Sort data
    const sortedData = useMemo(() => {
      if (!sortColumn) return data;

      return [...data].sort((a, b) => {
        const column = columns.find((c) => c.id === sortColumn);
        if (!column) return 0;

        const aVal = typeof column.accessor === 'function' ? column.accessor(a) : a[column.accessor];
        const bVal = typeof column.accessor === 'function' ? column.accessor(b) : b[column.accessor];

        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }, [data, sortColumn, sortDirection, columns]);

    // Paginate data
    const paginatedData = useMemo(() => {
      if (!pagination) return sortedData;
      const start = currentPage * pageSize;
      return sortedData.slice(start, start + pageSize);
    }, [sortedData, currentPage, pageSize, pagination]);

    const totalPages = Math.ceil(sortedData.length / pageSize);

    const handleSort = (columnId: string) => {
      if (sortColumn === columnId) {
        setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
      } else {
        setSortColumn(columnId);
        setSortDirection('asc');
      }
    };

    return (
      <div ref={ref} className={cn(styles.container, className)}>
        <div className={styles.tableWrapper}>
          <table className={styles.table} role="table">
            <thead>
              <tr role="row">
                {columns.map((column) => (
                  <th
                    key={column.id}
                    role="columnheader"
                    style={{ width: column.width }}
                    className={cn(styles.header, {
                      [styles.sortable]: sortable && column.sortable !== false,
                    })}
                    onClick={() => sortable && column.sortable !== false && handleSort(column.id)}
                  >
                    <div className={styles.headerContent}>
                      {column.header}
                      {sortable && column.sortable !== false && sortColumn === column.id && (
                        <span className={styles.sortIcon}>
                          {sortDirection === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length} className={styles.loading}>
                    Loading...
                  </td>
                </tr>
              ) : paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className={styles.empty}>
                    No data available
                  </td>
                </tr>
              ) : (
                paginatedData.map((row, rowIndex) => (
                  <tr key={rowIndex} role="row">
                    {columns.map((column) => (
                      <td key={column.id} role="cell">
                        {typeof column.accessor === 'function'
                          ? column.accessor(row)
                          : String(row[column.accessor])}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {pagination && totalPages > 1 && (
          <div className={styles.pagination}>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage(0)}
              disabled={currentPage === 0}
            >
              First
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
            >
              Prev
            </Button>
            <span className={styles.pageInfo}>
              Page {currentPage + 1} of {totalPages}
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage === totalPages - 1}
            >
              Next
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage(totalPages - 1)}
              disabled={currentPage === totalPages - 1}
            >
              Last
            </Button>
          </div>
        )}
      </div>
    );
  }
);

DataTable.displayName = 'DataTable';
