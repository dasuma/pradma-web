import { act, renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import QueryKeys from '@data/core/QueryKeys';
import type { PaymentsPage } from '../../models/payment.interface';
import { useSearchPayments } from './searchPayments';
import { useRefreshPayment } from './refreshPayment';

jest.mock('@/http_client', () => ({
  doFetch: jest.fn()
}));

const { doFetch } = jest.requireMock('@/http_client') as { doFetch: jest.Mock };

const createClient = () => new QueryClient({ defaultOptions: { queries: { retry: false } } });

const createWrapper = (client: QueryClient) => {
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  Wrapper.displayName = 'TestQueryClientWrapper';
  return Wrapper;
};

const rawPayment = {
  id: 7,
  bill: '1001',
  value: 50000,
  cus: null,
  created_at: '2026-11-20T15:04:05Z',
  updated_at: '2026-11-20T15:04:05Z',
  status: null,
  tax_type: 2,
  notification: null,
  request_id: 1795000000,
  legacy_upload: null,
  kind: 'ind',
  provider: 'wompi'
};

describe('useSearchPayments', () => {
  beforeEach(() => doFetch.mockReset());

  it('calls the payments route with page, size and kind', async () => {
    doFetch.mockResolvedValueOnce({
      data: [rawPayment],
      pagination: { total: 1, page: 2, size: 10 }
    });

    const { result } = renderHook(() => useSearchPayments({ page: 2, size: 10, kind: 'ind' }), {
      wrapper: createWrapper(createClient())
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(doFetch).toHaveBeenCalledWith({
      endpoint: expect.objectContaining({ url: '/api/payments', method: 'GET' }),
      value: '?page=2&size=10&kind=ind',
      baseUrl: false
    });
    expect(result.current.data?.total).toBe(1);
    expect(result.current.data?.data[0]?.status).toBe('pending');
  });

  it('returns every kind when no kind is given', async () => {
    doFetch.mockResolvedValueOnce({ data: [], pagination: { total: 0, page: 1, size: 10 } });

    const { result } = renderHook(() => useSearchPayments({ page: 1, size: 10 }), {
      wrapper: createWrapper(createClient())
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(doFetch).toHaveBeenCalledWith(expect.objectContaining({ value: '?page=1&size=10' }));
  });
});

describe('useRefreshPayment', () => {
  beforeEach(() => doFetch.mockReset());

  it('calls the refresh route and updates the cached row', async () => {
    const client = createClient();
    const params = { page: 1, size: 10 };
    const cached: PaymentsPage = {
      data: [
        {
          id: 7,
          bill: '1001',
          value: 50000,
          cus: null,
          status: 'pending',
          kind: 'ind',
          provider: 'wompi',
          createdAt: '2026-11-20T15:04:05Z',
          updatedAt: '2026-11-20T15:04:05Z'
        }
      ],
      total: 1,
      page: 1,
      size: 10
    };
    client.setQueryData([QueryKeys.PAYMENTS_SEARCH, params], cached);
    doFetch.mockResolvedValueOnce({
      payment: { ...rawPayment, status: 'APROBADA', cus: 'tx-1' },
      refreshed: true,
      changed: true
    });

    const { result } = renderHook(() => useRefreshPayment(), { wrapper: createWrapper(client) });

    await act(async () => {
      await result.current.mutateAsync(7);
    });

    expect(doFetch).toHaveBeenCalledWith({
      endpoint: expect.objectContaining({ url: '/api/payments', method: 'POST' }),
      value: '/7/refresh',
      baseUrl: false
    });
    const updated = client.getQueryData<PaymentsPage>([QueryKeys.PAYMENTS_SEARCH, params]);
    expect(updated?.data[0]).toEqual(expect.objectContaining({ status: 'approved', cus: 'tx-1' }));
  });
});
