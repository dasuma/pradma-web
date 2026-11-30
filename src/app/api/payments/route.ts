import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { forwardPaymentsResponse, paymentsUnavailable, resolvePaymentsUpstream } from './upstream';

const NUMERIC = /^\d+$/;
const KIND = /^[a-z_]+$/;

/**
 * Lista paginada de pagos de la ciudad actual.
 * Query: `page`, `size`, `kind` (opcional; sin él trae todos los kinds).
 */
export async function GET(request: NextRequest) {
  const upstream = await resolvePaymentsUpstream();
  if (!upstream.ok) return upstream.response;

  const incoming = request.nextUrl.searchParams;
  const page = incoming.get('page') ?? '1';
  const size = incoming.get('size') ?? '10';
  const kind = incoming.get('kind');
  if (!NUMERIC.test(page) || !NUMERIC.test(size) || (kind !== null && !KIND.test(kind))) {
    return NextResponse.json({ message: 'Invalid query' }, { status: 400 });
  }

  const query = new URLSearchParams({ page, size });
  if (kind) query.set('kind', kind);

  try {
    const response = await fetch(`${upstream.baseUrl}/list/${upstream.city}?${query.toString()}`, {
      cache: 'no-store'
    });
    return await forwardPaymentsResponse(response);
  } catch {
    return paymentsUnavailable();
  }
}
