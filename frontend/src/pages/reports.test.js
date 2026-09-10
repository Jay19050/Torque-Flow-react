import { render, screen } from '@testing-library/react';
import ServiceReport from './ServiceReport';
import CustomerReport from './CustomerReport';
import BookingReport from './BookingReport';

describe('ServiceReport', () => {
  it('heads the report with stats, chart and table', () => {
    render(<ServiceReport />);
    expect(screen.getByRole('heading', { level: 1, name: 'Service report' })).toBeInTheDocument();
    expect(screen.getByText('Jobs booked')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Jobs booked per service type' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Revenue by service type' })).toBeInTheDocument();
    expect(screen.getByText('Sample data')).toBeInTheDocument();
  });
});

describe('CustomerReport', () => {
  it('heads the report with stats, chart and table', () => {
    render(<CustomerReport />);
    expect(screen.getByRole('heading', { level: 1, name: 'Customer report' })).toBeInTheDocument();
    expect(screen.getByText('Customers')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'New customers over the last 12 months' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Customers by spend' })).toBeInTheDocument();
  });
});

describe('BookingReport', () => {
  it('heads the report with stats and both charts', () => {
    render(<BookingReport />);
    expect(screen.getByRole('heading', { level: 1, name: 'Booking report' })).toBeInTheDocument();
    expect(screen.getByText('Bookings this month')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bookings over the last 12 months' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bookings per centre' })).toBeInTheDocument();
  });
});
