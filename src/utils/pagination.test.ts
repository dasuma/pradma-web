import { buildPageNumbers, PAGE_ELLIPSIS } from './pagination';

describe('buildPageNumbers', () => {
  it('returns every page when they fit', () => {
    expect(buildPageNumbers(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it('returns a single page when there is only one', () => {
    expect(buildPageNumbers(1, 1)).toEqual([1]);
  });

  it('returns a trailing ellipsis when the current page is near the start', () => {
    expect(buildPageNumbers(1, 20)).toEqual([1, 2, PAGE_ELLIPSIS, 20]);
  });

  it('returns both ellipses when the current page is in the middle', () => {
    expect(buildPageNumbers(10, 20)).toEqual([1, PAGE_ELLIPSIS, 9, 10, 11, PAGE_ELLIPSIS, 20]);
  });

  it('returns a leading ellipsis when the current page is near the end', () => {
    expect(buildPageNumbers(20, 20)).toEqual([1, PAGE_ELLIPSIS, 19, 20]);
  });
});
