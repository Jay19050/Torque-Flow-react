import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '../components/Toast';
import AdminAddCenter from './AdminAddCenter';

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/admin_manage_service_center']}>
      <ToastProvider>
        <Routes>
          <Route path="/admin_manage_service_center" element={<AdminAddCenter />} />
          <Route path="/admin_view_center" element={<h1>Centres</h1>} />
        </Routes>
      </ToastProvider>
    </MemoryRouter>
  );

const fillValid = () => {
  fireEvent.change(screen.getByLabelText('Centre name'), { target: { value: 'Apex Motor Works' } });
  fireEvent.change(screen.getByLabelText('Address'), { target: { value: '12 GIDC' } });
  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Ahmedabad' } });
  fireEvent.change(screen.getByLabelText('Mobile no'), { target: { value: '9825041188' } });
  fireEvent.change(screen.getByLabelText('Email id'), { target: { value: 'apex@torqueflow.in' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret1' } });
};

describe('AdminAddCenter', () => {
  afterEach(() => jest.restoreAllMocks());

  it('validates empty fields before posting', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByText("Please Enter Service Center's Name")).toBeInTheDocument();
  });

  it('posts the new centre and returns to the list', async () => {
    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ({ center_name: 'Apex Motor Works' }),
    });
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(fetchSpy).toHaveBeenCalledWith(
      'http://localhost:5000/service_center_regis',
      expect.objectContaining({
        method: 'post',
        body: JSON.stringify({
          name: 'Apex Motor Works',
          add: '12 GIDC',
          city: 'Ahmedabad',
          mno: '9825041188',
          email: 'apex@torqueflow.in',
          pwd: 'secret1',
        }),
      })
    );
    expect(await screen.findByRole('heading', { name: 'Centres' })).toBeInTheDocument();
    expect(await screen.findByText('Service centre saved')).toBeInTheDocument();
  });
});
