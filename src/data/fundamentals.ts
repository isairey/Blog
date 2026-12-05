
/**
 * DevBlog - Engineering Fundamentals
 *
 * Core computer science and software engineering knowledge.
 */

export interface FundamentalTopic {
  id: string;
  name: string;
  description: string;
  category: FundamentalCategory;
  concepts: string[];
  proficiency: 'basic' | 'intermediate' | 'advanced';
  featured?: boolean;
}

export const FundamentalCategory = {
  SOFTWARE_ENGINEERING: 'software-engineering',
  PROGRAMMING: 'programming',
  DATABASES: 'databases',
  ARCHITECTURE: 'architecture',
  NETWORKS: 'networks',
  OPERATING_SYSTEMS: 'operating-systems',
  SECURITY: 'security',
  DEVOPS: 'devops',
  ARTIFICIAL_INTELLIGENCE: 'artificial-intelligence',
} as const;

export type FundamentalCategory =
  (typeof FundamentalCategory)[keyof typeof FundamentalCategory];

export const fundamentals: FundamentalTopic[] = [
  // ==========================================
  // SOFTWARE ENGINEERING
  // ==========================================
  {
    id: 'software-engineering',
    name: 'Ingeniería de Software',
    description:
      'Principios, metodologías y buenas prácticas para diseñar, desarrollar y mantener sistemas de software.',
    category: FundamentalCategory.SOFTWARE_ENGINEERING,
    concepts: [
      'Ciclo de vida del software (SDLC)',
      'Análisis y levantamiento de requisitos',
      'Metodologías ágiles',
      'Scrum y Kanban',
      'Clean Code',
      'SOLID',
      'DRY y KISS',
      'Control de versiones con Git',
      'Pruebas unitarias e integración',
      'Documentación técnica',
    ],
    proficiency: 'intermediate',
    featured: true,
  },

  // ==========================================
  // PROGRAMMING
  // ==========================================
  {
    id: 'programming-paradigms',
    name: 'Fundamentos de Programación',
    description:
      'Conocimientos esenciales sobre lógica computacional, estructuras de datos y paradigmas de programación.',
    category: FundamentalCategory.PROGRAMMING,
    concepts: [
      'Programación orientada a objetos (POO)',
      'Programación funcional',
      'Estructuras de datos',
      'Algoritmos',
      'Recursividad',
      'Complejidad temporal y espacial',
      'Manejo de excepciones',
      'Principios de tipado',
      'Patrones de diseño',
    ],
    proficiency: 'advanced',
    featured: true,
  },

  // ==========================================
  // DATABASES
  // ==========================================
  {
    id: 'relational-databases',
    name: 'Bases de Datos Relacionales',
    description:
      'Diseño, modelado y administración de bases de datos relacionales orientadas a mantener la integridad y consistencia de la información.',
    category: FundamentalCategory.DATABASES,
    concepts: [
      'Modelado entidad-relación',
      'Normalización (1NF, 2NF y 3NF)',
      'Diseño de esquemas relacionales',
      'SQL',
      'Joins y subconsultas',
      'Índices',
      'Vistas',
      'Procedimientos almacenados',
      'Transacciones ACID',
      'Integridad referencial',
      'Optimización de consultas',
    ],
    proficiency: 'advanced',
    featured: true,
  },

  {
    id: 'non-relational-databases',
    name: 'Bases de Datos NoSQL',
    description:
      'Comprensión de modelos de almacenamiento no relacional y sus aplicaciones en sistemas modernos.',
    category: FundamentalCategory.DATABASES,
    concepts: [
      'Bases de datos documentales',
      'Modelado de documentos',
      'Colecciones y documentos',
      'Consistencia de datos',
      'Escalabilidad horizontal',
      'Diferencias entre SQL y NoSQL',
    ],
    proficiency: 'intermediate',
  },

  // ==========================================
  // ARCHITECTURE
  // ==========================================
  {
    id: 'software-architecture',
    name: 'Arquitectura de Software',
    description:
      'Diseño de estructuras de software mantenibles, escalables y organizadas mediante separación de responsabilidades.',
    category: FundamentalCategory.ARCHITECTURE,
    concepts: [
      'Arquitectura en capas',
      'Arquitectura cliente-servidor',
      'Arquitectura MVC',
      'Arquitectura REST',
      'Monolitos modulares',
      'Microservicios',
      'Inyección de dependencias',
      'Separación de responsabilidades',
      'Domain-Driven Design (DDD)',
      'Patrones de diseño',
    ],
    proficiency: 'intermediate',
    featured: true,
  },

  {
    id: 'api-design',
    name: 'Diseño de APIs',
    description:
      'Diseño e implementación de interfaces de comunicación entre aplicaciones y servicios.',
    category: FundamentalCategory.ARCHITECTURE,
    concepts: [
      'Principios REST',
      'Métodos HTTP',
      'Códigos de estado HTTP',
      'JSON',
      'Autenticación y autorización',
      'JWT',
      'Validación de solicitudes',
      'Manejo uniforme de errores',
      'Versionado de APIs',
      'Documentación OpenAPI',
    ],
    proficiency: 'advanced',
    featured: true,
  },

  // ==========================================
  // NETWORKS
  // ==========================================
  {
    id: 'computer-networks',
    name: 'Redes y Comunicaciones',
    description:
      'Fundamentos de comunicación entre dispositivos, servicios y sistemas distribuidos.',
    category: FundamentalCategory.NETWORKS,
    concepts: [
      'Modelo OSI',
      'Modelo TCP/IP',
      'Direcciones IPv4 e IPv6',
      'Subnetting',
      'DNS',
      'DHCP',
      'HTTP y HTTPS',
      'TCP y UDP',
      'Puertos y sockets',
      'Enrutamiento',
      'Firewalls',
    ],
    proficiency: 'intermediate',
    featured: true,
  },

  // ==========================================
  // OPERATING SYSTEMS
  // ==========================================
  {
    id: 'operating-systems',
    name: 'Sistemas Operativos',
    description:
      'Comprensión de los mecanismos internos de los sistemas operativos y administración de recursos computacionales.',
    category: FundamentalCategory.OPERATING_SYSTEMS,
    concepts: [
      'Procesos e hilos',
      'Administración de memoria',
      'Sistemas de archivos',
      'Permisos y usuarios',
      'Concurrencia',
      'Terminal y línea de comandos',
      'Administración de servicios',
      'Linux',
      'Windows',
      'Variables de entorno',
    ],
    proficiency: 'intermediate',
  },

  // ==========================================
  // SECURITY
  // ==========================================
  {
    id: 'cybersecurity',
    name: 'Ciberseguridad',
    description:
      'Principios de seguridad informática aplicados al desarrollo de software y protección de sistemas.',
    category: FundamentalCategory.SECURITY,
    concepts: [
      'Tríada CIA (Confidencialidad, Integridad y Disponibilidad)',
      'Autenticación y autorización',
      'Hashing y cifrado',
      'JWT y OAuth 2.0',
      'Gestión de sesiones',
      'Control de acceso basado en roles (RBAC)',
      'Validación y sanitización de datos',
      'SQL Injection',
      'Cross-Site Scripting (XSS)',
      'Cross-Site Request Forgery (CSRF)',
      'Principio de mínimo privilegio',
    ],
    proficiency: 'intermediate',
    featured: true,
  },

  // ==========================================
  // DEVOPS
  // ==========================================
  {
    id: 'devops',
    name: 'DevOps e Infraestructura',
    description:
      'Fundamentos para automatizar, contenerizar y administrar entornos de desarrollo y producción.',
    category: FundamentalCategory.DEVOPS,
    concepts: [
      'Git y GitHub',
      'Docker',
      'Contenedores e imágenes',
      'Docker Compose',
      'Variables de entorno',
      'Configuración de ambientes',
      'CI/CD',
      'Integración y despliegue continuo',
      'Logs y monitoreo',
      'Gestión de dependencias',
    ],
    proficiency: 'intermediate',
    featured: true,
  },

  // ==========================================
  // ARTIFICIAL INTELLIGENCE
  // ==========================================
  {
    id: 'artificial-intelligence',
    name: 'Inteligencia Artificial',
    description:
      'Fundamentos de aprendizaje automático y procesamiento computacional de información.',
    category: FundamentalCategory.ARTIFICIAL_INTELLIGENCE,
    concepts: [
      'Fundamentos de Machine Learning',
      'Aprendizaje supervisado',
      'Aprendizaje no supervisado',
      'Clasificación y regresión',
      'Preparación de datos',
      'Entrenamiento y evaluación de modelos',
      'Métricas de evaluación',
      'Validación de modelos',
      'Fundamentos de Deep Learning',
      'Visión por computadora',
    ],
    proficiency: 'basic',
  },
];

/**
 * Returns all fundamentals.
 */
export const getFundamentals = (): FundamentalTopic[] => {
  return fundamentals;
};

/**
 * Returns fundamentals filtered by category.
 */
export const getFundamentalsByCategory = (
  category: FundamentalCategory
): FundamentalTopic[] => {
  return fundamentals.filter(
    (fundamental) => fundamental.category === category
  );
};

/**
 * Returns only featured fundamentals.
 */
export const getFeaturedFundamentals = (): FundamentalTopic[] => {
  return fundamentals.filter(
    (fundamental) => fundamental.featured
  );
};

/**
 * Returns the total number of fundamental topics.
 */
export const getFundamentalsCount = (): number => {
  return fundamentals.length;
};

export default fundamentals;
