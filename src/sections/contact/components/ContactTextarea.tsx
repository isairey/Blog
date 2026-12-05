
import {
  useId,
  type TextareaHTMLAttributes,
} from 'react';

import { AlertCircle } from 'lucide-react';

interface ContactTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label: string;
  error?: string;
  hint?: string;
  showCharacterCount?: boolean;
  className?: string;
  wrapperClassName?: string;
}

export default function ContactTextarea({
  label,
  error,
  hint,
  showCharacterCount = true,
  className = '',
  wrapperClassName = '',
  id,
  value,
  defaultValue,
  maxLength = 1000,
  required,
  disabled,
  ...textareaProps
}: ContactTextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? `contact-textarea-${generatedId}`;

  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  const currentValue = value ?? defaultValue ?? '';
  const characterCount = String(currentValue).length;

  const describedBy = [
    hint && !error ? hintId : undefined,
    error ? errorId : undefined,
    textareaProps['aria-describedby'],
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div
      className={[
        'contact-textarea',
        error ? 'contact-textarea--error' : '',
        disabled ? 'contact-textarea--disabled' : '',
        wrapperClassName,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <label
        htmlFor={fieldId}
        className="contact-textarea__label"
      >
        {label}

        {required && (
          <span
            className="contact-textarea__required"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      <textarea
        {...textareaProps}
        id={fieldId}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
        className={[
          'contact-textarea__input',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />

      <div className="contact-textarea__footer">
        <div className="contact-textarea__feedback">
          {error ? (
            <p
              id={errorId}
              className="contact-textarea__error"
              role="alert"
            >
              <AlertCircle size={14} aria-hidden="true" />
              {error}
            </p>
          ) : hint ? (
            <p
              id={hintId}
              className="contact-textarea__hint"
            >
              {hint}
            </p>
          ) : null}
        </div>

        {showCharacterCount && (
          <span
            className="contact-textarea__counter"
            aria-label={`${characterCount} de ${maxLength} caracteres`}
          >
            {characterCount}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
