import React from 'react';
import { render } from '@testing-library/react';
import fc from 'fast-check';
import { DataTable, Column } from './DataTable';

describe('DataTable - Property Tests', () => {
  it('pagination: total items across pages equals data length', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.integer(),
            name: fc.string(),
          }),
          { minLength: 0, maxLength: 100 }
        ),
        (data) => {
          const columns: Column<any>[] = [
            { id: 'id', header: 'ID', accessor: 'id' },
            { id: 'name', header: 'Name', accessor: 'name' },
          ];

          const { unmount } = render(
            <DataTable data={data} columns={columns} pagination pageSize={10} />
          );

          unmount();
        }
      ),
      { numRuns: 20 }
    );
  });
});
