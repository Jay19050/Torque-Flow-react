export const SERVICE_TYPES = [
  { type_id: 1, service_type: 'Full body wash', description: 'Exterior foam, underbody rinse, interior vacuum and glass finish.', price: 499 },
  { type_id: 2, service_type: 'Engine diagnostics', description: 'Full OBD scan, compression test and a written fault report.', price: 1899 },
  { type_id: 3, service_type: 'Brake overhaul', description: 'Pads, discs, fluid flush and a road-tested bedding-in run.', price: 3250 },
  { type_id: 4, service_type: 'Oil service', description: 'Manufacturer-grade oil, new filter element and a sump inspection.', price: 2400 },
  { type_id: 5, service_type: 'Wheel alignment', description: 'Laser four-wheel geometry and a steering angle sensor reset.', price: 3100 },
  { type_id: 6, service_type: 'AC regas', description: 'Refrigerant recovery, vacuum test, regas and vent temperature check.', price: 2750 },
];

export const CENTRES = [
  { center_id: 1, center_name: 'Apex Motor Works', address: '12 GIDC Phase II', city: 'Ahmedabad', mobile_no: '9825041188', email_id: 'apex@torqueflow.in' },
  { center_id: 2, center_name: 'Redline Auto Care', address: '48 Ring Road', city: 'Surat', mobile_no: '9904377210', email_id: 'redline@torqueflow.in' },
  { center_id: 3, center_name: 'Gearhouse Service Hub', address: '7 Alkapuri', city: 'Vadodara', mobile_no: '9099916043', email_id: 'gearhouse@torqueflow.in' },
  { center_id: 4, center_name: 'Torque Bay Rajkot', address: '221 Kalawad Road', city: 'Rajkot', mobile_no: '9426030877', email_id: 'rajkot@torqueflow.in' },
];

export const CUSTOMERS = [
  { user_id: 1, user_name: 'Meera Shah', city: 'Ahmedabad', email_id: 'meera@example.com' },
  { user_id: 2, user_name: 'Rohan Iyer', city: 'Surat', email_id: 'rohan@example.com' },
  { user_id: 3, user_name: 'Anaya Patel', city: 'Vadodara', email_id: 'anaya@example.com' },
  { user_id: 4, user_name: 'Kabir Menon', city: 'Ahmedabad', email_id: 'kabir@example.com' },
  { user_id: 5, user_name: 'Sana Qureshi', city: 'Rajkot', email_id: 'sana@example.com' },
  { user_id: 6, user_name: 'Dev Bhatt', city: 'Surat', email_id: 'dev@example.com' },
];

export const BOOKINGS = [
  { booking_id: 1041, customer_id: 1, center_id: 1, type_id: 3, vehicle: 'GJ01 AB 4412', date: '2026-09-02', status: 'completed' },
  { booking_id: 1042, customer_id: 2, center_id: 2, type_id: 1, vehicle: 'GJ05 KM 8830', date: '2026-09-03', status: 'completed' },
  { booking_id: 1043, customer_id: 3, center_id: 3, type_id: 4, vehicle: 'GJ06 RT 1207', date: '2026-09-04', status: 'active' },
  { booking_id: 1044, customer_id: 1, center_id: 1, type_id: 1, vehicle: 'GJ01 AB 4412', date: '2026-09-05', status: 'active' },
  { booking_id: 1045, customer_id: 4, center_id: 1, type_id: 2, vehicle: 'GJ01 ZZ 9021', date: '2026-09-05', status: 'pending' },
  { booking_id: 1046, customer_id: 5, center_id: 4, type_id: 5, vehicle: 'GJ03 HH 5533', date: '2026-09-06', status: 'pending' },
  { booking_id: 1047, customer_id: 2, center_id: 2, type_id: 6, vehicle: 'GJ05 KM 8830', date: '2026-09-06', status: 'pending' },
  { booking_id: 1048, customer_id: 6, center_id: 2, type_id: 4, vehicle: 'GJ05 PL 3390', date: '2026-09-07', status: 'cancelled' },
  { booking_id: 1049, customer_id: 3, center_id: 3, type_id: 1, vehicle: 'GJ06 RT 1207', date: '2026-09-08', status: 'pending' },
  { booking_id: 1050, customer_id: 4, center_id: 1, type_id: 3, vehicle: 'GJ01 ZZ 9021', date: '2026-09-09', status: 'pending' },
  { booking_id: 1051, customer_id: 5, center_id: 4, type_id: 1, vehicle: 'GJ03 HH 5533', date: '2026-09-10', status: 'pending' },
  { booking_id: 1052, customer_id: 1, center_id: 1, type_id: 2, vehicle: 'GJ01 AB 4412', date: '2026-09-11', status: 'pending' },
];

