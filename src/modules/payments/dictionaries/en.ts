import type { PaymentsDictionary } from './es';

export const paymentsDictEn: PaymentsDictionary = {
  empty: 'There are no payments to show.',
  emptyHint: 'Online payments of the city will show up here.',
  emptyFiltered: 'There are no payments of this type.',
  errorTitle: 'Could not load the information',
  errorLoading: 'Could not load the payments.',
  retry: 'Retry',
  rangeLabel: '{from}–{to} of {total}',
  prevPage: 'Previous page',
  nextPage: 'Next page',
  noValue: '—',
  columns: {
    bill: 'Bill',
    kind: 'Type',
    provider: 'Gateway',
    value: 'Amount',
    status: 'Status',
    cus: 'CUS',
    createdAt: 'Created',
    updatedAt: 'Updated',
    actions: 'Actions'
  },
  filters: {
    label: 'Tax type',
    all: 'All'
  },
  kinds: {
    predial: 'Property tax',
    ind: 'Industry and commerce',
    serviciospublicos: 'Public services'
  },
  providers: {
    '101': '101',
    zona_pagos: 'ZonaPagos',
    nexura: 'Nexura',
    wompi: 'Wompi',
    nuvei: 'Nuvei',
    aval_pay: 'AvalPay'
  },
  status: {
    approved: 'Approved',
    rejected: 'Rejected',
    pending: 'Pending'
  },
  refresh: {
    action: 'Check status',
    loading: 'Checking...',
    ariaLabel: 'Check the payment status of bill {bill}',
    updated: 'Status updated: {status}.',
    unchanged: 'No changes: the payment is still {status}.',
    error: 'Could not check the payment with the gateway. Try again.',
    skipped: {
      final: 'This payment is already approved; that is its final status.',
      unsupported: "This payment's gateway does not support status checks.",
      superseded: 'There is a more recent payment attempt for this bill. Check that one.',
      missing_reference: 'The payment has no gateway reference to check it with.',
      unknown: 'The gateway was not queried for this payment.'
    }
  }
};
