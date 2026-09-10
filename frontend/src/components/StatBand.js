import '../styles/admin.css';

function StatBand({ stats = [] }) {
  return (
    <div className="tf-stats">
      {stats.map((s) => (
        <div className="tf-stat" key={s.label}>
          <b className="tf-stat__value">{s.value}</b>
          <span className="tf-stat__label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export default StatBand;
