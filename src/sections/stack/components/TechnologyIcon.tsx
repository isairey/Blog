
import { useState } from 'react';
import {
  Code2,
  ImageOff,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';

export type TechnologyIconSize = 'small' | 'medium' | 'large';

interface TechnologyIconProps {
  name: string;
  icon?: ReactNode;
  iconUrl?: string;
  fallbackIcon?: LucideIcon;
  size?: TechnologyIconSize;
  alt?: string;
  showBackground?: boolean;
  className?: string;
}

interface IconConfig {
  url: string;
  background: string;
}

const technologyIcons: Record<string, IconConfig> = {
  react: {
    url: 'https://cdn.simpleicons.org/react/61DAFB',
    background: '#E8F8FC',
  },
  nextjs: {
    url: 'https://cdn.simpleicons.org/nextdotjs/000000',
    background: '#F0F0F0',
  },
  vue: {
    url: 'https://cdn.simpleicons.org/vuedotjs/4FC08D',
    background: '#E8F8EF',
  },
  angular: {
    url: 'https://cdn.simpleicons.org/angular/DD0031',
    background: '#FCE9EE',
  },
  typescript: {
    url: 'https://cdn.simpleicons.org/typescript/3178C6',
    background: '#E8F1FC',
  },
  javascript: {
    url: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    background: '#FFFBE5',
  },
  html: {
    url: 'https://cdn.simpleicons.org/html5/E34F26',
    background: '#FCEDE7',
  },
  css: {
    url: 'https://cdn.simpleicons.org/css/663399',
    background: '#F0EAF8',
  },
  java: {
    url: 'https://cdn.simpleicons.org/openjdk/000000',
    background: '#F0F0F0',
  },
  spring: {
    url: 'https://cdn.simpleicons.org/spring/6DB33F',
    background: '#EFF8E9',
  },
  'spring-boot': {
    url: 'https://cdn.simpleicons.org/springboot/6DB33F',
    background: '#EFF8E9',
  },
  nodejs: {
    url: 'https://cdn.simpleicons.org/nodedotjs/339933',
    background: '#EAF5EA',
  },
  express: {
    url: 'https://cdn.simpleicons.org/express/000000',
    background: '#F0F0F0',
  },
  python: {
    url: 'https://cdn.simpleicons.org/python/3776AB',
    background: '#EAF1F8',
  },
  postgresql: {
    url: 'https://cdn.simpleicons.org/postgresql/4169E1',
    background: '#E9EDFC',
  },
  mysql: {
    url: 'https://cdn.simpleicons.org/mysql/4479A1',
    background: '#EAF1F7',
  },
  mongodb: {
    url: 'https://cdn.simpleicons.org/mongodb/47A248',
    background: '#EAF5E9',
  },
  git: {
    url: 'https://cdn.simpleicons.org/git/F05032',
    background: '#FCECE8',
  },
  github: {
    url: 'https://cdn.simpleicons.org/github/181717',
    background: '#EEEEEE',
  },
  docker: {
    url: 'https://cdn.simpleicons.org/docker/2496ED',
    background: '#E9F4FC',
  },
  maven: {
    url: 'https://cdn.simpleicons.org/apachemaven/C71A36',
    background: '#F9E9ED',
  },
  linux: {
    url: 'https://cdn.simpleicons.org/linux/FCC624',
    background: '#FFF9E5',
  },
};

function normalizeTechnologyName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '')
    .replace(/\.js$/i, '')
    .replace(/[^a-z0-9]/g, '');
}

function TechnologyIcon({
  name,
  icon,
  iconUrl,
  fallbackIcon: FallbackIcon = Code2,
  size = 'medium',
  alt,
  showBackground = true,
  className = '',
}: TechnologyIconProps) {
  const [imageError, setImageError] = useState(false);

  const normalizedName = normalizeTechnologyName(name);
  const config = technologyIcons[normalizedName];

  const imageSource = iconUrl || config?.url;
  const shouldShowImage = Boolean(imageSource) && !imageError;

  const backgroundColor = showBackground
    ? config?.background
    : undefined;

  return (
    <span
      className={[
        'technology-icon',
        `technology-icon--${size}`,
        showBackground ? 'technology-icon--background' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={
        backgroundColor
          ? { backgroundColor }
          : undefined
      }
      role="img"
      aria-label={alt || `Logo de ${name}`}
    >
      {icon ? (
        <span className="technology-icon__custom">
          {icon}
        </span>
      ) : shouldShowImage ? (
        <img
          className="technology-icon__image"
          src={imageSource}
          alt=""
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : imageSource ? (
        <ImageOff
          className="technology-icon__fallback"
          size={22}
          aria-hidden="true"
        />
      ) : (
        <FallbackIcon
          className="technology-icon__fallback"
          size={22}
          aria-hidden="true"
        />
      )}
    </span>
  );
}

export default TechnologyIcon;
