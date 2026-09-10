import '../styles/sections.css';

const IconWallet = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="6" width="19" height="13" rx="3" />
    <path d="M2.5 10h19" />
    <circle cx="17" cy="14.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconWrench = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-8 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-8l-3.7 3.9z" />
  </svg>
);

const IconSearch = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const IconClock = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const POINTS = [
  { icon: <IconWallet />, title: 'Honest pricing', desc: 'Clear costs with no extras.' },
  { icon: <IconWrench />, title: 'Repairs that last', desc: 'Certified work with lasting results.' },
  { icon: <IconSearch />, title: 'Accurate diagnosis', desc: 'We identify the real issue.' },
  { icon: <IconClock />, title: '48-hour turnaround', desc: 'Most jobs done within two days.' },
];

function Standout() {
  return (
    <section className="tf-standout" aria-labelledby="standout-title">
      <div className="tf-standout__intro">
        <h2 id="standout-title" className="tf-standout__title">Why Torque Flow stands out</h2>
        <p className="tf-standout__lede">
          Premium expertise, modern equipment, and trusted results for every service.
        </p>
      </div>
      <ul className="tf-standout__grid">
        {POINTS.map((p) => (
          <li key={p.title} className="tf-point">
            <span className="tf-point__icon" aria-hidden="true">{p.icon}</span>
            <h3 className="tf-point__title">{p.title}</h3>
            <p className="tf-point__desc">{p.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Standout;
