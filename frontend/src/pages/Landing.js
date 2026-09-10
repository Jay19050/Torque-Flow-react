import { Link } from 'react-router-dom';
import Standout from '../components/Standout';
import Marquee from '../components/Marquee';
import Results from '../components/Results';
import ServiceGrid from '../components/ServiceGrid';
import Process from '../components/Process';
import FaqTeaser from '../components/FaqTeaser';
import '../styles/hero.css';

/* Work photos in public/images, each matched to the card shape its
   orientation suits. card-6 duplicates card-3, so it stays out. */
const WORK_SHOTS = [
  { src: '/images/card-1.avif', alt: 'Service work photo 1', shape: 'tall' },
  { src: '/images/card-5.avif', alt: 'Service work photo 2', shape: 'wide' },
  { src: '/images/card-2.avif', alt: 'Service work photo 3', shape: 'short' },
  { src: '/images/card-3.avif', alt: 'Service work photo 4', shape: 'square' },
  { src: '/images/card-4.avif', alt: 'Service work photo 5', shape: 'tall' },
];

function Landing() {
  return (
    <main className="tf-landing">
      <section className="tf-hero" aria-label="Torque Flow introduction">
        <img
          className="tf-hero__img"
          src="/images/hero-img.png"
          alt="Maybach grille and bonnet ornament at dusk"
          width="1672"
          height="941"
          fetchPriority="high"
        />
        <div className="tf-hero__content">
          <p className="tf-hero__badge">
            <span className="tf-hero__badge-dot" aria-hidden="true" />
            40+ certified partner centres
          </p>
          <h1 className="tf-hero__title">Premium car service at a fixed price</h1>
          <p className="tf-hero__sub">
            Certified centres, written diagnostics and a published price
            agreed before the spanner turns.
          </p>
          <Link className="tf-hero__cta" to="/login">Book a service</Link>
        </div>
      </section>
      <Standout />
      <Marquee items={WORK_SHOTS} label="Recent work" />
      <Results />
      <ServiceGrid />
      <Process />
      <FaqTeaser />
    </main>
  );
}

export default Landing;
