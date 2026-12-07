
import {
  useId,
  type InputHTMLAttributes,
} from 'react';

import {
  AlertCircle,
  Asterisk,
  type LucideIcon,
} from 'lucide-react';

import './ContactField.css';

export type ContactFieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'url';

interface ContactFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: string;
  type?: ContactFieldType;
  icon?: LucideIcon;
  error?: string;
  hint?: string;
  className?: string;
  wrapperClassName?: string;
}

export default function ContactField({
  label,
  type = 'text',
  icon: Icon,
  error,
  hint,
  id,
  className = '',
  wrapperClassName = '',
  required,
  disabled,
  ...inputProps
}: ContactFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? `contact-field-${generatedId}`;

  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  const describedBy = [
    hint ? hintId : undefined,
    error ? errorId : undefined,
    inputProps['aria-describedby'],
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div
      className={[
        'contact-field',
        error ? 'contact-field--error' : '',
        disabled ? 'contact-field--disabled' : '',
        wrapperClassName,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Label */}
      <div className="contact-field__label-row">
        <label
          htmlFor={fieldId}
          className="contact-field__label"
        >
          <span className="contact-field__label-text">
            {label}
          </span>

          {required && (
            <span
              className="contact-field__required"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>

        <span className="contact-field__field-type">
          {type.toUpperCase()}
        </span>
      </div>

      {/* Input */}
      <div className="contact-field__input-wrapper">
        {Icon && (
          <div className="contact-field__icon-box">
            <Icon
              className="contact-field__icon"
              size={19}
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </div>
        )}

        <input
          {...inputProps}
          id={fieldId}
          type={type}
          className={[
            'contact-field__input',
            Icon ? 'contact-field__input--with-icon' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />

        <span className="contact-field__input-decoration" />
      </div>

      {/* Hint */}
      {hint && !error && (
        <p
          id={hintId}
          className="contact-field__hint"
        >
          <span className="contact-field__hint-symbol">
            i
          </span>
          {hint}
        </p>
      )}

      {/* Error */}
      {error && (
        <p
          id={errorId}
          className="contact-field__error"
          role="alert"
        >
          <AlertCircle
            size={15}
            strokeWidth={2.5}
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

