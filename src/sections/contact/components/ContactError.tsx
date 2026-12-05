
import {
  AlertCircle,
  RefreshCw,
  X,
} from 'lucide-react';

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
      {showIcon && (
        <div className="contact-error__icon">
          <AlertCircle
            size={25}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>
      )}

      <div className="contact-error__content">
        <h3 className="contact-error__title">
          {title}
        </h3>

        <p className="contact-error__message">
          {message}
        </p>

        <div className="contact-error__actions">
          {showRetry && onRetry && (
            <button
              type="button"
              className="contact-error__retry"
              onClick={onRetry}
            >
              <RefreshCw size={16} aria-hidden="true" />
              {retryLabel}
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
              {dismissLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
