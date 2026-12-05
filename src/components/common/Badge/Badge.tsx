
import type { HTMLAttributes, ReactNode } from 'react';

import './Badge.css';

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'outline';

export type BadgeSize = 'small' | 'medium' | 'large';

export type BadgeStyle = 'soft' | 'solid' | 'outline' | 'dot';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  badgeStyle?: BadgeStyle;
  children: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  dot?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  fullWidth?: boolean;
}

function Badge({
  variant = 'default',
  size = 'medium',
  badgeStyle = 'soft',
  children,
  leftIcon,
  rightIcon,
  dot = false,
  removable = false,
  onRemove,
  fullWidth = false,
  className = '',
  ...props
}: BadgeProps) {
  const badgeClasses = [
    'badge',
    `badge--${variant}`,
    `badge--${size}`,
    `badge--${badgeStyle}`,
    fullWidth ? 'badge--full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={badgeClasses}
      {...props}
    >
      {dot && (
        <span
          className="badge__dot"
          aria-hidden="true"
        />
      )}

      {leftIcon && (
        <span
          className="badge__icon badge__icon--left"
          aria-hidden="true"
        >
          {leftIcon}
        </span>
      )}

      <span className="badge__content">
        {children}
      </span>

      {rightIcon && (
        <span
          className="badge__icon badge__icon--right"
          aria-hidden="true"
        >
          {rightIcon}
        </span>
      )}

      {removable && (
        <button
          type="button"
          className="badge__remove"
          onClick={onRemove}
          aria-label="Eliminar etiqueta"
          disabled={!onRemove}
        >
          <svg
            viewBox="0 0 16 16"
            width="12"
            height="12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 4L12 12M12 4L4 12"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
}

export default Badge;
