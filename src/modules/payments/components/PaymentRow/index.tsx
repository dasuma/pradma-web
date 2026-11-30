'use client';

import { Button, Table, toast } from '@dasuma/pradma-ui';
import { RiRefreshLine } from '@dasuma/pradma-ui/icons';
import { formatCurrency, formatDate, interpolate } from '@/utils/format';
import { useRefreshPayment } from '../../data';
import type { PaymentsDictionary } from '../../dictionaries';
import type { Payment, PaymentRefreshResult } from '../../models/payment.interface';
import { PaymentStatusBadge } from '../PaymentStatusBadge';

interface PaymentRowProps {
  payment: Payment;
  dict: PaymentsDictionary;
  /** Locale BCP-47 para fechas y moneda. */
  intlLocale: string;
}

const DATE_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
};

const labelOf = (labels: Record<string, string>, key: string): string => labels[key] ?? key;

// Fila de la tabla de pagos. Es dueña de su mutation para que cada fila tenga
// su propio estado de carga al consultar la pasarela.
export const PaymentRow = ({ payment, dict, intlLocale }: PaymentRowProps) => {
  const { mutate, isPending } = useRefreshPayment();
  const d = dict.refresh;

  const notify = (result: PaymentRefreshResult) => {
    if (!result.refreshed) {
      toast.warning(d.skipped[result.reason ?? 'unknown']);
      return;
    }
    const status = dict.status[result.payment.status];
    toast.success(interpolate(result.changed ? d.updated : d.unchanged, { status }));
  };

  const handleRefresh = () => {
    mutate(payment.id, { onSuccess: notify, onError: () => toast.error(d.error) });
  };

  return (
    <Table.Row>
      <Table.Cell className="text-text-strong-950 font-medium tabular-nums">
        {payment.bill}
      </Table.Cell>
      <Table.Cell className="text-text-sub-600">{labelOf(dict.kinds, payment.kind)}</Table.Cell>
      <Table.Cell className="text-text-sub-600">
        {labelOf(dict.providers, payment.provider)}
      </Table.Cell>
      <Table.Cell>
        <PaymentStatusBadge status={payment.status} label={dict.status[payment.status]} />
      </Table.Cell>
      <Table.Cell className="text-text-sub-600 tabular-nums">
        {payment.cus ?? dict.noValue}
      </Table.Cell>
      <Table.Cell className="text-text-sub-600 tabular-nums">
        {formatDate(payment.createdAt, intlLocale, DATE_TIME_OPTIONS)}
      </Table.Cell>
      <Table.Cell className="text-text-sub-600 tabular-nums">
        {formatDate(payment.updatedAt, intlLocale, DATE_TIME_OPTIONS)}
      </Table.Cell>
      <Table.Cell className="text-text-strong-950 text-right font-medium tabular-nums">
        {formatCurrency(payment.value, 'COP', intlLocale)}
      </Table.Cell>
      <Table.Cell className="text-right">
        {/* Un pago aprobado es definitivo: blitz-payments no lo vuelve a consultar. */}
        {payment.status === 'approved' ? null : (
          // [R7] acción secundaria en fila: Button basic
          <Button.Root
            variant="basic"
            size="xsmall"
            disabled={isPending}
            onClick={handleRefresh}
            aria-label={interpolate(d.ariaLabel, { bill: payment.bill })}
          >
            <Button.Icon as={RiRefreshLine} className={isPending ? 'animate-spin' : undefined} />
            {isPending ? d.loading : d.action}
          </Button.Root>
        )}
      </Table.Cell>
    </Table.Row>
  );
};
