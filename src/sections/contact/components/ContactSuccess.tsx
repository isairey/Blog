
import {
  CheckCircle2,
  Mail,
  ArrowRight,
  Sparkles,
  Terminal,
} from 'lucide-react';

import './ContactSuccess.css';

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
    <section
      className={`contact-success ${className}`.trim()}
      role="status"
      aria-live="polite"
    >
      {/* Terminal header */}
      <div className="contact-success__header">
        <div className="contact-success__terminal">
          <Terminal size={16} strokeWidth={2.5} />
          <span>SUCCESS_RESPONSE.exe</span>
        </div>

        <div className="contact-success__status-code">
          <span className="contact-success__status-dot" />
          STATUS_200
        </div>
      </div>

      {/* Main content */}
      <div className="contact-success__body">
        {showIcon && (
          <div className="contact-success__visual">
            <div className="contact-success__icon">
              <CheckCircle2
                size={48}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </div>

            <span className="contact-success__spark contact-success__spark--one">
              <Sparkles size={20} />
            </span>

            <span className="contact-success__spark contact-success__spark--two">
              ✳
            </span>

            <span className="contact-success__visual-code">
              200 OK
            </span>
          </div>
        )}

        <div className="contact-success__content">
          <span className="contact-success__eyebrow">
            <span className="contact-success__indicator" />
            OPERACIÓN COMPLETADA
          </span>

          <h3 className="contact-success__title">
            {title}
          </h3>

          <p className="contact-success__message">
            {message}
          </p>

          {showEmail && email && (
            <div className="contact-success__email">
              <div className="contact-success__email-icon">
                <Mail size={18} strokeWidth={2.2} />
              </div>

              <div className="contact-success__email-content">
                <span className="contact-success__email-label">
                  CONFIRMACIÓN ENVIADA A
                </span>

                <strong className="contact-success__email-address">
                  {email}
                </strong>
              </div>

              <CheckCircle2
                className="contact-success__email-check"
                size={19}
              />
            </div>
          )}

          {onAction && (
            <button
              type="button"
              className="contact-success__action"
              onClick={onAction}
            >
              <span>{actionLabel}</span>

              <span className="contact-success__action-icon">
                <ArrowRight size={19} strokeWidth={2.5} />
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="contact-success__footer">
        <span className="contact-success__footer-label">
          <span className="contact-success__footer-indicator" />
          TRANSMISSION COMPLETE
        </span>

        <span className="contact-success__footer-decoration">
          THANK YOU ✳
        </span>
      </div>
    </section>
  );
}
