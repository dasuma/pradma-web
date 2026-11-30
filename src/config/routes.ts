export const PUBLIC_ROUTES = {
  login: '/'
} as const;

export const APP_ROUTES = {
  clients: '/pradma/clients',
  establishments: '/pradma/establishments',
  invoices: '/pradma/invoices',
  payments: '/pradma/payments',
  activityCategories: '/pradma/activity-categories',
  users: '/pradma/users',
  migrations: '/pradma/migrations',
  sanctions: '/pradma/sanctions',
  interestRates: '/pradma/interest-rates',
  discounts: '/pradma/discounts'
} as const;

export const DEFAULT_AUTHED_ROUTE: string = APP_ROUTES.clients;
