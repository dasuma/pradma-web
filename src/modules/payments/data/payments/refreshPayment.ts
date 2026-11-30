import { useMutation, useQueryClient } from '@tanstack/react-query';
import { doFetch } from '@/http_client';
import QueryKeys from '@data/core/QueryKeys';
import { endpointsPayments } from '../endpoints';
import type { PaymentRefreshResult, PaymentsPage } from '../../models/payment.interface';
import type { PaymentRefreshResponse } from '../../types/payment.responses';
import { adaptPaymentRefresh } from './adapter';

const refreshPayment = async (id: number): Promise<PaymentRefreshResult> => {
  const raw = await doFetch<void, PaymentRefreshResponse>({
    endpoint: endpointsPayments.refreshPayment,
    value: `/${id}/refresh`,
    baseUrl: false
  });
  return adaptPaymentRefresh(raw);
};

export const useRefreshPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: refreshPayment,
    // La respuesta trae el pago ya actualizado: lo reemplazamos en las páginas
    // cacheadas en vez de refetchear (la fila no cambia de posición).
    onSuccess: result => {
      queryClient.setQueriesData<PaymentsPage>(
        { queryKey: [QueryKeys.PAYMENTS_SEARCH] },
        previous =>
          previous && {
            ...previous,
            data: previous.data.map(payment =>
              payment.id === result.payment.id ? result.payment : payment
            )
          }
      );
    }
  });
};
