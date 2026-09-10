import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Register from './Register';

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/registration']}>
      <Routes>
        <Route path="/registration" element={<Register />} />
        <Route path="/login" element={<h1>Log in</h1>} />
      </Routes>
    </MemoryRouter>
  );

const fillValid = () => {
  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Meera Shah' } });
  fireEvent.change(screen.getByLabelText('Address'), { target: { value: '12 CG Road' } });
  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Ahmedabad' } });
  fireEvent.change(screen.getByLabelText('Mobile number'), { target: { value: '9825041188' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'meera@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret1' } });
};

describe('Register', () => {
  afterEach(() => jest.restoreAllMocks());

  it('labels every field', () => {
    renderPage();
    ['Full name', 'Address', 'City', 'Mobile number', 'Email', 'Password'].forEach((label) => {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    });
  });

  it('validates empty fields before posting', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your mobile number.')).toBeInTheDocument();
  });

  it('rejects a short mobile number', () => {
    renderPage();
    fillValid();
    fireEvent.change(screen.getByLabelText('Mobile number'), { target: { value: '123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));
    expect(screen.getByText('Mobile number must be 10 digits.')).toBeInTheDocument();
  });

  it('posts to the registration endpoint', async () => {
    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ({ message: 'Email Id Already Exists' }),
    });
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    expect(fetchSpy).toHaveBeenCalledWith(
      'http://localhost:5000/user_regis',
      expect.objectContaining({
        method: 'post',
        body: JSON.stringify({
          name: 'Meera Shah',
          add: '12 CG Road',
          city: 'Ahmedabad',
          mno: '9825041188',
          email: 'meera@example.com',
          pwd: 'secret1',
        }),
        headers: { 'Content-Type': 'application/json' },
      })
    );
    expect(await screen.findByText('Email Id Already Exists')).toBeInTheDocument();
  });

  it('sends a new account to login', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ({ user_name: 'Meera Shah' }),
    });
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));
    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument();
  });
});
