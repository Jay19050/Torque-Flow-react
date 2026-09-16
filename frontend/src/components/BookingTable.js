import { useCallback, useEffect, useState } from 'react';
import Button from './Button';
import DataTable from './DataTable';
import StatusPill from './StatusPill';
import { useToast } from './Toast';

const statusFor = (value) => ({ '0': 'pending', '1': 'completed', '2': 'cancelled' }[String(value)] || 'pending');

function BookingTable({ endpoint, centerId, allowActions = false, emptyMessage = 'No bookings found' }) {
  const [bookings, setBookings] = useState([]);
  const [types, setTypes] = useState([]);
  const [users, setUsers] = useState([]);
  const [busyId, setBusyId] = useState(null);
  const { showToast } = useToast();

  const load = useCallback(async () => {
    try {
      const [bookingResult, typeResult, userResult] = await Promise.all([fetch(`${endpoint}/${centerId}`), fetch('http://localhost:5000/fetch_type'), fetch('http://localhost:5000/fetch_all_user')]);
      const [bookingData, typeData, userData] = await Promise.all([bookingResult.json(), typeResult.json(), userResult.json()]);
      setBookings(bookingData); setTypes(typeData); setUsers(userData);
    } catch { showToast('Could not load bookings. Check the API connection.', 'danger'); }
  }, [centerId, endpoint, showToast]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (bookId, status) => {
    setBusyId(bookId);
    try {
      const result = await fetch('http://localhost:5000/update_booking_status', { method: 'post', body: JSON.stringify({ bid: bookId, status }), headers: { 'Content-Type': 'application/json' } });
      if (!result.ok) throw new Error('status update failed');
      showToast(status === '1' ? 'Booking confirmed' : 'Booking not confirmed', 'ok');
      load();
    } catch { showToast('Booking status could not be updated.', 'danger'); } finally { setBusyId(null); }
  };

  const typesById = new Map(types.map((type) => [String(type.type_id), type]));
  const usersById = new Map(users.map((user) => [String(user.user_id), user]));
  const columns = [
    { key: 'book_id', header: 'Booking', variant: 'num' },
    { key: 'book_date', header: 'Booked', variant: 'num', render: (row) => new Date(row.book_date).toLocaleDateString() },
    { key: 'service_date', header: 'Service date', variant: 'num', render: (row) => new Date(row.service_date).toLocaleDateString() },
    { key: 'type', header: 'Service', variant: 'name', render: (row) => typesById.get(String(row.type_id))?.service_type || '—' },
    { key: 'customer', header: 'Customer', render: (row) => usersById.get(String(row.user_id))?.user_name || '—' },
    { key: 'mobile', header: 'Mobile', variant: 'num', render: (row) => usersById.get(String(row.user_id))?.mobile_no || '—' },
    { key: 'car_problem_description', header: 'Vehicle concern' },
    { key: 'price', header: 'Price', variant: 'num', align: 'right', render: (row) => `₹${row.price}` },
    { key: 'status', header: 'Status', render: (row) => <StatusPill status={statusFor(row.book_status)} /> },
  ];
  if (allowActions) columns.push({ key: 'actions', header: 'Decision', align: 'right', render: (row) => <div className="tf-row-actions"><Button size="sm" disabled={busyId === row.book_id} onClick={() => updateStatus(row.book_id, '1')}>Confirm</Button><Button size="sm" variant="danger" disabled={busyId === row.book_id} onClick={() => updateStatus(row.book_id, '2')}>Decline</Button></div> });
  return <DataTable columns={columns} rows={bookings} getRowKey={(row) => `booking-${row.book_id}`} emptyMessage={emptyMessage} label="Service bookings" />;
}

export default BookingTable;
