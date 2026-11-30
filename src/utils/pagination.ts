const MAX_VISIBLE_PAGES = 7;

/** Marcador de "…" dentro de la lista de páginas (lo interpreta DataPagination). */
export const PAGE_ELLIPSIS = -1;

/**
 * Páginas a mostrar en el paginador: todas si caben, o primera + vecinas de
 * la actual + última, con PAGE_ELLIPSIS en los saltos.
 */
export const buildPageNumbers = (current: number, total: number): number[] => {
  if (total <= MAX_VISIBLE_PAGES) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: number[] = [1];

  if (current > 3) {
    pages.push(PAGE_ELLIPSIS);
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) {
    pages.push(PAGE_ELLIPSIS);
  }

  pages.push(total);

  return pages;
};
