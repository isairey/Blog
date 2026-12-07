
import {
  BookOpen,
  BrainCircuit,
  Code2,
  Database,
  Layers3,
  Monitor,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';

import './BlogCategory.css';

export type BlogCategoryType =
  | 'development'
  | 'backend'
  | 'frontend'
  | 'database'
  | 'artificial-intelligence'
  | 'architecture'
  | 'other';

interface BlogCategoryProps {
  category: BlogCategoryType | string;
  showIcon?: boolean;
  showCode?: boolean;
  className?: string;
  variant?: 'default' | 'compact' | 'outlined';
}

interface CategoryConfig {
  label: string;
  code: string;
  subtitle: string;
  icon: LucideIcon;
}

const categoryConfig: Record<BlogCategoryType, CategoryConfig> = {
  development: {
    label: 'Desarrollo',
    code: 'DEV',
    subtitle: 'PROGRAMMING',
    icon: Code2,
  },
  backend: {
    label: 'Backend',
    code: 'API',
    subtitle: 'SERVER SIDE',
    icon: Layers3,
  },
  frontend: {
    label: 'Frontend',
    code: 'UI',
    subtitle: 'CLIENT SIDE',
    icon: Monitor,
  },
  database: {
    label: 'Bases de datos',
    code: 'DB',
    subtitle: 'DATA STORAGE',
    icon: Database,
  },
  'artificial-intelligence': {
    label: 'Inteligencia artificial',
    code: 'AI',
    subtitle: 'MACHINE LEARNING',
    icon: BrainCircuit,
  },
  architecture: {
    label: 'Arquitectura',
    code: 'ARC',
    subtitle: 'SYSTEM DESIGN',
    icon: BookOpen,
  },
  other: {
    label: 'General',
    code: 'GEN',
    subtitle: 'OTHER TOPICS',
    icon: Code2,
  },
};

const categoryAliases: Record<string, BlogCategoryType> = {
  'desarrollo': 'development',
  'desarrollo web': 'development',
  'desarrollo de software': 'development',
  'programación': 'development',
  'programacion': 'development',

  'inteligencia artificial': 'artificial-intelligence',
  'ia': 'artificial-intelligence',
  'machine learning': 'artificial-intelligence',
  'deep learning': 'artificial-intelligence',
  'computer vision': 'artificial-intelligence',

  'bases de datos': 'database',
  'base de datos': 'database',

  'arquitectura de software': 'architecture',
  'software architecture': 'architecture',

  'servidor': 'backend',
  'desarrollo backend': 'backend',

  'desarrollo frontend': 'frontend',
  'desarrollo front-end': 'frontend',
};

function normalizeCategory(category: string): BlogCategoryType {
  const normalized = category.trim().toLowerCase();

  if (normalized in categoryConfig) {
    return normalized as BlogCategoryType;
  }

  return categoryAliases[normalized] ?? 'other';
}

export default function BlogCategory({
  category,
  showIcon = true,
  showCode = true,
  className = '',
  variant = 'default',
}: BlogCategoryProps) {
  const normalizedCategory = normalizeCategory(category);
  const config = categoryConfig[normalizedCategory];
  const CategoryIcon = config.icon;

  const classes = [
    'blog-category',
    `blog-category--${normalizedCategory}`,
    `blog-category--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      aria-label={`Categoría: ${config.label}`}
    >
      <div className="blog-category__top">
        {showIcon && (
          <span className="blog-category__icon-box">
            <CategoryIcon
              size={21}
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </span>
        )}

        {showCode && (
          <span className="blog-category__code">
            {config.code}
          </span>
        )}
      </div>

      <div className="blog-category__content">
        <span className="blog-category__label">
          {config.label}
        </span>

        <span className="blog-category__subtitle">
          {config.subtitle}
        </span>
      </div>

      <ArrowUpRight
        className="blog-category__arrow"
        size={17}
        strokeWidth={2.5}
        aria-hidden="true"
      />

      <span className="blog-category__index" aria-hidden="true">
        0{Object.keys(categoryConfig).indexOf(normalizedCategory) + 1}
      </span>
    </div>
  );
}
