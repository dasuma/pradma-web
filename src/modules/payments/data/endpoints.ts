import type { IHttpClient } from '@/http_client';

// Rutas del propio Next (no del backend ms-pradma): el server agrega la
// ciudad y habla con blitz-payments. Se llaman con `baseUrl: false`.
const base = '/api/payments';

export const endpointsPayments = {
  searchPayments: {
    url: base,
    method: 'GET',
    requiresAuthorization: false,
    isMocked: false,
    urlMock: ''
  },
  refreshPayment: {
    url: base,
    method: 'POST',
    requiresAuthorization: false,
    isMocked: false,
    urlMock: ''
  }
} satisfies Record<string, IHttpClient>;
