
import {
  BookOpen,
  BrainCircuit,
  Code2,
  Database,
  Layers3,
  Monitor,
  type LucideIcon,
} from 'lucide-react';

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
  className?: string;
}

interface CategoryConfig {
  label: string;
  icon: LucideIcon;
}

const categoryConfig: Record<BlogCategoryType, CategoryConfig> = {
  development: {
    label: 'Desarrollo',
    icon: Code2,
  },
  backend: {
    label: 'Backend',
    icon: Layers3,
  },
  frontend: {
    label: 'Frontend',
    icon: Monitor,
  },
  database: {
    label: 'Bases de datos',
    icon: Database,
  },
  'artificial-intelligence': {
    label: 'Inteligencia artificial',
    icon: BrainCircuit,
  },
  architecture: {
    label: 'Arquitectura',
    icon: BookOpen,
  },
  other: {
    label: 'General',
    icon: Code2,
  },
};

function normalizeCategory(category: string): BlogCategoryType {
  const normalized = category.trim().toLowerCase();

  if (normalized in categoryConfig) {
    return normalized as BlogCategoryType;
  }

  const aliases: Record<string, BlogCategoryType> = {
    'desarrollo': 'development',
    'desarrollo web': 'development',
    'inteligencia artificial': 'artificial-intelligence',
    'ia': 'artificial-intelligence',
    'machine learning': 'artificial-intelligence',
    'bases de datos': 'database',
    'base de datos': 'database',
    'arquitectura de software': 'architecture',
    'programación': 'development',
    'programacion': 'development',
  };

  return aliases[normalized] ?? 'other';
}

export default function BlogCategory({
  category,
  showIcon = true,
  className = '',
}: BlogCategoryProps) {
  const normalizedCategory = normalizeCategory(category);
  const config = categoryConfig[normalizedCategory];
  const CategoryIcon = config.icon;

  return (
    <span
      className={`blog-category blog-category--${normalizedCategory} ${className}`.trim()}
      aria-label={`Categoría: ${config.label}`}
    >
      {showIcon && (
        <CategoryIcon
          className="blog-category__icon"
          size={14}
          strokeWidth={2}
          aria-hidden="true"
        />
      )}

      <span className="blog-category__label">
        {config.label}
      </span>
    </span>
  );
}
