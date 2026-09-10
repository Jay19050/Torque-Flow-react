import { render, screen } from '@testing-library/react';
import BarChart from './BarChart';
import TrendChart from './TrendChart';

const bars = [
  { label: 'Oil service', value: 4 },
  { label: 'Brake overhaul', value: 2 },
];
const trend = [
  { label: 'Jan', value: 10 },
  { label: 'Feb', value: 20 },
];

describe('BarChart', () => {
  it('renders nothing for empty data', () => {
    const { container } = render(<BarChart data={[]} ariaLabel="Empty" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('plots labelled values with a screen-reader table', () => {
    render(<BarChart data={bars} ariaLabel="Jobs" />);
    expect(screen.getByRole('img', { name: 'Jobs' })).toBeInTheDocument();
    expect(screen.getByText('Oil service')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
  });
});

describe('TrendChart', () => {
  it('renders nothing for empty data', () => {
    const { container } = render(<TrendChart data={[]} ariaLabel="Empty" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('plots the line with axis labels and a data table', () => {
    render(<TrendChart data={trend} ariaLabel="Growth" />);
    expect(screen.getByRole('img', { name: 'Growth' })).toBeInTheDocument();
    expect(screen.getByText('Jan')).toBeInTheDocument();
    expect(screen.getByText('Feb')).toBeInTheDocument();
  });
});
