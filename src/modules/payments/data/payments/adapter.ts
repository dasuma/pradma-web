import type {
  Payment,
  PaymentRefreshResult,
  PaymentRefreshSkipReason,
  PaymentStatus,
  PaymentsPage
} from '../../models/payment.interface';
import type {
  PaymentListResponse,
  PaymentRefreshResponse,
  PaymentResponse
} from '../../types/payment.responses';

const STATUS_MAP: Record<string, PaymentStatus> = {
  APROBADA: 'approved',
  RECHAZADA: 'rejected',
  PENDIENTE: 'pending'
};

const SKIP_REASONS: readonly string[] = ['final', 'unsupported', 'superseded', 'missing_reference'];

// Sin estado (null) el pago todavía no tiene respuesta de la pasarela: pendiente.
export const adaptPaymentStatus = (raw: string | null): PaymentStatus =>
  (raw ? STATUS_MAP[raw.toUpperCase()] : undefined) ?? 'pending';

export const adaptPayment = (raw: PaymentResponse): Payment => ({
  id: raw.id,
  bill: raw.bill,
  value: raw.value,
  cus: raw.cus,
  status: adaptPaymentStatus(raw.status),
  kind: raw.kind,
  provider: raw.provider,
  createdAt: raw.created_at,
  updatedAt: raw.updated_at
});

export const adaptPaymentsPage = (raw: PaymentListResponse): PaymentsPage => ({
  data: raw.data.map(adaptPayment),
  total: raw.pagination.total,
  page: raw.pagination.page,
  size: raw.pagination.size
});

export const adaptPaymentRefresh = (raw: PaymentRefreshResponse): PaymentRefreshResult => ({
  payment: adaptPayment(raw.payment),
  refreshed: raw.refreshed,
  changed: raw.changed,
  reason:
    raw.reason && SKIP_REASONS.includes(raw.reason)
      ? (raw.reason as PaymentRefreshSkipReason)
      : undefined
});
