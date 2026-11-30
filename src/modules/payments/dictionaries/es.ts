export const paymentsDictEs = {
  empty: 'No hay pagos para mostrar.',
  emptyHint: 'Los pagos en línea de la ciudad van a aparecer acá.',
  emptyFiltered: 'No hay pagos de este tipo.',
  errorTitle: 'No se pudo cargar la información',
  errorLoading: 'No se pudieron cargar los pagos.',
  retry: 'Reintentar',
  rangeLabel: '{from}–{to} de {total}',
  prevPage: 'Página anterior',
  nextPage: 'Página siguiente',
  noValue: '—',
  columns: {
    bill: 'Factura',
    kind: 'Tipo',
    provider: 'Pasarela',
    value: 'Valor',
    status: 'Estado',
    cus: 'CUS',
    createdAt: 'Creado',
    updatedAt: 'Actualizado',
    actions: 'Acciones'
  },
  filters: {
    label: 'Tipo de impuesto',
    all: 'Todos'
  },
  kinds: {
    predial: 'Predial',
    ind: 'Industria y comercio',
    serviciospublicos: 'Servicios públicos'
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
    approved: 'Aprobado',
    rejected: 'Rechazado',
    pending: 'Pendiente'
  },
  refresh: {
    action: 'Consultar estado',
    loading: 'Consultando...',
    ariaLabel: 'Consultar el estado del pago de la factura {bill}',
    updated: 'Estado actualizado: {status}.',
    unchanged: 'Sin cambios: el pago sigue {status}.',
    error: 'No se pudo consultar el pago en la pasarela. Intentá de nuevo.',
    skipped: {
      final: 'Este pago ya está aprobado; es su estado definitivo.',
      unsupported: 'La pasarela de este pago no permite consultar el estado.',
      superseded: 'Hay un intento de pago más reciente para esta factura. Consultá ese.',
      missing_reference: 'El pago no tiene referencia en la pasarela para consultarlo.',
      unknown: 'No se consultó la pasarela para este pago.'
    }
  }
};

export type PaymentsDictionary = typeof paymentsDictEs;
