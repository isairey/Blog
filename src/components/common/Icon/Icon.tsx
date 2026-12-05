
import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';

export type IconSize =
  | 'xs'
  | 'small'
  | 'medium'
  | 'large'
  | 'xl'
  | '2xl';

export interface IconProps {
  icon: LucideIcon;
  size?: IconSize | number;
  color?: string;
  strokeWidth?: number;
  rotate?: number;
  spin?: boolean;
  className?: string;
  label?: string;
  decorative?: boolean;
}

const ICON_SIZES: Record<IconSize, number> = {
  xs: 12,
  small: 16,
  medium: 20,
  large: 24,
  xl: 32,
  '2xl': 40,
};

function Icon({
  icon: IconComponent,
  size = 'medium',
  color = 'currentColor',
  strokeWidth = 2,
  rotate = 0,
  spin = false,
  className = '',
  label,
  decorative = true,
}: IconProps) {
  const iconSize =
    typeof size === 'number' ? size : ICON_SIZES[size];

  const iconClasses = [
    'icon',
    spin ? 'icon--spin' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconStyle: CSSProperties = {
    display: 'inline-block',
    flexShrink: 0,
    color,
    transform: rotate ? `rotate(${rotate}deg)` : undefined,
    animation: spin ? 'icon-spin 1s linear infinite' : undefined,
    verticalAlign: 'middle',
  };

  return (
    <IconComponent
      size={iconSize}
      color={color}
      strokeWidth={strokeWidth}
      className={iconClasses}
      style={iconStyle}
      aria-hidden={decorative || !label ? true : undefined}
      aria-label={!decorative ? label : undefined}
      role={!decorative && label ? 'img' : undefined}
      focusable="false"
    />
  );
}

export default Icon;
