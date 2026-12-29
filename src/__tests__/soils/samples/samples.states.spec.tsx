import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ToastContainer } from 'react-toastify';
import useAuth from '@/contexts/auth';
import { useRouter } from 'next/router';
import samplesService from '@/services/soils/soils-samples.service';
import Samples from '@/pages/soils/samples';
import '@/i18n';

jest.mock('next/router', () => ({ useRouter: jest.fn() }));
jest.mock('@/services/soils/soils-samples.service');
jest.mock('@/contexts/auth');

const user = { _id: 'user123' };
const samples = Array.from({ length: 12 }, (_, index) => ({
  _id: `s${index}`,
  name: `Amostra ${String(index).padStart(2, '0')}`,
  type: 'inorganicSoil',
  createdAt: new Date(2026, 0, 28 - index).toISOString(),
}));

const search = (term: string) => {
  const input = screen.getByRole('textbox');
  fireEvent.change(input, { target: { value: term } });
  fireEvent.keyDown(input, { key: 'Enter' });
};

describe('Soil samples page states', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    (useRouter as jest.Mock).mockReturnValue({ pathname: '/soils/samples', push: jest.fn() });
    (useAuth as jest.Mock).mockReturnValue({ user });
    (samplesService.getSamplesByUserId as jest.Mock).mockResolvedValue({ data: samples });
  });

  afterEach(() => jest.restoreAllMocks());

  it('should show the empty state when there are no samples', async () => {
    (samplesService.getSamplesByUserId as jest.Mock).mockResolvedValue({ data: [] });
    render(<Samples />);

    expect(await screen.findByText('Nenhum registro ainda')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('should show an error instead of loading forever and recover on retry', async () => {
    (samplesService.getSamplesByUserId as jest.Mock).mockRejectedValueOnce(new Error('offline'));
    render(<Samples />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar os registros');
    fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));

    expect(await screen.findByText('Amostra 00')).toBeInTheDocument();
  });

  it('should return to the first page when searching from another page', async () => {
    render(<Samples />);
    await screen.findByText('Amostra 00');

    fireEvent.click(screen.getByRole('button', { name: /page 2/i }));
    expect(screen.getByText('Amostra 11')).toBeInTheDocument();

    search('amostra 03');
    expect(screen.getByText('Amostra 03')).toBeInTheDocument();

    search('inexistente');
    expect(screen.getByText('Nenhum resultado encontrado')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Limpar busca' }));
    expect(screen.getByText('Amostra 00')).toBeInTheDocument();
  });

  it('should report a failed deletion as an error and keep the sample', async () => {
    (samplesService.deleteSample as jest.Mock).mockRejectedValue(new Error('offline'));
    render(
      <>
        <ToastContainer />
        <Samples />
      </>
    );
    await screen.findByText('Amostra 00');

    fireEvent.click(screen.getByTestId('delete-s0'));
    fireEvent.click(await screen.findByTestId('confirm-delete-s0'));

    expect(await screen.findByText('Erro ao excluir Amostra 00.')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Amostra 00')).toBeInTheDocument());
  });
});
