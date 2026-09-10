import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '../components/Toast';
import AdminEditType from './AdminEditType';

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/admin_edit_type/1']}>
      <ToastProvider>
        <Routes>
          <Route path="/admin_edit_type/:tid" element={<AdminEditType />} />
          <Route path="/admin_view_type" element={<h1>Types</h1>} />
        </Routes>
      </ToastProvider>
    </MemoryRouter>
  );

describe('AdminEditType', () => {
  afterEach(() => jest.restoreAllMocks());

  it('prefills the form from the API', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ({ service_type: 'Oil service', description: 'Fresh oil', price: '2400' }),
    });
    renderPage();
    expect(await screen.findByDisplayValue('Oil service')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Fresh oil')).toBeInTheDocument();
  });

  it('posts the update and returns to the list', async () => {
    const fetchSpy = jest
      .spyOn(global, 'fetch')
      .mockResolvedValueOnce({
        json: async () => ({ service_type: 'Oil service', description: 'Fresh oil', price: '2400' }),
      })
      .mockResolvedValue({ json: async () => ({ acknowledged: true, modifiedCount: 1 }) });
    renderPage();
    await screen.findByDisplayValue('Oil service');
    fireEvent.click(screen.getByRole('button', { name: 'Update' }));

    expect(fetchSpy).toHaveBeenCalledWith(
      'http://localhost:5000/update_type/1',
      expect.objectContaining({ method: 'post' })
    );
    expect(await screen.findByRole('heading', { name: 'Types' })).toBeInTheDocument();
    expect(await screen.findByText('Service type updated')).toBeInTheDocument();
  });
});
