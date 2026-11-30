import { useQuery } from '@tanstack/react-query';
import { doFetch } from '@/http_client';
import QueryKeys from '@data/core/QueryKeys';
import { endpointsPayments } from '../endpoints';
import type { PaymentsPage, PaymentsSearchParams } from '../../models/payment.interface';
import type { PaymentListResponse } from '../../types/payment.responses';
import { adaptPaymentsPage } from './adapter';

const searchPayments = async (params: PaymentsSearchParams): Promise<PaymentsPage> => {
  const query = new URLSearchParams({ page: String(params.page), size: String(params.size) });
  if (params.kind) query.set('kind', params.kind);

  const raw = await doFetch<void, PaymentListResponse>({
    endpoint: endpointsPayments.searchPayments,
    value: `?${query.toString()}`,
    baseUrl: false
  });
  return adaptPaymentsPage(raw);
};

export const useSearchPayments = (params: PaymentsSearchParams) =>
  useQuery({
    queryKey: [QueryKeys.PAYMENTS_SEARCH, params],
    queryFn: () => searchPayments(params),
    placeholderData: previous => previous
  });
