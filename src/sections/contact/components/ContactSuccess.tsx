
import {
  CheckCircle2,
  Mail,
  ArrowRight,
} from 'lucide-react';

interface ContactSuccessProps {
  title?: string;
  message?: string;
  email?: string;
  showIcon?: boolean;
  showEmail?: boolean;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export default function ContactSuccess({
  title = '¡Mensaje enviado!',
  message = 'Gracias por ponerte en contacto conmigo. He recibido tu mensaje y me comunicaré contigo lo antes posible.',
  email,
  showIcon = true,
  showEmail = true,
  actionLabel = 'Enviar otro mensaje',
  onAction,
  className = '',
}: ContactSuccessProps) {
  return (
    <div
      className={`contact-success ${className}`.trim()}
      role="status"
      aria-live="polite"
    >
      {showIcon && (
        <div className="contact-success__icon">
          <CheckCircle2
            size={42}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </div>
      )}

      <div className="contact-success__content">
        <span className="contact-success__eyebrow">
          <span className="contact-success__indicator" />
          Operación completada
        </span>

        <h3 className="contact-success__title">
          {title}
        </h3>

        <p className="contact-success__message">
          {message}
        </p>

        {showEmail && email && (
          <div className="contact-success__email">
            <Mail size={17} aria-hidden="true" />

            <span>
              Confirmación enviada a{' '}
              <strong>{email}</strong>
            </span>
          </div>
        )}

        {onAction && (
          <button
            type="button"
            className="contact-success__action"
            onClick={onAction}
          >
            {actionLabel}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
