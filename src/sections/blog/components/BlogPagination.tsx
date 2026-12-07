
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  ChevronsLeft,
  ChevronsRight,
  MoveRight,
} from 'lucide-react';

import './BlogPagination.css';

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
  const safeTotalPages = Number.isFinite(totalPages)
    ? Math.max(1, Math.floor(totalPages))
    : 1;

  const safeCurrentPage = Number.isFinite(currentPage)
    ? Math.min(
        Math.max(1, Math.floor(currentPage)),
        safeTotalPages,
      )
    : 1;

  const safeSiblingCount = Number.isFinite(siblingCount)
    ? Math.max(0, Math.floor(siblingCount))
    : 1;

  if (safeTotalPages <= 1) {
    return null;
  }

  const items = getPaginationItems(
    safeCurrentPage,
    safeTotalPages,
    safeSiblingCount,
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

  const containerClassName = [
    'blog-pagination',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav
      className={containerClassName}
      aria-label="Navegación de artículos"
    >
      <div className="blog-pagination__inner">
        {showPageInfo && (
          <div className="blog-pagination__summary">
            <span className="blog-pagination__summary-label">
              EXPLORANDO
            </span>

            <div className="blog-pagination__summary-content">
              <span className="blog-pagination__current">
                {String(safeCurrentPage).padStart(2, '0')}
              </span>

              <span className="blog-pagination__summary-divider">
                /
              </span>

              <span className="blog-pagination__total">
                {String(safeTotalPages).padStart(2, '0')}
              </span>
            </div>

            <span className="blog-pagination__summary-caption">
              Página actual
            </span>
          </div>
        )}

        <div className="blog-pagination__navigation">
          <span className="blog-pagination__navigation-label">
            NAVEGACIÓN
          </span>

          <div className="blog-pagination__controls">
            {showFirstLast && (
              <button
                type="button"
                className="blog-pagination__button blog-pagination__first-last"
                onClick={() => handlePageChange(1)}
                disabled={safeCurrentPage === 1}
                aria-label="Ir a la primera página"
                title="Primera página"
              >
                <ChevronsLeft size={17} aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              className="blog-pagination__button blog-pagination__arrow"
              onClick={() => handlePageChange(safeCurrentPage - 1)}
              disabled={safeCurrentPage === 1}
              aria-label="Página anterior"
              title="Página anterior"
            >
              <ChevronLeft size={19} aria-hidden="true" />
            </button>

            <div className="blog-pagination__pages">
              {items.map((item, index) => {
                if (item === 'ellipsis') {
                  return (
                    <span
                      key={`ellipsis-${index}`}
                      className="blog-pagination__ellipsis"
                      aria-hidden="true"
                    >
                      <MoreHorizontal size={19} />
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
                      'blog-pagination__page',
                      isActive
                        ? 'blog-pagination__page--active'
                        : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => handlePageChange(item)}
                    aria-label={`Ir a la página ${item}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {String(item).padStart(2, '0')}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="blog-pagination__button blog-pagination__arrow"
              onClick={() => handlePageChange(safeCurrentPage + 1)}
              disabled={safeCurrentPage === safeTotalPages}
              aria-label="Página siguiente"
              title="Página siguiente"
            >
              <ChevronRight size={19} aria-hidden="true" />
            </button>

            {showFirstLast && (
              <button
                type="button"
                className="blog-pagination__button blog-pagination__first-last"
                onClick={() => handlePageChange(safeTotalPages)}
                disabled={safeCurrentPage === safeTotalPages}
                aria-label="Ir a la última página"
                title="Última página"
              >
                <ChevronsRight size={17} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="blog-pagination__next">
          <span className="blog-pagination__next-label">
            {safeCurrentPage === safeTotalPages
              ? 'ÚLTIMA PÁGINA'
              : 'SIGUIENTE'}
          </span>

          <span className="blog-pagination__next-value">
            {safeCurrentPage === safeTotalPages
              ? 'Has llegado al final'
              : `Página ${safeCurrentPage + 1}`}
          </span>

          <MoveRight
            className="blog-pagination__next-icon"
            size={20}
            aria-hidden="true"
          />
        </div>
      </div>
    </nav>
  );
}
