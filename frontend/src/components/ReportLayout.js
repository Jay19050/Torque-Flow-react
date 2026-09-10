import Section from './Section';
import Eyebrow from './Eyebrow';
import StatBand from './StatBand';
import SampleBadge from './SampleBadge';
import Select from './Select';
import '../styles/admin.css';

export const PERIOD_OPTIONS = [
  { value: '12m', label: 'Last 12 months' },
  { value: '6m', label: 'Last 6 months' },
  { value: '30d', label: 'Last 30 days' },
];

function ReportLayout({
  title,
  eyebrow = 'Admin / reports',
  period,
  onPeriodChange,
  stats,
  chartTitle,
  chart,
  tableTitle,
  table,
}) {
  return (
    <main>
      <Section tone="dark">
        <div className="tf-stack">
          <div className="tf-toolbar">
            <div className="tf-stack--tight">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className="tf-page-head__title">{title}</h1>
            </div>
            <SampleBadge />
          </div>

          <div className="tf-filters">
            <Select
              id="period"
              label="Period"
              value={period}
              onChange={onPeriodChange}
              options={PERIOD_OPTIONS}
            />
          </div>

          <StatBand stats={stats} />
        </div>
      </Section>

      <Section tone="dark">
        <div className="tf-stack">
          <h2 className="tf-report__heading">{chartTitle}</h2>
          {chart}
        </div>
      </Section>

      <Section tone="dark">
        <div className="tf-stack">
          <h2 className="tf-report__heading">{tableTitle}</h2>
          {table}
        </div>
      </Section>
    </main>
  );
}

export default ReportLayout;
