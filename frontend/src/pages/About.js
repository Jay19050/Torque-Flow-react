import { Link } from 'react-router-dom';
import StatBand from '../components/StatBand';
import '../styles/sections.css';

const STATS = [
  { value: '40+', label: 'Partner centres' },
  { value: '12', label: 'Service types' },
  { value: '48H', label: 'Avg turnaround' },
  { value: '6MO', label: 'Workmanship warranty' },
];

function About() {
  return (
    <main className="tf-page">
      <section className="tf-about-head" aria-labelledby="about-title">
        <h1 id="about-title" className="tf-about-head__title">About Torque Flow</h1>
        <p className="tf-about-head__lede">
          A network of certified service centres held to one standard: published
          prices, written diagnostics, and work that lasts.
        </p>
      </section>

      <div className="tf-about-media">
        <figure className="tf-process__media">
          <img src="/images/ferrari.avif" alt="Red Ferrari bodywork" loading="lazy" />
        </figure>
      </div>

      <section className="tf-about-stats" aria-label="Torque Flow in numbers">
        <StatBand stats={STATS} />
      </section>

      <section className="tf-about-cta" aria-labelledby="about-cta-title">
        <h2 id="about-cta-title" className="tf-about-cta__title">Drive with confidence</h2>
        <p className="tf-about-cta__lede">
          Certified technicians, genuine parts and a fixed price agreed up front.
        </p>
        <Link className="tf-results__cta" to="/login">Book a service</Link>
      </section>
    </main>
  );
}

export default About;
