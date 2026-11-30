'use client';

import { useState } from 'react';
import { Button, Table } from '@dasuma/pradma-ui';
import { INTL_LOCALES, type Locale } from '@/i18n/config';
import { EmptyState, ListSkeleton, RetryButton } from '@/components/ListState';
import { DataPagination } from '@/components/DataPagination';
import { buildPageNumbers } from '@/utils/pagination';
import { getPaymentsDict } from '../../dictionaries';
import { useSearchPayments } from '../../data';
import { PaymentRow } from '../PaymentRow';

interface PaymentListProps {
  locale: Locale;
}

// Kinds de la tabla cities de blitz-payments. Sin filtro se listan todos los
// kinds de la ciudad, incluso uno que no esté en esta lista.
const KIND_FILTERS = ['ind', 'predial', 'serviciospublicos'] as const;
type KindFilter = (typeof KIND_FILTERS)[number] | null;

const PAGE_SIZE = 10;
const COLUMNS = 9;

export const PaymentList = ({ locale }: PaymentListProps) => {
  const dict = getPaymentsDict(locale);
  const [page, setPage] = useState(1);
  const [kind, setKind] = useState<KindFilter>(null);

  const { data, isLoading, isError, refetch } = useSearchPayments({
    page,
    size: PAGE_SIZE,
    kind: kind ?? undefined
  });

  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const isEmpty = !isLoading && !isError && !data?.data.length;

  const selectKind = (value: KindFilter) => {
    setKind(value);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* [P8] filtros toggleables: Button basic small con data-state */}
      <div className="flex flex-wrap gap-2" role="group" aria-label={dict.filters.label}>
        <Button.Root
          variant="basic"
          size="small"
          data-state={kind === null ? 'on' : 'off'}
          onClick={() => selectKind(null)}
        >
          {dict.filters.all}
        </Button.Root>
        {KIND_FILTERS.map(value => (
          <Button.Root
            key={value}
            variant="basic"
            size="small"
            data-state={kind === value ? 'on' : 'off'}
            onClick={() => selectKind(value)}
          >
            {dict.kinds[value]}
          </Button.Root>
        ))}
      </div>

      {isLoading ? <ListSkeleton columns={COLUMNS} /> : null}

      {isError ? (
        <EmptyState
          variant="error"
          title={dict.errorTitle}
          description={dict.errorLoading}
          action={<RetryButton label={dict.retry} onClick={() => void refetch()} />}
        />
      ) : null}

      {isEmpty ? (
        kind === null ? (
          <EmptyState title={dict.empty} description={dict.emptyHint} />
        ) : (
          <EmptyState variant="no-results" title={dict.emptyFiltered} />
        )
      ) : null}

      {!isLoading && !isError && data && data.data.length > 0 ? (
        <>
          <div className="ring-stroke-soft-200 overflow-x-auto rounded-xl ring-1">
            <Table.Root>
              <Table.Header>
                <Table.Row>
                  <Table.Head>{dict.columns.bill}</Table.Head>
                  <Table.Head>{dict.columns.kind}</Table.Head>
                  <Table.Head>{dict.columns.provider}</Table.Head>
                  <Table.Head>{dict.columns.status}</Table.Head>
                  <Table.Head>{dict.columns.cus}</Table.Head>
                  <Table.Head>{dict.columns.createdAt}</Table.Head>
                  <Table.Head>{dict.columns.updatedAt}</Table.Head>
                  <Table.Head className="text-right">{dict.columns.value}</Table.Head>
                  <Table.Head className="text-right">{dict.columns.actions}</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {data.data.map(payment => (
                  <PaymentRow
                    key={payment.id}
                    payment={payment}
                    dict={dict}
                    intlLocale={INTL_LOCALES[locale]}
                  />
                ))}
              </Table.Body>
            </Table.Root>
          </div>

          <DataPagination
            currentPage={page}
            totalPages={totalPages}
            pageNumbers={buildPageNumbers(page, totalPages)}
            total={total}
            pageSize={PAGE_SIZE}
            hasPrevPage={page > 1}
            hasNextPage={page < totalPages}
            onPrev={() => setPage(current => Math.max(1, current - 1))}
            onNext={() => setPage(current => Math.min(totalPages, current + 1))}
            onPage={setPage}
            rangeLabel={dict.rangeLabel}
            prevLabel={dict.prevPage}
            nextLabel={dict.nextPage}
          />
        </>
      ) : null}
    </div>
  );
};
