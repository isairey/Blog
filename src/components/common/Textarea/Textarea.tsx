
import {
  forwardRef,
  type TextareaHTMLAttributes,
} from 'react';

import './Textarea.css';

export type TextareaSize = 'small' | 'medium' | 'large';

export type TextareaVariant = 'default' | 'filled' | 'outlined';

export type TextareaResize =
  | 'none'
  | 'vertical'
  | 'horizontal'
  | 'both';

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: TextareaSize;
  variant?: TextareaVariant;
  resize?: TextareaResize;
  fullWidth?: boolean;
  loading?: boolean;
  showCounter?: boolean;
  containerClassName?: string;
  wrapperClassName?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error,
      size = 'medium',
      variant = 'default',
      resize = 'vertical',
      fullWidth = false,
      loading = false,
      showCounter = false,
      disabled = false,
      required = false,
      rows = 4,
      maxLength,
      value,
      defaultValue,
      id,
      name,
      className = '',
      containerClassName = '',
      wrapperClassName = '',
      ...props
    },
    ref,
  ) => {
    const textareaId =
      id ?? name ?? `textarea-${Math.random().toString(36).slice(2, 9)}`;

    const helperId = `${textareaId}-helper`;
    const errorId = `${textareaId}-error`;

    const currentLength = String(
      value ?? defaultValue ?? '',
    ).length;

    const containerClasses = [
      'textarea-container',
      fullWidth ? 'textarea-container--full-width' : '',
      containerClassName,
    ]
      .filter(Boolean)
      .join(' ');

    const wrapperClasses = [
      'textarea-wrapper',
      `textarea-wrapper--${size}`,
      `textarea-wrapper--${variant}`,
      `textarea-wrapper--resize-${resize}`,
      error ? 'textarea-wrapper--error' : '',
      disabled ? 'textarea-wrapper--disabled' : '',
      loading ? 'textarea-wrapper--loading' : '',
      wrapperClassName,
    ]
      .filter(Boolean)
      .join(' ');

    const textareaClasses = [
      'textarea-field',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const describedBy = [
      error ? errorId : undefined,
      !error && helperText ? helperId : undefined,
      props['aria-describedby'],
    ]
      .filter(Boolean)
      .join(' ') || undefined;

    return (
      <div className={containerClasses}>
        {label && (
          <label
            htmlFor={textareaId}
            className="textarea-label"
          >
            {label}

            {required && (
              <span
                className="textarea-required"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </label>
        )}

        <div className={wrapperClasses}>
          <textarea
            ref={ref}
            id={textareaId}
            name={name}
            className={textareaClasses}
            rows={rows}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled || loading}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            aria-busy={loading || undefined}
            {...props}
          />

          {loading && (
            <span
              className="textarea-loader"
              role="status"
              aria-label="Cargando"
            />
          )}
        </div>

        <div className="textarea-footer">
          <div className="textarea-footer__message">
            {error && (
              <p
                id={errorId}
                className="textarea-message textarea-message--error"
                role="alert"
              >
                {error}
              </p>
            )}

            {!error && helperText && (
              <p
                id={helperId}
                className="textarea-message textarea-message--helper"
              >
                {helperText}
              </p>
            )}
          </div>

          {showCounter && (
            <span
              className={[
                'textarea-counter',
                maxLength && currentLength >= maxLength
                  ? 'textarea-counter--limit'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-live="polite"
            >
              {currentLength}
              {maxLength !== undefined ? ` / ${maxLength}` : ''}
            </span>
          )}
        </div>
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';

export default Textarea;
