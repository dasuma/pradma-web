import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getServerEnv } from '@/config/env';
import { SESSION_TOKEN_COOKIE } from '@/auth/sessionCookies';

const SERVICE_PATH = '/ms/blitz-payments/payment';

type Upstream = { ok: true; baseUrl: string; city: string } | { ok: false; response: NextResponse };

/**
 * Resuelve el destino en blitz-payments para la ciudad de este despliegue.
 *
 * La ciudad sale de `CITY_NAME` (server), nunca del browser: así un usuario
 * solo puede ver pagos de las filas de `cities` de su propia ciudad.
 * blitz-payments no tiene auth propia, por eso exigimos sesión acá.
 */
export const resolvePaymentsUpstream = async (): Promise<Upstream> => {
  const session = (await cookies()).get(SESSION_TOKEN_COOKIE)?.value;
  if (!session) {
    return { ok: false, response: NextResponse.json({ message: 'Unauthorized' }, { status: 401 }) };
  }

  const { PAYMENTS_URL, CITY_NAME } = getServerEnv();
  if (!PAYMENTS_URL) {
    return {
      ok: false,
      response: NextResponse.json({ message: 'PAYMENTS_URL is not configured' }, { status: 503 })
    };
  }

  return {
    ok: true,
    baseUrl: `${PAYMENTS_URL.replace(/\/$/, '')}${SERVICE_PATH}`,
    city: encodeURIComponent(CITY_NAME.toLowerCase())
  };
};

/** Reenvía la respuesta JSON de blitz-payments conservando el status. */
export const forwardPaymentsResponse = async (upstream: Response): Promise<NextResponse> => {
  const body: unknown = await upstream.json().catch(() => ({ message: upstream.statusText }));
  // Un 401/403 del servicio no es una sesión inválida del usuario: lo
  // devolvemos como 502 para que el http_client no cierre la sesión.
  const status = upstream.status === 401 || upstream.status === 403 ? 502 : upstream.status;
  return NextResponse.json(body, { status });
};

export const paymentsUnavailable = (): NextResponse =>
  NextResponse.json({ message: 'Payments service unavailable' }, { status: 502 });
