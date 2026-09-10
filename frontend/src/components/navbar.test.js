import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

const renderNav = (route = '/') =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <Navbar />
    </MemoryRouter>
  );

describe('Navbar', () => {
  it('renders the brand linking home', () => {
    renderNav();
    expect(screen.getByRole('link', { name: 'Torque Flow' })).toHaveAttribute('href', '/');
  });

  it('renders every section link with its route', () => {
    renderNav();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
  });

  it('opens client access to login and registration', () => {
    renderNav();
    expect(screen.getByRole('link', { name: 'Login Welcome back' })).toHaveAttribute('href', '/login');
    expect(screen.getByRole('link', { name: 'Register Create an account' })).toHaveAttribute(
      'href',
      '/registration'
    );
  });

  it('marks only the current section active', () => {
    renderNav('/services');
    expect(screen.getByRole('link', { name: 'Services' })).toHaveClass('is-active');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('is-active');
  });

  it('settles the travelling bar on the active section', () => {
    const { container } = renderNav('/services');
    const bar = container.querySelector('.tf-nav__bar');
    expect(bar).toHaveAttribute('aria-hidden', 'true');
    expect(bar.style.opacity).toBe('1');
  });
});

describe('Navbar — admin', () => {
  beforeEach(() => localStorage.setItem('adminemail', 'admin@torqueflow.in'));
  afterEach(() => localStorage.clear());

  it('swaps public links for admin links', () => {
    renderNav();
    expect(screen.getByRole('link', { name: 'Service types' })).toHaveAttribute('href', '/admin_view_type');
    expect(screen.getByRole('link', { name: 'Service centres' })).toHaveAttribute('href', '/admin_view_center');
    expect(screen.queryByRole('link', { name: 'Home' })).not.toBeInTheDocument();
  });

  it('lists reports without linking them anywhere yet', () => {
    renderNav();
    expect(screen.getByText('Service report')).toBeInTheDocument();
    expect(screen.getByText('Customer report')).toBeInTheDocument();
    expect(screen.getByText('Booking report')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Service report' })).not.toBeInTheDocument();
  });

  it('clears the session on logout', () => {
    renderNav();
    fireEvent.click(screen.getByRole('button', { name: 'Logout' }));
    expect(localStorage.getItem('adminemail')).toBeNull();
  });
});
