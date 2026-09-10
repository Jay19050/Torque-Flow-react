import '../styles/admin.css';

/* Horizontal bars. One scale: every bar is a share of the largest value, and
   every bar carries its own label and value on the same row. */
function BarChart({ data, formatValue = (v) => String(v), ariaLabel }) {
  if (!data || data.length === 0) return null;

  const max = Math.max(...data.map((d) => d.value), 0) || 1;

  return (
    <figure className="tf-bars">
      <div className="tf-bars__plot" role="img" aria-label={ariaLabel}>
        {data.map((d) => (
          <div className="tf-bar" key={d.label}>
            <span className="tf-bar__label">{d.label}</span>
            <span className="tf-bar__track">
              <span
                className="tf-bar__fill"
                style={{ width: `${(d.value / max) * 100}%` }}
              />
            </span>
            <span className="tf-bar__value">{formatValue(d.value)}</span>
          </div>
        ))}
      </div>

      <table className="tf-visually-hidden">
        <caption>{ariaLabel}</caption>
        <thead>
          <tr><th scope="col">Label</th><th scope="col">Value</th></tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}><th scope="row">{d.label}</th><td>{formatValue(d.value)}</td></tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export default BarChart;
