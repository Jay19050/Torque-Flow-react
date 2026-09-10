import ContactInfo from '../components/ContactInfo';
import FaqTeaser from '../components/FaqTeaser';
import '../styles/sections.css';

function Contact() {
  return (
    <main className="tf-page">
      <section className="tf-page-hero tf-page-hero--portrait" aria-labelledby="contact-title">
        <div className="tf-page-hero__copy">
          <h1 id="contact-title" className="tf-page-hero__title">Contact Us</h1>
          <p className="tf-page-hero__lede">
            Get in touch with our team for diagnostics, repairs, and service inquiries.
          </p>
        </div>
        <figure className="tf-page-hero__media">
          <img
            src="/images/bmw.avif"
            alt="Black BMW front at night"
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      </section>
      <ContactInfo />
      <FaqTeaser />
    </main>
  );
}

export default Contact;