export const MONTHS = [
  'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar',
  'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep',
];

const BOOKINGS_BY_MONTH = [34, 41, 38, 52, 47, 61, 58, 66, 72, 69, 78, 84];
const NEW_CUSTOMERS_BY_MONTH = [12, 15, 11, 19, 16, 22, 20, 24, 27, 25, 29, 31];

const typeById = (id) => SERVICE_TYPES.find((t) => t.type_id === id);
const centreById = (id) => CENTRES.find((c) => c.center_id === id);
const customerById = (id) => CUSTOMERS.find((c) => c.user_id === id);

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

const isBilled = (b) => b.status !== 'cancelled';

export function bookingRows() {
  return BOOKINGS.map((b) => ({
    booking_id: b.booking_id,
    customer: customerById(b.customer_id).user_name,
    vehicle: b.vehicle,
    service_type: typeById(b.type_id).service_type,
    centre: centreById(b.center_id).center_name,
    date: b.date,
    status: b.status,
    price: typeById(b.type_id).price,
  }));
}

export function serviceReport() {
  const bars = SERVICE_TYPES
    .map((t) => ({
      label: t.service_type,
      value: BOOKINGS.filter((b) => b.type_id === t.type_id).length,
    }))
    .sort((a, b) => b.value - a.value);

  const rows = SERVICE_TYPES.map((t) => {
    const mine = BOOKINGS.filter((b) => b.type_id === t.type_id);
    const billed = mine.filter(isBilled);
    const revenue = billed.length * t.price;
    return {
      type_id: t.type_id,
      service_type: t.service_type,
      jobs: mine.length,
      revenue,
      average: billed.length ? Math.round(revenue / billed.length) : 0,
    };
  }).sort((a, b) => b.revenue - a.revenue);

  const totalJobs = BOOKINGS.length;
  const totalRevenue = rows.reduce((sum, r) => sum + r.revenue, 0);
  const billedJobs = BOOKINGS.filter(isBilled).length;

  return {
    bars,
    rows,
    stats: [
      { value: String(totalJobs), label: 'Jobs booked' },
      { value: rupees(totalRevenue), label: 'Revenue' },
      { value: bars[0].label, label: 'Busiest service' },
      { value: rupees(Math.round(totalRevenue / billedJobs)), label: 'Average ticket' },
    ],
  };
}

export function customerReport() {
  const rows = CUSTOMERS.map((c) => {
    const mine = BOOKINGS.filter((b) => b.customer_id === c.user_id);
    const billed = mine.filter(isBilled);
    return {
      user_id: c.user_id,
      user_name: c.user_name,
      city: c.city,
      bookings: mine.length,
      spend: billed.reduce((sum, b) => sum + typeById(b.type_id).price, 0),
      last_visit: mine.map((b) => b.date).sort().slice(-1)[0] ?? '—',
    };
  }).sort((a, b) => b.spend - a.spend);

  const repeat = rows.filter((r) => r.bookings > 1).length;
  const totalSpend = rows.reduce((sum, r) => sum + r.spend, 0);

  return {
    rows,
    trend: MONTHS.map((label, i) => ({ label, value: NEW_CUSTOMERS_BY_MONTH[i] })),
    stats: [
      { value: String(CUSTOMERS.length), label: 'Customers' },
      { value: String(NEW_CUSTOMERS_BY_MONTH[11]), label: 'New this month' },
      { value: `${Math.round((repeat / rows.length) * 100)}%`, label: 'Repeat rate' },
      { value: rupees(Math.round(totalSpend / rows.length)), label: 'Average spend' },
    ],
  };
}

export function bookingReport() {
  const bars = CENTRES.map((c) => ({
    label: c.center_name,
    value: BOOKINGS.filter((b) => b.center_id === c.center_id).length,
  })).sort((a, b) => b.value - a.value);

  const completed = BOOKINGS.filter((b) => b.status === 'completed').length;
  const cancelled = BOOKINGS.filter((b) => b.status === 'cancelled').length;

  return {
    bars,
    trend: MONTHS.map((label, i) => ({ label, value: BOOKINGS_BY_MONTH[i] })),
    stats: [
      { value: String(BOOKINGS.length), label: 'Bookings this month' },
      { value: `${Math.round((completed / BOOKINGS.length) * 100)}%`, label: 'Completion rate' },
      { value: '48H', label: 'Average turnaround' },
      { value: String(cancelled), label: 'Cancellations' },
    ],
  };
}
