// TEMP-DISABLED — whole Admin Bookings page commented out, carried over
// from the v1 project unchanged (restore note from v1 preserved below).
// To restore: delete the stub below and uncomment the block underneath.
// Route in App.js left intact on purpose.

function AdminViewBooking() {
  return null;
}

export default AdminViewBooking;

/*
import { useMemo, useState } from 'react';
import Section from '../components/Section';
import Eyebrow from '../components/Eyebrow';
import DataTable from '../components/DataTable';
import StatusPill from '../components/StatusPill';
import Select from '../components/Select';
import SampleBadge from '../components/SampleBadge';
import { bookingRows, CENTRES } from '../data/mock';

const ALL = '';

const STATUS_OPTIONS = [
  { value: ALL, label: 'All statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const CENTRE_OPTIONS = [
  { value: ALL, label: 'All centres' },
  ...CENTRES.map((c) => ({ value: c.center_name, label: c.center_name })),
];

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

function AdminViewBooking() {
  const [status, setStatus] = useState(ALL);
  const [centre, setCentre] = useState(ALL);

  const rows = useMemo(() => bookingRows().filter((r) =>
    (status === ALL || r.status === status) &&
    (centre === ALL || r.centre === centre)
  ), [status, centre]);

  const columns = [
    { key: 'booking_id', header: 'Booking', variant: 'num' },
    { key: 'customer', header: 'Customer', variant: 'name' },
    { key: 'vehicle', header: 'Vehicle', variant: 'num' },
    { key: 'service_type', header: 'Service type' },
    { key: 'centre', header: 'Centre' },
    { key: 'date', header: 'Date', variant: 'num' },
    { key: 'price', header: 'Price', variant: 'num', render: (r) => rupees(r.price) },
    { key: 'status', header: 'Status', render: (r) => <StatusPill status={r.status} /> },
  ];

  return (
    <main>
      <Section tone="dark">
        <div className="tf-stack">
          <div className="tf-toolbar">
            <div className="tf-stack--tight">
              <Eyebrow>Admin</Eyebrow>
              <h1 className="tf-page-head__title">Bookings</h1>
            </div>
            <SampleBadge />
          </div>

          <div className="tf-filters">
            <Select
              id="status"
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={STATUS_OPTIONS}
            />
            <Select
              id="centre"
              label="Centre"
              value={centre}
              onChange={(e) => setCentre(e.target.value)}
              options={CENTRE_OPTIONS}
            />
          </div>

          <DataTable
            columns={columns}
            rows={rows}
            getRowKey={(row) => `booking-${row.booking_id}`}
            emptyMessage="No bookings match these filters"
            label="Bookings"
          />
        </div>
      </Section>
    </main>
  );
}

export default AdminViewBooking;
*/
