import '../styles/admin.css';

const LABELS = {
  active: 'Active',
  pending: 'Pending',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

function StatusPill({ status, tone = 'dark' }) {
  const classes = [
    'tf-pill',
    `tf-pill--${status}`,
    tone === 'light' ? 'tf-pill--light' : '',
  ].filter(Boolean).join(' ');

  return <span className={classes}>{LABELS[status] ?? status}</span>;
}

export default StatusPill;
