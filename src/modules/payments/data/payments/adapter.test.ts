import {
  adaptPayment,
  adaptPaymentRefresh,
  adaptPaymentStatus,
  adaptPaymentsPage
} from './adapter';
import type { PaymentResponse } from '../../types/payment.responses';

const rawPayment: PaymentResponse = {
  id: 7,
  bill: '491358996050033',
  value: 109806,
  cus: null,
  created_at: '2026-11-20T15:04:05Z',
  updated_at: '2026-11-20T15:10:00Z',
  status: null,
  tax_type: 2,
  notification: null,
  request_id: 1795000000,
  legacy_upload: null,
  kind: 'ind',
  provider: 'wompi'
};

describe('adaptPaymentStatus', () => {
  it('returns approved when the status is APROBADA', () => {
    expect(adaptPaymentStatus('APROBADA')).toBe('approved');
  });

  it('returns rejected when the status is RECHAZADA', () => {
    expect(adaptPaymentStatus('RECHAZADA')).toBe('rejected');
  });

  it('returns pending when the status is null or unknown', () => {
    expect(adaptPaymentStatus(null)).toBe('pending');
    expect(adaptPaymentStatus('PENDIENTE')).toBe('pending');
    expect(adaptPaymentStatus('something else')).toBe('pending');
  });
});

describe('adaptPayment', () => {
  it('returns the camelCase model with the city kind and provider', () => {
    expect(adaptPayment(rawPayment)).toEqual({
      id: 7,
      bill: '491358996050033',
      value: 109806,
      cus: null,
      status: 'pending',
      kind: 'ind',
      provider: 'wompi',
      createdAt: '2026-11-20T15:04:05Z',
      updatedAt: '2026-11-20T15:10:00Z'
    });
  });
});

describe('adaptPaymentsPage', () => {
  it('returns the flattened pagination', () => {
    const page = adaptPaymentsPage({
      data: [rawPayment],
      pagination: { total: 42, page: 3, size: 10 }
    });

    expect(page.total).toBe(42);
    expect(page.page).toBe(3);
    expect(page.size).toBe(10);
    expect(page.data).toHaveLength(1);
  });
});

describe('adaptPaymentRefresh', () => {
  it('returns the updated payment when the gateway was queried', () => {
    const result = adaptPaymentRefresh({
      payment: { ...rawPayment, status: 'APROBADA', cus: 'abc-123' },
      refreshed: true,
      changed: true,
      gateway_message: 'APROBADA'
    });

    expect(result).toEqual({
      payment: expect.objectContaining({ status: 'approved', cus: 'abc-123' }),
      refreshed: true,
      changed: true,
      reason: undefined
    });
  });

  it('returns the skip reason when the gateway was not queried', () => {
    const result = adaptPaymentRefresh({
      payment: rawPayment,
      refreshed: false,
      changed: false,
      reason: 'unsupported'
    });

    expect(result.reason).toBe('unsupported');
  });

  it('handles an unknown skip reason correctly', () => {
    const result = adaptPaymentRefresh({
      payment: rawPayment,
      refreshed: false,
      changed: false,
      reason: 'brand_new_reason'
    });

    expect(result.reason).toBeUndefined();
  });
});
