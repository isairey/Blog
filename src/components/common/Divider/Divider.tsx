
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';

export type DividerVariant =
  | 'solid'
  | 'dashed'
  | 'dotted';

export type DividerSpacing =
  | 'none'
  | 'small'
  | 'medium'
  | 'large';

export interface DividerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  orientation?: DividerOrientation;
  variant?: DividerVariant;
  spacing?: DividerSpacing;
  thickness?: number;
  color?: string;
  label?: ReactNode;
  labelPosition?: 'left' | 'center' | 'right';
  decorative?: boolean;
  className?: string;
}

const spacingMap: Record<DividerSpacing, string> = {
  none: '0',
  small: '8px',
  medium: '16px',
  large: '24px',
};

function Divider({
  orientation = 'horizontal',
  variant = 'solid',
  spacing = 'medium',
  thickness = 1,
  color,
  label,
  labelPosition = 'center',
  decorative = true,
  className = '',
  style,
  ...props
}: DividerProps) {
  const dividerStyle = {
    '--divider-thickness': `${thickness}px`,
    '--divider-color':
      color ?? 'var(--color-border, #e5e5e5)',
    '--divider-spacing': spacingMap[spacing],
    ...style,
  } as CSSProperties;

  const classNames = [
    'divider',
    `divider--${orientation}`,
    `divider--${variant}`,
    `divider--spacing-${spacing}`,
    label && 'divider--with-label',
    label && `divider--label-${labelPosition}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const accessibilityProps = decorative
    ? { 'aria-hidden': true as const }
    : {
        role: 'separator' as const,
        'aria-orientation': orientation,
      };

  return (
    <div
      className={classNames}
      style={dividerStyle}
      {...accessibilityProps}
      {...props}
    >
      {label ? (
        <>
          <span className="divider__line" />
          <span className="divider__label">
            {label}
          </span>
          <span className="divider__line" />
        </>
      ) : (
        <span className="divider__line" />
      )}
    </div>
  );
}

export default Divider;
