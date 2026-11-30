export interface PaymentResponse {
  id: number;
  bill: string;
  value: number;
  cus: string | null;
  created_at: string;
  updated_at: string;
  status: string | null;
  tax_type: number;
  notification: boolean | null;
  request_id: number | null;
  legacy_upload: boolean | null;
  kind: string;
  provider: string;
}

export interface PaymentListResponse {
  data: PaymentResponse[];
  pagination: {
    total: number;
    page: number;
    size: number;
  };
}

export interface PaymentRefreshResponse {
  payment: PaymentResponse;
  refreshed: boolean;
  changed: boolean;
  reason?: string;
  gateway_message?: string;
}
