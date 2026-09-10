import { Link } from 'react-router-dom';
import '../styles/sections.css';
import '../styles/hero.css';

/* One full-bleed service panel: photo with bottom-left overlay copy.
   Reuses the hero CTA language so every panel converts the same way. */
function ServiceFeature({ image, alt, title, desc }) {
  return (
    <section className="tf-feature" aria-label={title}>
      <img className="tf-feature__img" src={image} alt={alt} loading="lazy" />
      <div className="tf-feature__overlay">
        <h2 className="tf-feature__title">{title}</h2>
        <p className="tf-feature__desc">{desc}</p>
        <Link className="tf-hero__cta" to="/login">Book a service</Link>
      </div>
    </section>
  );
}

export default ServiceFeature;
