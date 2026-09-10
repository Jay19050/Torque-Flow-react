import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '../components/Toast';
import AdminViewType from './AdminViewType';

const TYPES = [
  { type_id: 1, service_type: 'Oil service', description: 'Fresh oil', price: '2400' },
];

const renderPage = () =>
  render(
    <MemoryRouter>
      <ToastProvider>
        <AdminViewType />
      </ToastProvider>
    </MemoryRouter>
  );

describe('AdminViewType', () => {
  afterEach(() => jest.restoreAllMocks());

  it('lists service types from the API', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({ json: async () => TYPES });
    renderPage();
    expect(await screen.findByText('Oil service')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Service types' })).toBeInTheDocument();
  });

  it('shows the empty state with no types', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({ json: async () => [] });
    renderPage();
    expect(await screen.findByText('No service types yet')).toBeInTheDocument();
  });

  it('deletes through the confirm dialog', async () => {
    const fetchSpy = jest
      .spyOn(global, 'fetch')
      .mockResolvedValueOnce({ json: async () => TYPES })
      .mockResolvedValueOnce({ json: async () => ({ deletedCount: 1 }) })
      .mockResolvedValue({ json: async () => [] });
    renderPage();
    await screen.findByText('Oil service');

    const row = screen.getByText('Oil service').closest('tr');
    fireEvent.click(within(row).getByRole('button', { name: 'Delete' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete' }));
    expect(fetchSpy).toHaveBeenCalledWith(
      'http://localhost:5000/delete_type/1',
      expect.objectContaining({ method: 'Delete' })
    );
    expect(await screen.findByText('Service type deleted')).toBeInTheDocument();
    expect(await screen.findByText('No service types yet')).toBeInTheDocument();
  });
});
