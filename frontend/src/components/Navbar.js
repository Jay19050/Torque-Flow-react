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

const CUSTOMER_LINKS = [
  { to: '/cust_view_service_type', label: 'Book service' },
  { to: '/cust_view_booking', label: 'My bookings' },
];

const CENTRE_LINKS = [
  { to: '/center_view_new_booking', label: 'New bookings' },
];

const CENTRE_REPORTS = [
  { to: '/center_view_all_booking_report', label: 'All bookings' },
  { to: '/center_view_confirm_booking_report', label: 'Confirmed' },
  { to: '/center_view_notconfirm_booking_report', label: 'Not confirmed' },
  { to: '/Center_View_todays_Booking_Report', label: 'Today' },
];

const ADMIN_REPORTS = [
  { to: '/admin_view_center_detail_report', label: 'Service-centre details' },
  { to: '/admin_view_customer_detail_report', label: 'Customer details' },
  { to: '/admin_view_all_booking_report', label: 'All bookings' },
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
  const [accessOpen, setAccessOpen] = useState(false);
  const isAdmin = Boolean(localStorage.getItem('adminemail'));
  const isCustomer = Boolean(localStorage.getItem('userid'));
  const isCentre = Boolean(localStorage.getItem('centerid'));
  const activeLinks = isAdmin ? ADMIN_LINKS : isCentre ? CENTRE_LINKS : isCustomer ? CUSTOMER_LINKS : LINKS;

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

  useEffect(() => {
    function closeDropdowns(e) {
      if (!e.target.closest('.tf-nav__menu')) {
        setReportsOpen(false);
        setAccessOpen(false);
      }
    }
    document.addEventListener('click', closeDropdowns);
    return () => document.removeEventListener('click', closeDropdowns);
  }, []);

  function logout() {
    localStorage.clear();
    navigate('/');
  }

  return (
    <header className="tf-nav-shell">
      <nav className="tf-nav" aria-label="Primary">
        <Link to="/" className="tf-nav__brand">Torque Flow</Link>

        <div className="tf-nav__links" ref={linksRef} onMouseLeave={settleOnActive}>
          {activeLinks.map((l) => (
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
          {isAdmin || isCentre ? (
            <div
              className={`tf-nav__menu tf-nav__menu--reports${reportsOpen ? ' is-open' : ''}`}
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
                {(isAdmin ? ADMIN_REPORTS : CENTRE_REPORTS).map((report) => (
                  <Link key={report.to} to={report.to} className="tf-nav__drop-link" onClick={() => setReportsOpen(false)}>{report.label}</Link>
                ))}
              </div>
            </div>
          ) : null}
          <span className="tf-nav__bar" ref={barRef} aria-hidden="true" />
        </div>

        {isAdmin || isCustomer || isCentre ? (
          <button type="button" className="tf-nav__link tf-nav__logout" onClick={logout}>
            Logout
          </button>
        ) : (
          <div
            className={`tf-nav__menu${accessOpen ? ' is-open' : ''}`}
            onMouseEnter={() => setAccessOpen(true)}
            onMouseLeave={() => setAccessOpen(false)}
          >
            <button
              type="button"
              className="tf-nav__link tf-nav__access"
              aria-haspopup="true"
              aria-expanded={accessOpen}
              onClick={() => setAccessOpen((o) => !o)}
            >
              Client access
            </button>
            <div className="tf-nav__dropdown">
              <Link to="/login" className="tf-nav__drop-link" onClick={() => setAccessOpen(false)}>
                Login
                <span>Welcome back</span>
              </Link>
              <Link to="/registration" className="tf-nav__drop-link" onClick={() => setAccessOpen(false)}>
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
