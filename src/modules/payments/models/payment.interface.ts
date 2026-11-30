/** Estado normalizado de un pago (blitz-payments guarda APROBADA / RECHAZADA / PENDIENTE o null). */
export type PaymentStatus = 'approved' | 'rejected' | 'pending';

/** Motivo por el que blitz-payments no consultó la pasarela al refrescar. */
export type PaymentRefreshSkipReason = 'final' | 'unsupported' | 'superseded' | 'missing_reference';

export interface Payment {
  id: number;
  /** Número de factura / liquidación pagada. */
  bill: string;
  /** Valor en pesos. */
  value: number;
  /** Código único de seguimiento que devuelve la pasarela; null si aún no hay respuesta. */
  cus: string | null;
  status: PaymentStatus;
  /** `kind` de la fila de cities (predial, ind, serviciospublicos...). */
  kind: string;
  /** Pasarela de la fila de cities (wompi, zona_pagos, 101...). */
  provider: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentsPage {
  data: Payment[];
  total: number;
  page: number;
  size: number;
}

export interface PaymentsSearchParams {
  page: number;
  size: number;
  /** Sin kind trae los pagos de todos los kinds de la ciudad. */
  kind?: string;
}

export interface PaymentRefreshResult {
  payment: Payment;
  /** true si se consultó la pasarela. */
  refreshed: boolean;
  /** true si la consulta cambió el estado guardado. */
  changed: boolean;
  reason?: PaymentRefreshSkipReason;
}
