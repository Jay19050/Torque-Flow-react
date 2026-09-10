import '../styles/sections.css';

function FaqTeaser() {
  return (
    <section className="tf-faq-teaser" aria-labelledby="faq-teaser-title">
      <h2 id="faq-teaser-title" className="tf-faq-teaser__title">
        Didn’t find what you’re looking for?
      </h2>
      <p className="tf-faq-teaser__lede">Send us your question and we’ll respond shortly.</p>
      <a className="tf-results__cta" href="https://www.whatsapp.com/" target="_blank" rel="noreferrer">
        Ask on WhatsApp
      </a>
    </section>
  );
}

export default FaqTeaser;
