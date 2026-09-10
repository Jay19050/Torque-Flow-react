import { useState } from 'react';
import ReportLayout from '../components/ReportLayout';
import BarChart from '../components/BarChart';
import TrendChart from '../components/TrendChart';
import { bookingReport } from '../data/mock';

function BookingReport() {
  const [period, setPeriod] = useState('12m');
  const { stats, trend, bars } = bookingReport();

  return (
    <ReportLayout
      title="Booking report"
      period={period}
      onPeriodChange={(e) => setPeriod(e.target.value)}
      stats={stats}
      chartTitle="Bookings over the last 12 months"
      chart={<TrendChart data={trend} ariaLabel="Bookings over the last 12 months" />}
      tableTitle="Bookings per centre"
      table={<BarChart data={bars} ariaLabel="Bookings per centre" />}
    />
  );
}

export default BookingReport;
