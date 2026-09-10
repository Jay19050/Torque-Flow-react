import ServiceFeature from '../components/ServiceFeature';
import '../styles/sections.css';

const FEATURES = [
  {
    image: '/images/full-diagnostics.avif',
    alt: 'Dashboard lit with diagnostic warnings',
    title: 'Full Diagnostics',
    desc: 'Full system scan using advanced tools. Detects hidden issues early with clear recommendations.',
  },
  {
    image: '/images/engine-repair.avif',
    alt: 'Engine bay during performance repair',
    title: 'Engine & Performance Repair',
    desc: 'Complete engine care and performance tuning. Restores power, efficiency and reliability.',
  },
  {
    image: '/images/ac-repair.avif',
    alt: 'Car climate vents during AC service',
    title: 'AC & Climate System Repair',
    desc: 'Complete climate system service. Restores proper cooling and heating.',
  },
  {
    image: '/images/wheel-replace.avif',
    alt: 'Wheel and tire fitting in progress',
    title: 'Tire & Wheel Replacement',
    desc: 'Precision fitting and balancing. Smooth, safe miles on every road.',
  },
];

function Services() {
  return (
    <main className="tf-page">
      <section className="tf-page-hero" aria-labelledby="services-title">
        <div className="tf-page-hero__copy">
          <h1 id="services-title" className="tf-page-hero__title">Our Expertise</h1>
          <p className="tf-page-hero__lede">
            Advanced diagnostics and repair solutions for all major car manufacturers.
          </p>
        </div>
        <figure className="tf-page-hero__media">
          <img
            src="/images/porsche.avif"
            alt="Orange Porsche headlight detail"
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      </section>

      <section className="tf-services__head" aria-labelledby="services-list-title">
        <h2 id="services-list-title" className="tf-services__title">Premium Maintenance for Every Vehicle</h2>
        <p className="tf-services__lede">Expert care for performance, safety, and long-term reliability.</p>
      </section>

      <div className="tf-services__features">
        {FEATURES.map((f) => (
          <ServiceFeature key={f.title} {...f} />
        ))}
      </div>
    </main>
  );
}

export default Services;
