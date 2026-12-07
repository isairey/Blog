
import {
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  Send,
  Zap,
} from 'lucide-react';

import './ContactSubmit.css';

export type ContactSubmitStatus =
  | 'idle'
  | 'loading'
  | 'success';

interface ContactSubmitProps {
  status?: ContactSubmitStatus;
  label?: string;
  loadingLabel?: string;
  successLabel?: string;
  disabled?: boolean;
  showIcon?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export default function ContactSubmit({
  status = 'idle',
  label = 'Enviar mensaje',
  loadingLabel = 'Enviando mensaje...',
  successLabel = 'Mensaje enviado',
  disabled = false,
  showIcon = true,
  fullWidth = true,
  className = '',
}: ContactSubmitProps) {
  const isLoading = status === 'loading';
  const isSuccess = status === 'success';
  const isDisabled = disabled || isLoading || isSuccess;

  const buttonLabel = isLoading
    ? loadingLabel
    : isSuccess
      ? successLabel
      : label;

  const buttonClasses = [
    'contact-submit',
    fullWidth ? 'contact-submit--full-width' : '',
    isLoading ? 'contact-submit--loading' : '',
    isSuccess ? 'contact-submit--success' : '',
    disabled && !isLoading && !isSuccess
      ? 'contact-submit--disabled'
      : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="submit"
      className={buttonClasses}
      disabled={isDisabled}
      aria-busy={isLoading}
      aria-live="polite"
    >
      <span className="contact-submit__main">
        <span className="contact-submit__label">
          {buttonLabel}
        </span>

        {!isLoading && !isSuccess && (
          <span className="contact-submit__hint">
            <Zap size={12} strokeWidth={3} />
            <span>LET'S TALK</span>
          </span>
        )}
      </span>

      {showIcon && (
        <span className="contact-submit__icon" aria-hidden="true">
          {isLoading ? (
            <LoaderCircle
              size={22}
              strokeWidth={2.5}
              className="contact-submit__spinner"
            />
          ) : isSuccess ? (
            <CheckCircle2 size={22} strokeWidth={2.5} />
          ) : (
            <Send size={21} strokeWidth={2.3} />
          )}
        </span>
      )}

      {!isLoading && !isSuccess && (
        <span className="contact-submit__arrow" aria-hidden="true">
          <ArrowRight size={20} strokeWidth={2.5} />
        </span>
      )}

      <span className="contact-submit__decoration" aria-hidden="true">
        ✳
      </span>
    </button>
  );
}
