import '../styles/sections.css';

const STEPS = [
  {
    n: '01',
    title: 'Pick a service',
    desc: 'Choose the work and the centre near you.',
  },
  {
    n: '02',
    title: 'Lock the price',
    desc: 'A published quote before anything begins.',
  },
  {
    n: '03',
    title: 'Expert repair',
    desc: 'Skilled technicians complete the work with precision.',
  },
];

function Process() {
  return (
    <section className="tf-process" aria-labelledby="process-title">
      <div className="tf-process__head">
        <h2 id="process-title" className="tf-process__title">How we work</h2>
        <p className="tf-process__lede">
          A streamlined booking flow that delivers consistent, reliable results every time.
        </p>
      </div>
      <ol className="tf-process__steps">
        {STEPS.map((s) => (
          <li key={s.n} className="tf-step">
            <span className="tf-step__num" aria-hidden="true">{s.n}</span>
            <h3 className="tf-step__title">{s.title}</h3>
            <p className="tf-step__desc">{s.desc}</p>
          </li>
        ))}
      </ol>
      <figure className="tf-process__media">
        <img
          src="/images/ferrari.avif"
          alt="Red Ferrari bodywork detail"
          loading="lazy"
        />
      </figure>
    </section>
  );
}

export default Process;
