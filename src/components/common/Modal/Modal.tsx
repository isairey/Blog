
import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
  type MouseEvent,
} from 'react';

import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

import './Modal.css';

export type ModalSize =
  | 'small'
  | 'medium'
  | 'large'
  | 'extra-large'
  | 'full';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;

  title?: string;
  description?: string;
  footer?: ReactNode;

  size?: ModalSize;

  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;

  closeButtonLabel?: string;
  className?: string;
  contentClassName?: string;

  preventScroll?: boolean;
  initialFocus?: boolean;
}

const FOCUSABLE_ELEMENTS = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function Modal({
  isOpen,
  onClose,
  children,
  title,
  description,
  footer,
  size = 'medium',
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  closeButtonLabel = 'Cerrar ventana',
  className = '',
  contentClassName = '',
  preventScroll = true,
  initialFocus = true,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen) return;

    previousActiveElement.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;

    if (preventScroll) {
      document.body.style.overflow = 'hidden';
    }

    if (initialFocus) {
      const firstFocusable =
        modalRef.current?.querySelector<HTMLElement>(
          FOCUSABLE_ELEMENTS,
        );

      (firstFocusable ?? modalRef.current)?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscape) {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) {
        return;
      }

      const focusableElements = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          FOCUSABLE_ELEMENTS,
        ),
      ).filter(
        (element) =>
          element.getAttribute('aria-hidden') !== 'true' &&
          element.getClientRects().length > 0,
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        modalRef.current.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          document.activeElement === modalRef.current)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener('keydown', handleKeyDown);

      previousActiveElement.current?.focus();
    };
  }, [
    isOpen,
    onClose,
    closeOnEscape,
    preventScroll,
    initialFocus,
  ]);

  const handleOverlayClick = (
    event: MouseEvent<HTMLDivElement>,
  ) => {
    if (
      closeOnOverlayClick &&
      event.target === event.currentTarget
    ) {
      onClose();
    }
  };

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  const modalClasses = [
    'modal',
    `modal--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const contentClasses = [
    'modal__content',
    contentClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return createPortal(
    <div
      className="modal-overlay"
      onMouseDown={handleOverlayClick}
      data-modal-overlay
    >
      <div
        ref={modalRef}
        className={modalClasses}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        aria-label={!title ? 'Ventana modal' : undefined}
        tabIndex={-1}
      >
        {(title || showCloseButton) && (
          <header className="modal__header">
            <div className="modal__heading">
              {title && (
                <h2
                  id={titleId}
                  className="modal__title"
                >
                  {title}
                </h2>
              )}

              {description && (
                <p
                  id={descriptionId}
                  className="modal__description"
                >
                  {description}
                </p>
              )}
            </div>

            {showCloseButton && (
              <button
                type="button"
                className="modal__close"
                onClick={onClose}
                aria-label={closeButtonLabel}
              >
                <X size={20} strokeWidth={2} />
              </button>
            )}
          </header>
        )}

        <div className={contentClasses}>
          {children}
        </div>

        {footer && (
          <footer className="modal__footer">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}

export default Modal;
