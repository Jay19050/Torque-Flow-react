import { render, screen } from '@testing-library/react';
import DataTable from './DataTable';

const columns = [
  { key: 'id', header: 'ID', variant: 'num' },
  { key: 'name', header: 'Name', variant: 'name' },
];
const rows = [
  { id: 1, name: 'Oil service' },
  { id: 2, name: 'Brake overhaul' },
];

describe('DataTable', () => {
  it('renders headers and every row', () => {
    render(<DataTable columns={columns} rows={rows} getRowKey={(r) => r.id} label="Services" />);
    expect(screen.getByRole('columnheader', { name: 'ID' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Oil service' })).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(rows.length + 1);
  });

  it('names its scroll region and shows the empty state', () => {
    const { rerender } = render(
      <DataTable columns={columns} rows={rows} getRowKey={(r) => r.id} label="Services" />
    );
    expect(screen.getByRole('region', { name: 'Services' })).toBeInTheDocument();
    rerender(
      <DataTable columns={columns} rows={[]} getRowKey={(r) => r.id} emptyMessage="Nothing here" />
    );
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });
});
