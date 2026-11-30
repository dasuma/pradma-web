import type { Locale } from '@/i18n/config';
import { paymentsDictEs, type PaymentsDictionary } from './es';
import { paymentsDictEn } from './en';

const dicts: Record<Locale, PaymentsDictionary> = {
  es: paymentsDictEs,
  en: paymentsDictEn
};

export const getPaymentsDict = (locale: Locale): PaymentsDictionary => dicts[locale] ?? dicts.es;
export type { PaymentsDictionary };
