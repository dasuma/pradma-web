import { getActiveLocale } from '@/i18n/getDictionary';
import { PaymentList } from '@modules/payments';

// El título lo pone el PageHeader del shell; la page solo monta el listado.
const PaymentsPage = async () => {
  const locale = await getActiveLocale();

  return <PaymentList locale={locale} />;
};

export default PaymentsPage;
