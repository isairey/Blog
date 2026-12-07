
import {
  useId,
  type TextareaHTMLAttributes,
} from 'react';

import {
  AlertCircle,
  Code2,
  MessageSquareText,
} from 'lucide-react';

import './ContactTextarea.css';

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

  const wrapperClasses = [
    'contact-textarea',
    error ? 'contact-textarea--error' : '',
    disabled ? 'contact-textarea--disabled' : '',
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const inputClasses = [
    'contact-textarea__input',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {/* Field header */}
      <div className="contact-textarea__header">
        <label
          htmlFor={fieldId}
          className="contact-textarea__label"
        >
          <span className="contact-textarea__label-icon">
            <MessageSquareText size={15} strokeWidth={2.5} />
          </span>

          <span>{label}</span>

          {required && (
            <span
              className="contact-textarea__required"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>

        <span className="contact-textarea__field-code">
          TEXT_AREA
        </span>
      </div>

      {/* Editor */}
      <div className="contact-textarea__editor">
        <div className="contact-textarea__editor-bar">
          <div className="contact-textarea__editor-dots">
            <span />
            <span />
            <span />
          </div>

          <div className="contact-textarea__editor-file">
            <Code2 size={12} />
            <span>your_message.txt</span>
          </div>

          <span className="contact-textarea__editor-language">
            TXT
          </span>
        </div>

        <div className="contact-textarea__editor-body">
          <span className="contact-textarea__line-number" aria-hidden="true">
            01
          </span>

          <textarea
            {...textareaProps}
            id={fieldId}
            value={value}
            defaultValue={defaultValue}
            maxLength={maxLength}
            required={required}
            disabled={disabled}
            className={inputClasses}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="contact-textarea__footer">
        <div className="contact-textarea__feedback">
          {error ? (
            <p
              id={errorId}
              className="contact-textarea__error"
              role="alert"
            >
              <AlertCircle size={15} aria-hidden="true" />
              <span>{error}</span>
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
            <span className="contact-textarea__counter-current">
              {characterCount}
            </span>
            <span className="contact-textarea__counter-divider">/</span>
            <span>{maxLength}</span>
          </span>
        )}
      </div>
    </div>
  );
}
