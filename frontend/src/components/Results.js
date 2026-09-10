import { Link } from 'react-router-dom';
import CompareSlider from './CompareSlider';
import '../styles/sections.css';

/* Before/after pairs live in public/images under these exact names. */
const PAIRS = [
  {
    title: 'Paint Correction',
    desc: 'Scratches removed and gloss restored.',
    before: { src: '/images/before-paint.png', alt: 'Scratched classic car paint before correction' },
    after: { src: '/images/after-paint.png', alt: 'Gloss-restored classic car paint after correction' },
  },
  {
    title: 'Headlight Restoration',
    desc: 'Oxidation removed for clearer headlights.',
    before: { src: '/images/before-headlight.png', alt: 'Oxidised headlight before restoration' },
    after: { src: '/images/after-headlight.png', alt: 'Clear headlight after restoration' },
  },
];

function Results() {
  return (
    <section className="tf-results" aria-labelledby="results-title">
      <div className="tf-results__head">
        <h2 id="results-title" className="tf-results__title">Real work. Visible results.</h2>
        <p className="tf-results__lede">
          Before-and-after moments from our bays: diagnostics, detailing and performance work.
        </p>
        <Link className="tf-results__cta" to="/services">View services</Link>
      </div>
      <div className="tf-results__grid">
        {PAIRS.map((pair) => (
          <article key={pair.title} className="tf-result-card">
            <CompareSlider
              before={pair.before}
              after={pair.after}
              label={`${pair.title}, before and after`}
            />
            <div className="tf-result-card__body">
              <h3 className="tf-result-card__title">{pair.title}</h3>
              <p className="tf-result-card__desc">{pair.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Results;
