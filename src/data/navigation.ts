
/**
 * DevSnow - Navigation Data
 *
 * Centralized navigation configuration for DevBlog.
 *
 * @module data/navigation
 * @author Isai Reyes
 */

// ==========================================
// NAVIGATION TYPES
// ==========================================

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  icon?: string;
  external?: boolean;
  featured?: boolean;
  children?: NavigationItem[];
}

export interface NavigationGroup {
  id: string;
  title: string;
  items: NavigationItem[];
}

// ==========================================
// MAIN NAVIGATION
// ==========================================

export const navigationItems: NavigationItem[] = [
  {
    id: 'home',
    label: 'Inicio',
    href: '#home',
    description: 'Página principal de DevBlog.',
    icon: 'house',
  },
  {
    id: 'about',
    label: 'Sobre mí',
    href: '#about',
    description: 'Conoce mi perfil profesional.',
    icon: 'user',
  },
  {
    id: 'projects',
    label: 'Proyectos',
    href: '#projects',
    description: 'Explora mis proyectos y desarrollos.',
    icon: 'folder-code',
    featured: true,
  },
  {
    id: 'experience',
    label: 'Experiencia',
    href: '#experience',
    description: 'Mi trayectoria profesional y académica.',
    icon: 'briefcase-business',
  },
  {
    id: 'technologies',
    label: 'Tecnologías',
    href: '#technologies',
    description: 'Herramientas y tecnologías que utilizo.',
    icon: 'code',
  },
  {
    id: 'fundamentals',
    label: 'Fundamentos',
    href: '#fundamentals',
    description: 'Conocimientos de ingeniería de software.',
    icon: 'graduation-cap',
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '#blog',
    description: 'Artículos, tutoriales y publicaciones técnicas.',
    icon: 'notebook-text',
  },
  {
    id: 'contact',
    label: 'Contacto',
    href: '#contact',
    description: 'Ponte en contacto conmigo.',
    icon: 'mail',
  },
];

// ==========================================
// FOOTER NAVIGATION
// ==========================================

export const footerNavigation: NavigationItem[] = [
  {
    id: 'footer-home',
    label: 'Inicio',
    href: '#home',
  },
  {
    id: 'footer-about',
    label: 'Sobre mí',
    href: '#about',
  },
  {
    id: 'footer-projects',
    label: 'Proyectos',
    href: '#projects',
  },
  {
    id: 'footer-blog',
    label: 'Blog',
    href: '#blog',
  },
  {
    id: 'footer-contact',
    label: 'Contacto',
    href: '#contact',
  },
];

// ==========================================
// SOCIAL NAVIGATION
// ==========================================

export const socialNavigation: NavigationItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/isairey',
    description: 'Explora mis repositorios y proyectos.',
    icon: 'github',
    external: true,
  },
];

// ==========================================
// NAVIGATION GROUPS
// ==========================================

export const navigationGroups: NavigationGroup[] = [
  {
    id: 'general',
    title: 'General',
    items: [
      {
        id: 'group-home',
        label: 'Inicio',
        href: '#home',
      },
      {
        id: 'group-about',
        label: 'Sobre mí',
        href: '#about',
      },
      {
        id: 'group-experience',
        label: 'Experiencia',
        href: '#experience',
      },
    ],
  },
  {
    id: 'development',
    title: 'Desarrollo',
    items: [
      {
        id: 'group-projects',
        label: 'Proyectos',
        href: '#projects',
      },
      {
        id: 'group-technologies',
        label: 'Tecnologías',
        href: '#technologies',
      },
      {
        id: 'group-fundamentals',
        label: 'Fundamentos',
        href: '#fundamentals',
      },
    ],
  },
  {
    id: 'community',
    title: 'Comunidad',
    items: [
      {
        id: 'group-blog',
        label: 'Blog',
        href: '#blog',
      },
      {
        id: 'group-contact',
        label: 'Contacto',
        href: '#contact',
      },
    ],
  },
];

// ==========================================
// NAVIGATION HELPERS
// ==========================================

/**
 * Returns all main navigation items.
 */
export const getNavigationItems = (): NavigationItem[] => {
  return navigationItems;
};

/**
 * Returns footer navigation items.
 */
export const getFooterNavigation = (): NavigationItem[] => {
  return footerNavigation;
};

/**
 * Returns social navigation items.
 */
export const getSocialNavigation = (): NavigationItem[] => {
  return socialNavigation;
};

/**
 * Returns all navigation groups.
 */
export const getNavigationGroups = (): NavigationGroup[] => {
  return navigationGroups;
};

/**
 * Finds a navigation item by its ID.
 */
export const getNavigationItemById = (
  id: string
): NavigationItem | undefined => {
  return navigationItems.find((item) => item.id === id);
};

/**
 * Finds a navigation item by its URL.
 */
export const getNavigationItemByHref = (
  href: string
): NavigationItem | undefined => {
  return navigationItems.find((item) => item.href === href);
};

/**
 * Returns featured navigation items.
 */
export const getFeaturedNavigationItems = (): NavigationItem[] => {
  return navigationItems.filter((item) => item.featured);
};

/**
 * Checks whether a navigation item is external.
 */
export const isExternalNavigation = (
  item: NavigationItem
): boolean => {
  return item.external === true;
};

/**
 * Returns the total number of navigation items.
 */
export const getNavigationCount = (): number => {
  return navigationItems.length;
};

export default navigationItems;
