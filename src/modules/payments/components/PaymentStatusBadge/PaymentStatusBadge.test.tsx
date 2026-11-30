import { render, screen } from '@testing-library/react';
import { PaymentStatusBadge } from './index';

jest.mock('@dasuma/pradma-ui', () => ({
  StatusBadge: {
    Root: ({ children, status }: { children: React.ReactNode; status: string }) => (
      <span data-testid="badge" data-status={status}>
        {children}
      </span>
    ),
    Dot: () => <span data-testid="dot" />
  }
}));

describe('PaymentStatusBadge', () => {
  it('returns the completed badge when the payment is approved', () => {
    render(<PaymentStatusBadge status="approved" label="Aprobado" />);
    expect(screen.getByTestId('badge')).toHaveAttribute('data-status', 'completed');
    expect(screen.getByTestId('badge')).toHaveTextContent('Aprobado');
  });

  it('returns the failed badge when the payment is rejected', () => {
    render(<PaymentStatusBadge status="rejected" label="Rechazado" />);
    expect(screen.getByTestId('badge')).toHaveAttribute('data-status', 'failed');
  });

  it('returns the pending badge when the payment is pending', () => {
    render(<PaymentStatusBadge status="pending" label="Pendiente" />);
    expect(screen.getByTestId('badge')).toHaveAttribute('data-status', 'pending');
  });
});
