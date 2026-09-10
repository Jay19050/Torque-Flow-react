import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import '../styles/navbar.css';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const ADMIN_LINKS = [
  { to: '/admin_view_type', label: 'Service types' },
  { to: '/admin_view_center', label: 'Service centres' },
];

const ADMIN_REPORTS = [
  { to: '/service_report', label: 'Service report' },
  { to: '/customer_report', label: 'Customer report' },
  { to: '/booking_report', label: 'Booking report' },
];

const navClass = ({ isActive }) => `tf-nav__link${isActive ? ' is-active' : ''}`;

/* One indicator bar glides under the hovered link and settles on the active
   route. Positioned from layout (no hardcoded stops), hidden until the first
   successful measure so it never flashes from the corner. */
function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const linksRef = useRef(null);
  const barRef = useRef(null);
  const [reportsOpen, setReportsOpen] = useState(false);
  const isAdmin = Boolean(localStorage.getItem('adminemail'));

  const moveBarTo = useCallback((el) => {
    const bar = barRef.current;
    if (!bar || !el) return;
    bar.style.left = `${el.offsetLeft}px`;
    bar.style.width = `${el.offsetWidth}px`;
    bar.style.opacity = '1';
  }, []);

  const settleOnActive = useCallback(() => {
    const host = linksRef.current;
    if (!host) return;
    moveBarTo(host.querySelector('.tf-nav__link.is-active'));
  }, [moveBarTo]);

  useEffect(() => {
    settleOnActive();
  }, [location.pathname, settleOnActive]);

  useEffect(() => {
    window.addEventListener('resize', settleOnActive);
    return () => window.removeEventListener('resize', settleOnActive);
  }, [settleOnActive]);

  function logout() {
    localStorage.clear();
    navigate('/');
  }

  return (
    <header className="tf-nav-shell">
      <nav className="tf-nav" aria-label="Primary">
        <Link to="/" className="tf-nav__brand">Torque Flow</Link>

        <div className="tf-nav__links" ref={linksRef} onMouseLeave={settleOnActive}>
          {(isAdmin ? ADMIN_LINKS : LINKS).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={navClass}
              onMouseEnter={(e) => moveBarTo(e.currentTarget)}
            >
              {l.label}
            </NavLink>
          ))}
          {isAdmin ? (
            <div
              className="tf-nav__menu tf-nav__menu--reports"
              onMouseEnter={() => setReportsOpen(true)}
              onMouseLeave={() => setReportsOpen(false)}
            >
              <button
                type="button"
                className="tf-nav__link"
                aria-expanded={reportsOpen}
                onClick={() => setReportsOpen((o) => !o)}
              >
                Reports
              </button>
              <div className="tf-nav__dropdown">
                {ADMIN_REPORTS.map((r) => (
                  <span key={r.to} className="tf-nav__drop-static">{r.label}</span>
                ))}
              </div>
            </div>
          ) : null}
          <span className="tf-nav__bar" ref={barRef} aria-hidden="true" />
        </div>

        {isAdmin ? (
          <button type="button" className="tf-nav__link tf-nav__logout" onClick={logout}>
            Logout
          </button>
        ) : (
          <div className="tf-nav__menu">
            <button type="button" className="tf-nav__link tf-nav__access" aria-haspopup="true">
              Client access
            </button>
            <div className="tf-nav__dropdown">
              <Link to="/login" className="tf-nav__drop-link">
                Login
                <span>Welcome back</span>
              </Link>
              <Link to="/registration" className="tf-nav__drop-link">
                Register
                <span>Create an account</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
