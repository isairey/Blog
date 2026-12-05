
import type { CSSProperties, HTMLAttributes } from 'react';

export type SpinnerSize = 'xs' | 'small' | 'medium' | 'large' | 'xl';

export type SpinnerVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'white'
  | 'current';

export type SpinnerType =
  | 'circular'
  | 'dots'
  | 'bars';

export interface SpinnerProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'color'> {
  size?: SpinnerSize | number;
  variant?: SpinnerVariant;
  type?: SpinnerType;
  color?: string;
  label?: string;
  visible?: boolean;
  thickness?: number;
  className?: string;
}

const sizeMap: Record<SpinnerSize, number> = {
  xs: 14,
  small: 18,
  medium: 24,
  large: 32,
  xl: 44,
};

function Spinner({
  size = 'medium',
  variant = 'primary',
  type = 'circular',
  color,
  label = 'Cargando...',
  visible = true,
  thickness = 3,
  className = '',
  style,
  ...props
}: SpinnerProps) {
  if (!visible) return null;

  const resolvedSize =
    typeof size === 'number' ? size : sizeMap[size];

  const spinnerStyle = {
    '--spinner-size': `${resolvedSize}px`,
    '--spinner-color':
      color ?? `var(--spinner-${variant}, var(--color-primary, #6366f1))`,
    '--spinner-thickness': `${thickness}px`,
    ...style,
  } as CSSProperties;

  const classNames = [
    'spinner',
    `spinner--${type}`,
    `spinner--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={classNames}
      style={spinnerStyle}
      role="status"
      aria-label={label}
      {...props}
    >
      {type === 'circular' && (
        <span className="spinner__circle" aria-hidden="true" />
      )}

      {type === 'dots' && (
        <span className="spinner__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}

      {type === 'bars' && (
        <span className="spinner__bars" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
      )}

      <span className="spinner__label">{label}</span>
    </span>
  );
}

export default Spinner;
