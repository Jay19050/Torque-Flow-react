import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Login from './Login';

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/admin_view_type" element={<h1>Types</h1>} />
      </Routes>
    </MemoryRouter>
  );

const fillValid = () => {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@b.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret1' } });
};

describe('Login', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    localStorage.clear();
  });

  it('labels both fields', () => {
    renderPage();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
  });

  it('validates empty fields before posting', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(screen.getByText('Please enter your email.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your password.')).toBeInTheDocument();
  });

  it('keeps the 6 to 10 character password rule', () => {
    renderPage();
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@b.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'abc' } });
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(screen.getByText('Password must be 6 to 10 characters.')).toBeInTheDocument();
  });

  it('posts to the login endpoint', async () => {
    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ({ message: 'Check Your Email Id or password' }),
    });
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));

    expect(fetchSpy).toHaveBeenCalledWith(
      'http://localhost:5000/user_login',
      expect.objectContaining({
        method: 'post',
        body: JSON.stringify({ email: 'a@b.com', pwd: 'secret1' }),
        headers: { 'Content-Type': 'application/json' },
      })
    );
    expect(await screen.findByText('Check Your Email Id or password')).toBeInTheDocument();
  });

  it('stores the admin session and sends admins to service types', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ({ admin_id: 1 }),
    });
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(await screen.findByRole('heading', { name: 'Types' })).toBeInTheDocument();
    expect(localStorage.getItem('adminemail')).toBe('a@b.com');
  });

  it('says so when the server is unreachable', async () => {
    jest.spyOn(global, 'fetch').mockRejectedValue(new Error('down'));
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not reach the server.');
  });
});
