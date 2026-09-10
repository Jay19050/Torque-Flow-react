import '../styles/sections.css';

const IconPin = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconPhone = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

const IconMail = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </svg>
);

const IconClock = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const ITEMS = [
  {
    icon: <IconPin />,
    label: 'Location',
    body: <span>40+ cities in India</span>,
  },
  {
    icon: <IconPhone />,
    label: 'Phone',
    body: <a href="tel:+919408663504">+91 9408663504</a>,
  },
  {
    icon: <IconMail />,
    label: 'Email',
    body: <a href="mailto:contact@torqueflow.com">contact@torqueflow.com</a>,
  },
  {
    icon: <IconClock />,
    label: 'Working Hours',
    body: <span>Mon–Sat: 9:00 AM – 7:00 PM</span>,
  },
];

function ContactInfo() {
  return (
    <section className="tf-contact-info" aria-labelledby="contact-info-title">
      <div className="tf-contact-info__head">
        <h2 id="contact-info-title" className="tf-contact-info__title">Get in Touch</h2>
        <p className="tf-contact-info__lede">We’re here to help with any service or repair inquiries.</p>
      </div>
      <ul className="tf-contact-info__grid">
        {ITEMS.map((item) => (
          <li key={item.label} className="tf-contact-item">
            <span className="tf-contact-item__icon" aria-hidden="true">{item.icon}</span>
            <h3 className="tf-contact-item__label">{item.label}</h3>
            <p className="tf-contact-item__value">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ContactInfo;
