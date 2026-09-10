import { fireEvent, render, screen } from '@testing-library/react';
import Section from './Section';
import Eyebrow from './Eyebrow';
import StatBand from './StatBand';
import StatusPill from './StatusPill';
import SampleBadge from './SampleBadge';
import ReportLayout from './ReportLayout';

describe('Small primitives', () => {
  it('Section wraps children in its inner', () => {
    render(<Section><p>Body</p></Section>);
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('Eyebrow renders its label', () => {
    render(<Eyebrow tone="light">Admin</Eyebrow>);
    expect(screen.getByText('Admin')).toHaveClass('tf-eyebrow--light');
  });

  it('StatBand renders every stat', () => {
    render(<StatBand stats={[{ value: '12', label: 'Jobs booked' }]} />);
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('Jobs booked')).toBeInTheDocument();
  });

  it('StatusPill names each status', () => {
    render(
      <>
        <StatusPill status="active" />
        <StatusPill status="cancelled" />
      </>
    );
    expect(screen.getByText('Active')).toHaveClass('tf-pill--active');
    expect(screen.getByText('Cancelled')).toHaveClass('tf-pill--cancelled');
  });

  it('SampleBadge marks mock-backed pages', () => {
    render(<SampleBadge />);
    expect(screen.getByText('Sample data')).toBeInTheDocument();
  });
});

describe('ReportLayout', () => {
  it('heads the report with toolbar, filter, stats, chart and table', () => {
    render(
      <ReportLayout
        title="Service report"
        period="12m"
        onPeriodChange={() => {}}
        stats={[{ value: '12', label: 'Jobs booked' }]}
        chartTitle="Jobs chart"
        chart={<p>Chart here</p>}
        tableTitle="Jobs table"
        table={<p>Table here</p>}
      />
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Service report' })).toBeInTheDocument();
    expect(screen.getByText('Sample data')).toBeInTheDocument();
    expect(screen.getByLabelText('Period')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Jobs chart' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Jobs table' })).toBeInTheDocument();
    expect(screen.getByText('Chart here')).toBeInTheDocument();
    expect(screen.getByText('Table here')).toBeInTheDocument();
  });

  it('changes period through the filter', () => {
    const onPeriodChange = jest.fn();
    render(
      <ReportLayout
        title="Service report"
        period="12m"
        onPeriodChange={onPeriodChange}
        stats={[]}
        chartTitle="c"
        chart={null}
        tableTitle="t"
        table={null}
      />
    );
    fireEvent.change(screen.getByLabelText('Period'), { target: { value: '6m' } });
    expect(onPeriodChange).toHaveBeenCalled();
  });
});
