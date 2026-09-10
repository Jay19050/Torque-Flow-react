import { Link } from 'react-router-dom';
import '../styles/footer.css';

const EXPLORE = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function Footer() {
  return (
    <footer className="tf-footer">
      <div className="tf-footer__grid">
        <div className="tf-footer__col">
          <p className="tf-footer__brand">Torque Flow</p>
          <p className="tf-footer__small">© {new Date().getFullYear()} Torque Flow. All rights reserved.</p>
        </div>

        <nav className="tf-footer__col" aria-label="Footer">
          <h2 className="tf-footer__heading">Navigation</h2>
          <ul className="tf-footer__list">
            {EXPLORE.map((l) => (
              <li key={l.to}>
                <Link className="tf-footer__link" to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="tf-footer__col">
          <h2 className="tf-footer__heading">Contact</h2>
          <ul className="tf-footer__list">
            <li>
              <a className="tf-footer__link" href="tel:+919408663504">
                +91 9408663504
              </a>
            </li>
            <li>
              <a className="tf-footer__link" href="mailto:contact@torqueflow.com">
                contact@torqueflow.com
              </a>
            </li>
            <li className="tf-footer__link tf-footer__link--static">
              Mon–Sat: 9:00 AM – 7:00 PM
            </li>
          </ul>
        </div>

        <div className="tf-footer__col">
          <h2 className="tf-footer__heading">Follow</h2>
          <ul className="tf-footer__list">
            {['Instagram', 'Facebook', 'Linkedin'].map((s) => (
              <li key={s}>
                <a className="tf-footer__link" href="#">{s}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="tf-footer__legal">
        <span className="tf-footer__founders">
          Jay <span aria-hidden="true">|</span> Swapnil <span aria-hidden="true">|</span> Parthiv
        </span>
        <span>Premium Vehicle Service</span>
        <span>India</span>
      </div>
    </footer>
  );
}

export default Footer;
