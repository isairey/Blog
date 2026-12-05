
import type {
  CSSProperties,
  HTMLAttributes,
  ReactNode,
} from 'react';

export type SkeletonVariant =
  | 'text'
  | 'circular'
  | 'rectangular'
  | 'rounded';

export type SkeletonAnimation =
  | 'pulse'
  | 'wave'
  | 'none';

export interface SkeletonProps
  extends HTMLAttributes<HTMLSpanElement> {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  width?: number | string;
  height?: number | string;
  lines?: number;
  gap?: number | string;
  circle?: boolean;
  className?: string;
}

function Skeleton({
  variant = 'text',
  animation = 'pulse',
  width,
  height,
  lines = 1,
  gap = 8,
  circle = false,
  className = '',
  style,
  ...props
}: SkeletonProps) {
  const dimensions: CSSProperties = {
    ...(width !== undefined && {
      width: typeof width === 'number' ? `${width}px` : width,
    }),
    ...(height !== undefined && {
      height: typeof height === 'number' ? `${height}px` : height,
    }),
    ...style,
  };

  const resolvedVariant = circle ? 'circular' : variant;

  const classNames = [
    'skeleton',
    `skeleton--${resolvedVariant}`,
    `skeleton--${animation}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (resolvedVariant === 'text' && lines > 1) {
    return (
      <span
        className={`skeleton-group ${className}`}
        style={{ gap }}
        aria-hidden="true"
      >
        {Array.from({ length: Math.max(1, Math.floor(lines)) }).map(
          (_, index) => (
            <span
              key={index}
              className={[
                'skeleton',
                'skeleton--text',
                `skeleton--${animation}`,
                index === lines - 1
                  ? 'skeleton--last-line'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{
                ...dimensions,
                width:
                  index === lines - 1
                    ? '75%'
                    : dimensions.width ?? '100%',
              }}
            />
          ),
        )}
      </span>
    );
  }

  return (
    <span
      className={classNames}
      style={dimensions}
      aria-hidden="true"
      {...props}
    />
  );
}

/* =========================================
   SKELETON TEXT
========================================= */

export interface SkeletonTextProps {
  lines?: number;
  width?: number | string;
  gap?: number | string;
  animation?: SkeletonAnimation;
  className?: string;
}

export function SkeletonText({
  lines = 3,
  width = '100%',
  gap = 10,
  animation = 'pulse',
  className = '',
}: SkeletonTextProps) {
  return (
    <Skeleton
      variant="text"
      lines={lines}
      width={width}
      gap={gap}
      animation={animation}
      className={className}
    />
  );
}

/* =========================================
   SKELETON AVATAR
========================================= */

export interface SkeletonAvatarProps {
  size?: number | string;
  animation?: SkeletonAnimation;
  className?: string;
}

export function SkeletonAvatar({
  size = 48,
  animation = 'pulse',
  className = '',
}: SkeletonAvatarProps) {
  return (
    <Skeleton
      variant="circular"
      width={size}
      height={size}
      animation={animation}
      className={className}
    />
  );
}

/* =========================================
   SKELETON IMAGE
========================================= */

export interface SkeletonImageProps {
  width?: number | string;
  height?: number | string;
  animation?: SkeletonAnimation;
  className?: string;
}

export function SkeletonImage({
  width = '100%',
  height = 200,
  animation = 'pulse',
  className = '',
}: SkeletonImageProps) {
  return (
    <Skeleton
      variant="rounded"
      width={width}
      height={height}
      animation={animation}
      className={className}
    />
  );
}

/* =========================================
   SKELETON CARD
========================================= */

export interface SkeletonCardProps {
  animation?: SkeletonAnimation;
  className?: string;
  showImage?: boolean;
  showAvatar?: boolean;
  textLines?: number;
}

export function SkeletonCard({
  animation = 'pulse',
  className = '',
  showImage = true,
  showAvatar = true,
  textLines = 3,
}: SkeletonCardProps) {
  return (
    <div
      className={`skeleton-card ${className}`}
      aria-hidden="true"
    >
      {showImage && (
        <SkeletonImage
          height={180}
          animation={animation}
        />
      )}

      <div className="skeleton-card__body">
        <Skeleton
          width="35%"
          height={12}
          animation={animation}
        />

        <Skeleton
          width="85%"
          height={22}
          animation={animation}
        />

        <SkeletonText
          lines={textLines}
          animation={animation}
        />

        {showAvatar && (
          <div className="skeleton-card__author">
            <SkeletonAvatar
              size={36}
              animation={animation}
            />

            <div className="skeleton-card__author-info">
              <Skeleton
                width={110}
                height={10}
                animation={animation}
              />

              <Skeleton
                width={75}
                height={8}
                animation={animation}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================
   SKELETON WRAPPER
========================================= */

export interface SkeletonWrapperProps {
  loading: boolean;
  fallback?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SkeletonWrapper({
  loading,
  fallback,
  children,
  className = '',
}: SkeletonWrapperProps) {
  if (loading) {
    return (
      <div className={className} aria-busy="true">
        {fallback ?? <SkeletonCard />}
      </div>
    );
  }

  return <>{children}</>;
}

export default Skeleton;
