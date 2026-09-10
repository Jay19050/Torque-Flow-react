import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '../components/Toast';
import AdminAddType from './AdminAddType';

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/admin_add_type']}>
      <ToastProvider>
        <Routes>
          <Route path="/admin_add_type" element={<AdminAddType />} />
          <Route path="/admin_view_type" element={<h1>Types</h1>} />
        </Routes>
      </ToastProvider>
    </MemoryRouter>
  );

const fillValid = () => {
  fireEvent.change(screen.getByLabelText('Service type'), { target: { value: 'Oil service' } });
  fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Fresh oil' } });
  fireEvent.change(screen.getByLabelText('Price'), { target: { value: '2400' } });
};

describe('AdminAddType', () => {
  afterEach(() => jest.restoreAllMocks());

  it('validates empty fields before posting', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByText('Please Enter Service type')).toBeInTheDocument();
    expect(screen.getByText('Please Enter Price')).toBeInTheDocument();
  });

  it('posts the new type and returns to the list', async () => {
    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ({ service_type: 'Oil service' }),
    });
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(fetchSpy).toHaveBeenCalledWith(
      'http://localhost:5000/add_type',
      expect.objectContaining({
        method: 'post',
        body: JSON.stringify({ type: 'Oil service', desc: 'Fresh oil', price: '2400' }),
      })
    );
    expect(await screen.findByRole('heading', { name: 'Types' })).toBeInTheDocument();
    expect(await screen.findByText('Service type saved')).toBeInTheDocument();
  });
});
