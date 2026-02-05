import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DataTable, Column } from './DataTable';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const mockData: User[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: ['Admin', 'User', 'Editor'][i % 3],
}));

const columns: Column<User>[] = [
  { id: 'id', header: 'ID', accessor: 'id', width: 60 },
  { id: 'name', header: 'Name', accessor: 'name' },
  { id: 'email', header: 'Email', accessor: 'email' },
  { id: 'role', header: 'Role', accessor: 'role' },
];

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <DataTable data={mockData} columns={columns} />,
};

export const Sortable: Story = {
  render: () => <DataTable data={mockData} columns={columns} sortable />,
};

export const WithPagination: Story = {
  render: () => <DataTable data={mockData} columns={columns} pagination pageSize={10} />,
};

export const Loading: Story = {
  render: () => <DataTable data={[]} columns={columns} loading />,
};

export const Empty: Story = {
  render: () => <DataTable data={[]} columns={columns} />,
};

export const LargeDataset: Story = {
  render: () => {
    const largeData = Array.from({ length: 1000 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ['Admin', 'User', 'Editor'][i % 3],
    }));

    return <DataTable data={largeData} columns={columns} pagination pageSize={50} />;
  },
};

export const Playground: Story = {
  render: () => <DataTable data={mockData} columns={columns} sortable pagination pageSize={10} />,
};
