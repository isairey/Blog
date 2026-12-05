
import {
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  Send,
} from 'lucide-react';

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
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="submit"
      className={buttonClasses}
      disabled={disabled || isLoading || isSuccess}
      aria-busy={isLoading}
    >
      <span className="contact-submit__label">
        {buttonLabel}
      </span>

      {showIcon && (
        <span className="contact-submit__icon" aria-hidden="true">
          {isLoading ? (
            <LoaderCircle
              size={19}
              className="contact-submit__spinner"
            />
          ) : isSuccess ? (
            <CheckCircle2 size={19} />
          ) : (
            <Send size={18} />
          )}
        </span>
      )}

      {!isLoading && !isSuccess && (
        <ArrowRight
          className="contact-submit__arrow"
          size={17}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
