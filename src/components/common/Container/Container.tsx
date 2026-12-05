
import type {
  CSSProperties,
  ElementType,
  HTMLAttributes,
  ReactNode,
} from 'react';

import './Container.css';

export type ContainerSize =
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | 'full';

export type ContainerDisplay =
  | 'block'
  | 'flex'
  | 'grid';

export type ContainerSpacing =
  | 'none'
  | 'small'
  | 'medium'
  | 'large';

export type ContainerPadding =
  | 'none'
  | 'small'
  | 'medium'
  | 'large';

export interface ContainerProps
  extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: ElementType;
  size?: ContainerSize;
  display?: ContainerDisplay;
  spacing?: ContainerSpacing;
  padding?: ContainerPadding;
  centered?: boolean;
  fluid?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
  gap?: number | string;
  maxWidth?: number | string;
  className?: string;
}

function Container({
  children,
  as: Component = 'div',
  size = 'xl',
  display = 'block',
  spacing = 'none',
  padding = 'medium',
  centered = true,
  fluid = false,
  fullWidth = false,
  fullHeight = false,
  gap,
  maxWidth,
  className = '',
  style,
  ...props
}: ContainerProps) {
  const containerStyle = {
    ...(gap !== undefined && {
      '--container-gap':
        typeof gap === 'number' ? `${gap}px` : gap,
    }),
    ...(maxWidth !== undefined && {
      '--container-custom-width':
        typeof maxWidth === 'number'
          ? `${maxWidth}px`
          : maxWidth,
    }),
    ...style,
  } as CSSProperties;

  const classNames = [
    'container',
    `container--${size}`,
    `container--${display}`,
    `container--spacing-${spacing}`,
    `container--padding-${padding}`,
    centered && 'container--centered',
    fluid && 'container--fluid',
    fullWidth && 'container--full-width',
    fullHeight && 'container--full-height',
    maxWidth !== undefined && 'container--custom-width',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      className={classNames}
      style={containerStyle}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Container;
