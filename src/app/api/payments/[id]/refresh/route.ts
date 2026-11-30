import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import {
  forwardPaymentsResponse,
  paymentsUnavailable,
  resolvePaymentsUpstream
} from '../../upstream';

const NUMERIC = /^\d+$/;

/**
 * Vuelve a consultar en la pasarela el estado de un pago de la ciudad actual
 * y devuelve el pago actualizado.
 */
export async function POST(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const upstream = await resolvePaymentsUpstream();
  if (!upstream.ok) return upstream.response;

  const { id } = await params;
  if (!NUMERIC.test(id)) {
    return NextResponse.json({ message: 'Invalid payment id' }, { status: 400 });
  }

  try {
    const response = await fetch(`${upstream.baseUrl}/refresh/${upstream.city}/${id}`, {
      method: 'POST',
      cache: 'no-store'
    });
    return await forwardPaymentsResponse(response);
  } catch {
    return paymentsUnavailable();
  }
}
