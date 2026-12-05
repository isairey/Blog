
import {
  useId,
  type InputHTMLAttributes,
} from 'react';

import {
  AlertCircle,
  type LucideIcon,
} from 'lucide-react';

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
      <label
        htmlFor={fieldId}
        className="contact-field__label"
      >
        {label}

        {required && (
          <span
            className="contact-field__required"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      <div className="contact-field__input-wrapper">
        {Icon && (
          <Icon
            className="contact-field__icon"
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
          />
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
      </div>

      {hint && !error && (
        <p
          id={hintId}
          className="contact-field__hint"
        >
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          className="contact-field__error"
          role="alert"
        >
          <AlertCircle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
