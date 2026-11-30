import { StatusBadge } from '@dasuma/pradma-ui';
import type { PaymentStatus } from '../../models/payment.interface';

type BadgeStatus = 'completed' | 'pending' | 'failed';

const STATUS_MAP: Record<PaymentStatus, BadgeStatus> = {
  approved: 'completed',
  pending: 'pending',
  rejected: 'failed'
};

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
  /** Texto ya traducido (dict.status[status]). */
  label: string;
  className?: string;
}

// Estado de proceso → StatusBadge del DS, con Dot por la densidad de la tabla.
export const PaymentStatusBadge = ({ status, label, className }: PaymentStatusBadgeProps) => {
  const mapped = STATUS_MAP[status];
  return (
    <StatusBadge.Root status={mapped} className={className}>
      <StatusBadge.Dot status={mapped} />
      {label}
    </StatusBadge.Root>
  );
};
