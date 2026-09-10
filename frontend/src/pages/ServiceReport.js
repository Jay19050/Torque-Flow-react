import { useState } from 'react';
import ReportLayout from '../components/ReportLayout';
import DataTable from '../components/DataTable';
import BarChart from '../components/BarChart';
import { serviceReport } from '../data/mock';

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

function ServiceReport() {
  const [period, setPeriod] = useState('12m');
  const { stats, bars, rows } = serviceReport();

  const columns = [
    { key: 'service_type', header: 'Service type', variant: 'name' },
    { key: 'jobs', header: 'Jobs', variant: 'num' },
    { key: 'revenue', header: 'Revenue', variant: 'num', render: (r) => rupees(r.revenue) },
    { key: 'average', header: 'Average ticket', variant: 'num', render: (r) => rupees(r.average) },
  ];

  return (
    <ReportLayout
      title="Service report"
      period={period}
      onPeriodChange={(e) => setPeriod(e.target.value)}
      stats={stats}
      chartTitle="Jobs booked per service type"
      chart={<BarChart data={bars} ariaLabel="Jobs booked per service type" />}
      tableTitle="Revenue by service type"
      table={
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(row) => `svc-${row.type_id}`}
          emptyMessage="No jobs in this period"
          label="Revenue by service type"
        />
      }
    />
  );
}

export default ServiceReport;
