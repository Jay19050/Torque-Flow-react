import { useState } from 'react';
import ReportLayout from '../components/ReportLayout';
import DataTable from '../components/DataTable';
import TrendChart from '../components/TrendChart';
import { customerReport } from '../data/mock';

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

function CustomerReport() {
  const [period, setPeriod] = useState('12m');
  const { stats, trend, rows } = customerReport();

  const columns = [
    { key: 'user_name', header: 'Customer', variant: 'name' },
    { key: 'city', header: 'City' },
    { key: 'bookings', header: 'Bookings', variant: 'num' },
    { key: 'spend', header: 'Total spend', variant: 'num', render: (r) => rupees(r.spend) },
    { key: 'last_visit', header: 'Last visit', variant: 'num' },
  ];

  return (
    <ReportLayout
      title="Customer report"
      period={period}
      onPeriodChange={(e) => setPeriod(e.target.value)}
      stats={stats}
      chartTitle="New customers over the last 12 months"
      chart={<TrendChart data={trend} ariaLabel="New customers over the last 12 months" />}
      tableTitle="Customers by spend"
      table={
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(row) => `cust-${row.user_id}`}
          emptyMessage="No customers in this period"
          label="Customers by spend"
        />
      }
    />
  );
}

export default CustomerReport;
