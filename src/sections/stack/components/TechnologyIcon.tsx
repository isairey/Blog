
import { useState } from 'react';
import {
  Code2,
  ImageOff,
  type LucideIcon,
} from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import './TechnologyIcon.css';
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
  springboot: {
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
  fastapi: {
    url: 'https://cdn.simpleicons.org/fastapi/009688',
    background: '#E5F5F2',
  },
  postman: {
    url: 'https://cdn.simpleicons.org/postman/FF6C37',
    background: '#FCEDE6',
  },
  vite: {
    url: 'https://cdn.simpleicons.org/vite/646CFF',
    background: '#EFEDFF',
  },
  npm: {
    url: 'https://cdn.simpleicons.org/npm/CB3837',
    background: '#FBEAEA',
  },
  firebase: {
    url: 'https://cdn.simpleicons.org/firebase/FFCA28',
    background: '#FFF7DF',
  },
  flutter: {
    url: 'https://cdn.simpleicons.org/flutter/02569B',
    background: '#E8F3FA',
  },
  tailwindcss: {
    url: 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
    background: '#E4F8FC',
  },
  redux: {
    url: 'https://cdn.simpleicons.org/redux/764ABC',
    background: '#F0EAF9',
  },
  tensorflow: {
    url: 'https://cdn.simpleicons.org/tensorflow/FF6F00',
    background: '#FFF0E2',
  },
  pytorch: {
    url: 'https://cdn.simpleicons.org/pytorch/EE4C2C',
    background: '#FCEBE7',
  },
  opencv: {
    url: 'https://cdn.simpleicons.org/opencv/5C3EE8',
    background: '#EEEAFE',
  },
  pandas: {
    url: 'https://cdn.simpleicons.org/pandas/150458',
    background: '#EFECF8',
  },
  numpy: {
    url: 'https://cdn.simpleicons.org/numpy/013243',
    background: '#E7F0F4',
  },
  vscode: {
    url: 'https://cdn.simpleicons.org/visualstudiocode/007ACC',
    background: '#E7F2FA',
  },
  intellijidea: {
    url: 'https://cdn.simpleicons.org/intellijidea/000000',
    background: '#EEEEEE',
  },
};

function normalizeTechnologyName(name: string): string {
  return name
    .toLowerCase()
    .trim()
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

  const iconClasses = [
    'technology-icon',
    `technology-icon--${size}`,
    showBackground ? 'technology-icon--background' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconStyle: CSSProperties | undefined = backgroundColor
    ? { backgroundColor }
    : undefined;

  return (
    <span
      className={iconClasses}
      style={iconStyle}
      role="img"
      aria-label={alt || `Logo de ${name}`}
      title={name}
    >
      {icon ? (
        <span className="technology-icon__custom">
          {icon}
        </span>
      ) : shouldShowImage ? (
        <img
          key={imageSource}
          className="technology-icon__image"
          src={imageSource}
          alt=""
          loading="lazy"
          decoding="async"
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

