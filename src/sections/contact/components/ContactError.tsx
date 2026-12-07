
import {
  AlertCircle,
  RefreshCw,
  X,
  Terminal,
  ArrowUpRight,
} from 'lucide-react';

import './ContactError.css';

interface ContactErrorProps {
  title?: string;
  message?: string;
  showIcon?: boolean;
  showRetry?: boolean;
  showDismiss?: boolean;
  retryLabel?: string;
  dismissLabel?: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  className?: string;
}

export default function ContactError({
  title = 'No se pudo enviar el mensaje',
  message = 'Ocurrió un problema al intentar enviar tu mensaje. Por favor, inténtalo nuevamente.',
  showIcon = true,
  showRetry = true,
  showDismiss = false,
  retryLabel = 'Intentar nuevamente',
  dismissLabel = 'Cerrar mensaje',
  onRetry,
  onDismiss,
  className = '',
}: ContactErrorProps) {
  return (
    <div
      className={`contact-error ${className}`.trim()}
      role="alert"
      aria-live="assertive"
    >
      {/* Terminal header */}
      <div className="contact-error__header">
        <div className="contact-error__window-controls">
          <span />
          <span />
          <span />
        </div>

        <div className="contact-error__terminal-label">
          <Terminal size={14} aria-hidden="true" />
          <span>MESSAGE_ERROR.exe</span>
        </div>

        <span className="contact-error__error-code">
          ERROR_500
        </span>
      </div>

      {/* Error content */}
      <div className="contact-error__body">
        {showIcon && (
          <div className="contact-error__icon">
            <AlertCircle
              size={30}
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span className="contact-error__icon-mark">!</span>
          </div>
        )}

        <div className="contact-error__content">
          <div className="contact-error__eyebrow">
            <span className="contact-error__status-dot" />
            <span>SYSTEM NOTIFICATION</span>
          </div>

          <h3 className="contact-error__title">
            {title}
          </h3>

          <p className="contact-error__message">
            {message}
          </p>

          {(showRetry && onRetry) || (showDismiss && onDismiss) ? (
            <div className="contact-error__actions">
              {showRetry && onRetry && (
                <button
                  type="button"
                  className="contact-error__retry"
                  onClick={onRetry}
                >
                  <RefreshCw
                    size={17}
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{retryLabel}</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="contact-error__button-arrow"
                  />
                </button>
              )}

              {showDismiss && onDismiss && (
                <button
                  type="button"
                  className="contact-error__dismiss"
                  onClick={onDismiss}
                  aria-label={dismissLabel}
                >
                  <X size={17} aria-hidden="true" />
                  <span>{dismissLabel}</span>
                </button>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* Footer */}
      <div className="contact-error__footer">
        <span>TRANSMISSION FAILED</span>
        <span className="contact-error__footer-code">
          <span>STATUS:</span> 500
        </span>
      </div>
    </div>
  );
}

