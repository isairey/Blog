
import { useCallback, useMemo, useState } from 'react';

interface PaginationOptions {
  totalItems: number;
  pageSize?: number;
  initialPage?: number;
}

export function usePagination({
  totalItems,
  pageSize = 10,
  initialPage = 1,
}: PaginationOptions) {
  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.ceil(
    Math.max(0, totalItems) / safePageSize
  );

  const [page, setPage] = useState(() =>
    Math.min(Math.max(1, initialPage), Math.max(1, totalPages))
  );

  const currentPage = Math.min(
    Math.max(1, page),
    Math.max(1, totalPages)
  );

  const hasPreviousPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;

  const startIndex =
    totalItems === 0 ? 0 : (currentPage - 1) * safePageSize;

  const endIndex = Math.min(
    startIndex + safePageSize,
    totalItems
  );

  const pages = useMemo(
    () => Array.from({ length: totalPages }, (_, index) => index + 1),
    [totalPages]
  );

  const goToPage = useCallback(
    (nextPage: number) => {
      setPage(
        Math.min(Math.max(1, nextPage), Math.max(1, totalPages))
      );
    },
    [totalPages]
  );

  const nextPage = useCallback(() => {
    setPage((previous) =>
      Math.min(previous + 1, Math.max(1, totalPages))
    );
  }, [totalPages]);

  const previousPage = useCallback(() => {
    setPage((previous) => Math.max(1, previous - 1));
  }, []);

  const firstPage = useCallback(() => {
    setPage(1);
  }, []);

  const lastPage = useCallback(() => {
    setPage(Math.max(1, totalPages));
  }, [totalPages]);

  return {
    page: currentPage,
    pageSize: safePageSize,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
    pages,
    hasPreviousPage,
    hasNextPage,
    goToPage,
    nextPage,
    previousPage,
    firstPage,
    lastPage,
  };
}

export default usePagination;
