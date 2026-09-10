import { Link } from 'react-router-dom';
import '../styles/sections.css';

/* Service cards point at /services until per-service pages arrive. Copy and
   card order mirror the reference section one-to-one. */
const CARDS = [
  {
    src: '/images/full-diagnostics.avif',
    alt: 'Full diagnostics service',
    title: 'Full Diagnostics',
    desc: 'Deep scanning that detects issues.',
  },
  {
    src: '/images/engine-repair.avif',
    alt: 'Engine and performance repair service',
    title: 'Engine & Performance Repair',
    desc: 'Expert fixes for power and efficiency.',
  },
  {
    src: '/images/ac-repair.avif',
    alt: 'AC and climate system repair service',
    title: 'AC & Climate System Repair',
    desc: 'Restores proper cooling and heating.',
  },
  {
    src: '/images/wheel-replace.avif',
    alt: 'Tire and wheel replacement service',
    title: 'Tire & Wheel Replacement',
    desc: 'Smooth, balanced tire installation.',
  },
];

function ServiceGrid() {
  return (
    <section className="tf-services" aria-labelledby="services-title">
      <div className="tf-services__head">
        <h2 id="services-title" className="tf-services__title">Premium Maintenance for Every Vehicle</h2>
        <p className="tf-services__lede">Expert care for performance, safety, and long-term reliability.</p>
        <Link className="tf-services__more" to="/services">
          Explore Services
          <span aria-hidden="true"> →</span>
        </Link>
      </div>
      <div className="tf-services__grid">
        {CARDS.map((c) => (
          <Link key={c.title} className="tf-service-card" to="/services">
            <span className="tf-service-card__media" aria-hidden="true">
              <img src={c.src} alt="" loading="lazy" />
            </span>
            <span className="tf-service-card__panel">
              <span className="tf-service-card__text">
                <span className="tf-service-card__title">{c.title}</span>
                <span className="tf-service-card__desc">{c.desc}</span>
              </span>
              <span className="tf-service-card__go" aria-hidden="true">→</span>
            </span>
            <span className="tf-visually-hidden">{`${c.title}: ${c.desc}`}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default ServiceGrid;
