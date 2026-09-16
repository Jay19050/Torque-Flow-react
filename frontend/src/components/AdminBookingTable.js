import { useCallback, useEffect, useState } from 'react';
import DataTable from './DataTable';
import StatusPill from './StatusPill';
import { useToast } from './Toast';

const statusFor = (value) => ({ '0': 'pending', '1': 'completed', '2': 'cancelled' }[String(value)] || 'pending');

function AdminBookingTable({ endpoint, emptyMessage = 'No bookings found', includeCustomer = false }) {
  const [bookings, setBookings] = useState([]); const [types, setTypes] = useState([]); const [centres, setCentres] = useState([]); const [users, setUsers] = useState([]); const { showToast } = useToast();
  const load = useCallback(async () => { try { const [bookingResult, typeResult, centreResult, userResult] = await Promise.all([fetch(endpoint), fetch('http://localhost:5000/fetch_type'), fetch('http://localhost:5000/fetch_servicecenter'), fetch('http://localhost:5000/fetch_all_user')]); setBookings(await bookingResult.json()); setTypes(await typeResult.json()); setCentres(await centreResult.json()); setUsers(await userResult.json()); } catch { showToast('Could not load this report. Check the API connection.', 'danger'); } }, [endpoint, showToast]);
  useEffect(() => { load(); }, [load]);
  const typesById = new Map(types.map((type) => [String(type.type_id), type])); const centresById = new Map(centres.map((centre) => [String(centre.center_id), centre])); const usersById = new Map(users.map((user) => [String(user.user_id), user]));
  const columns = [{ key: 'book_id', header: 'Booking', variant: 'num' }, { key: 'book_date', header: 'Booked', variant: 'num', render: (row) => new Date(row.book_date).toLocaleDateString() }, { key: 'service_date', header: 'Service date', variant: 'num', render: (row) => new Date(row.service_date).toLocaleDateString() }, { key: 'service', header: 'Service', variant: 'name', render: (row) => typesById.get(String(row.type_id))?.service_type || '—' }, { key: 'centre', header: 'Service centre', render: (row) => centresById.get(String(row.center_id))?.center_name || '—' }, { key: 'centreMobile', header: 'Centre mobile', variant: 'num', render: (row) => centresById.get(String(row.center_id))?.mobile_no || '—' }];
  if (includeCustomer) columns.push({ key: 'customer', header: 'Customer', render: (row) => usersById.get(String(row.user_id))?.user_name || '—' }, { key: 'customerMobile', header: 'Customer mobile', variant: 'num', render: (row) => usersById.get(String(row.user_id))?.mobile_no || '—' });
  columns.push({ key: 'car_problem_description', header: 'Vehicle concern' }, { key: 'price', header: 'Price', variant: 'num', align: 'right', render: (row) => `₹${row.price}` }, { key: 'status', header: 'Status', render: (row) => <StatusPill status={statusFor(row.book_status)} /> });
  return <DataTable columns={columns} rows={bookings} getRowKey={(row) => `booking-${row.book_id}`} emptyMessage={emptyMessage} label="Booking report" />;
}
export default AdminBookingTable;
