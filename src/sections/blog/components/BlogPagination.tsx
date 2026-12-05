
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from 'lucide-react';

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  showFirstLast?: boolean;
  showPageInfo?: boolean;
  className?: string;
}

type PaginationItem = number | 'ellipsis';

function getPaginationItems(
  currentPage: number,
  totalPages: number,
  siblingCount: number,
): PaginationItem[] {
  const totalVisiblePages = siblingCount * 2 + 5;

  if (totalPages <= totalVisiblePages) {
    return Array.from(
      { length: totalPages },
      (_, index) => index + 1,
    );
  }

  const leftSibling = Math.max(1, currentPage - siblingCount);
  const rightSibling = Math.min(
    totalPages,
    currentPage + siblingCount,
  );

  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < totalPages - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = Array.from(
      { length: 3 + siblingCount * 2 },
      (_, index) => index + 1,
    );

    return [...leftRange, 'ellipsis', totalPages];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const start = totalPages - (3 + siblingCount * 2) + 1;

    const rightRange = Array.from(
      { length: totalPages - start + 1 },
      (_, index) => start + index,
    );

    return [1, 'ellipsis', ...rightRange];
  }

  const middleRange = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, index) => leftSibling + index,
  );

  return [
    1,
    'ellipsis',
    ...middleRange,
    'ellipsis',
    totalPages,
  ];
}

export default function BlogPagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  showFirstLast = false,
  showPageInfo = true,
  className = '',
}: BlogPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const safeTotalPages = Math.max(1, Math.floor(totalPages));
  const safeCurrentPage = Math.min(
    Math.max(1, Math.floor(currentPage)),
    safeTotalPages,
  );

  const items = getPaginationItems(
    safeCurrentPage,
    safeTotalPages,
    Math.max(0, Math.floor(siblingCount)),
  );

  const handlePageChange = (page: number) => {
    if (
      page >= 1 &&
      page <= safeTotalPages &&
      page !== safeCurrentPage
    ) {
      onPageChange(page);
    }
  };

  return (
    <nav
      className={`blog-pagination ${className}`.trim()}
      aria-label="Navegación de artículos"
    >
      {showPageInfo && (
        <span className="blog-pagination__info">
          Página {safeCurrentPage} de {safeTotalPages}
        </span>
      )}

      <div className="blog-pagination__controls">
        {showFirstLast && (
          <button
            type="button"
            className="blog-pagination__button"
            onClick={() => handlePageChange(1)}
            disabled={safeCurrentPage === 1}
            aria-label="Ir a la primera página"
          >
            <span aria-hidden="true">«</span>
          </button>
        )}

        <button
          type="button"
          className="blog-pagination__button blog-pagination__arrow"
          onClick={() => handlePageChange(safeCurrentPage - 1)}
          disabled={safeCurrentPage === 1}
          aria-label="Página anterior"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        {items.map((item, index) => {
          if (item === 'ellipsis') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="blog-pagination__ellipsis"
                aria-hidden="true"
              >
                <MoreHorizontal size={18} />
              </span>
            );
          }

          const isActive = item === safeCurrentPage;

          return (
            <button
              key={item}
              type="button"
              className={[
                'blog-pagination__button',
                isActive ? 'blog-pagination__button--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handlePageChange(item)}
              aria-label={`Ir a la página ${item}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {item}
            </button>
          );
        })}

        <button
          type="button"
          className="blog-pagination__button blog-pagination__arrow"
          onClick={() => handlePageChange(safeCurrentPage + 1)}
          disabled={safeCurrentPage === safeTotalPages}
          aria-label="Página siguiente"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>

        {showFirstLast && (
          <button
            type="button"
            className="blog-pagination__button"
            onClick={() => handlePageChange(safeTotalPages)}
            disabled={safeCurrentPage === safeTotalPages}
            aria-label="Ir a la última página"
          >
            <span aria-hidden="true">»</span>
          </button>
        )}
      </div>
    </nav>
  );
}
