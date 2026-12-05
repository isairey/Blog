
import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';

import './Input.css';

export type InputSize = 'small' | 'medium' | 'large';

export type InputVariant = 'default' | 'filled' | 'outlined';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: InputSize;
  variant?: InputVariant;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
  containerClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      size = 'medium',
      variant = 'default',
      leftIcon,
      rightIcon,
      fullWidth = false,
      loading = false,
      disabled = false,
      required = false,
      id,
      name,
      className = '',
      containerClassName = '',
      type = 'text',
      ...props
    },
    ref,
  ) => {
    const inputId =
      id ?? name ?? `input-${Math.random().toString(36).slice(2, 9)}`;

    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    const containerClasses = [
      'input-container',
      fullWidth ? 'input-container--full-width' : '',
      containerClassName,
    ]
      .filter(Boolean)
      .join(' ');

    const wrapperClasses = [
      'input-wrapper',
      `input-wrapper--${size}`,
      `input-wrapper--${variant}`,
      error ? 'input-wrapper--error' : '',
      disabled ? 'input-wrapper--disabled' : '',
      loading ? 'input-wrapper--loading' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const inputClasses = [
      'input-field',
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
            htmlFor={inputId}
            className="input-label"
          >
            {label}

            {required && (
              <span
                className="input-required"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </label>
        )}

        <div className={wrapperClasses}>
          {leftIcon && (
            <span
              className="input-icon input-icon--left"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            name={name}
            type={type}
            className={inputClasses}
            disabled={disabled || loading}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            aria-busy={loading || undefined}
            {...props}
          />

          {loading ? (
            <span
              className="input-loader"
              aria-label="Cargando"
            />
          ) : (
            rightIcon && (
              <span
                className="input-icon input-icon--right"
                aria-hidden="true"
              >
                {rightIcon}
              </span>
            )
          )}
        </div>

        {error && (
          <p
            id={errorId}
            className="input-message input-message--error"
            role="alert"
          >
            {error}
          </p>
        )}

        {!error && helperText && (
          <p
            id={helperId}
            className="input-message input-message--helper"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';

export default Input;
