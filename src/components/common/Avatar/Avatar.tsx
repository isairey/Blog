
import {
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
} from 'react';

import './Avatar.css';

export type AvatarSize =
  | 'xs'
  | 'small'
  | 'medium'
  | 'large'
  | 'xl'
  | '2xl';

export type AvatarShape = 'circle' | 'square' | 'rounded';

export type AvatarStatus =
  | 'online'
  | 'offline'
  | 'busy'
  | 'away';

export interface AvatarProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'onError'> {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: AvatarStatus;
  fallback?: ReactNode;
  showStatus?: boolean;
  bordered?: boolean;
  onImageError?: () => void;
}

export interface AvatarGroupProps {
  children: ReactNode;
  max?: number;
  size?: AvatarSize;
  shape?: AvatarShape;
  className?: string;
}

function getInitials(name?: string): string {
  if (!name?.trim()) {
    return '?';
  }

  const words = name.trim().split(/\s+/);

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

function Avatar({
  src,
  alt,
  name,
  size = 'medium',
  shape = 'circle',
  status,
  fallback,
  showStatus = true,
  bordered = false,
  className = '',
  onImageError,
  ...props
}: AvatarProps) {
  const [imageError, setImageError] = useState(false);

  const hasImage = Boolean(src) && !imageError;

  const avatarClasses = [
    'avatar',
    `avatar--${size}`,
    `avatar--${shape}`,
    bordered ? 'avatar--bordered' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleImageError = () => {
    setImageError(true);
    onImageError?.();
  };

  return (
    <span
      className={avatarClasses}
      role="img"
      aria-label={alt || name || 'Avatar'}
    >
      {hasImage ? (
        <img
          {...props}
          className="avatar__image"
          src={src}
          alt=""
          loading={props.loading ?? 'lazy'}
          onError={handleImageError}
        />
      ) : (
        <span className="avatar__fallback" aria-hidden="true">
          {fallback ?? getInitials(name)}
        </span>
      )}

      {showStatus && status && (
        <span
          className={`avatar__status avatar__status--${status}`}
          role="presentation"
        />
      )}
    </span>
  );
}

export function AvatarGroup({
  children,
  max = 4,
  size = 'medium',
  shape = 'circle',
  className = '',
}: AvatarGroupProps) {
  const avatars = Array.isArray(children) ? children : [children];

  const visibleAvatars = avatars.slice(0, max);
  const remaining = Math.max(0, avatars.length - max);

  return (
    <div
      className={[
        'avatar-group',
        `avatar-group--${size}`,
        `avatar-group--${shape}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {visibleAvatars}

      {remaining > 0 && (
        <span
          className={[
            'avatar avatar--counter',
            `avatar--${size}`,
            `avatar--${shape}`,
          ].join(' ')}
          aria-label={`${remaining} usuarios más`}
        >
          +{remaining}
        </span>
      )}
    </div>
  );
}

export default Avatar;
