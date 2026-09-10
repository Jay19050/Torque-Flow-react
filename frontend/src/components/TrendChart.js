import '../styles/admin.css';

const W = 640;
const H = 220;
const PAD = 28;

/* Area + line over time. The viewBox carries PAD on every side so the axis
   labels and the endpoint marker sit inside the drawing, never clipped. */
function TrendChart({ data, formatValue = (v) => String(v), ariaLabel }) {
  if (!data || data.length === 0) return null;

  const values = data.map((d) => d.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;

  const x = (i) => PAD + (i * (W - PAD * 2)) / Math.max(data.length - 1, 1);
  const y = (v) => H - PAD - ((v - min) / span) * (H - PAD * 2);

  const line = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(d.value)}`).join(' ');
  const area = `${line} L${x(data.length - 1)},${H - PAD} L${x(0)},${H - PAD} Z`;

  return (
    <figure className="tf-trend">
      <svg viewBox={`0 0 ${W} ${H}`} className="tf-trend__svg" role="img" aria-label={ariaLabel}>
        <line className="tf-trend__grid" x1={PAD} y1={y(max)} x2={W - PAD} y2={y(max)} aria-hidden="true" />
        <line className="tf-trend__grid" x1={PAD} y1={y(min)} x2={W - PAD} y2={y(min)} aria-hidden="true" />

        <path className="tf-trend__area" d={area} aria-hidden="true" />
        <path className="tf-trend__line" d={line} aria-hidden="true" />

        {data.map((d, i) => (
          <circle
            key={d.label}
            className={`tf-trend__point${i === data.length - 1 ? ' tf-trend__point--last' : ''}`}
            cx={x(i)}
            cy={y(d.value)}
            r={i === data.length - 1 ? 5 : 3}
            aria-hidden="true"
          />
        ))}

        <text className="tf-trend__tick" x={PAD} y={y(max) - 8} aria-hidden="true">{formatValue(max)}</text>
        <text className="tf-trend__tick" x={PAD} y={y(min) - 8} aria-hidden="true">{formatValue(min)}</text>
      </svg>

      <div className="tf-trend__axis">
        {data.map((d) => <span key={d.label}>{d.label}</span>)}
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

export default TrendChart;
