
import FundamentalCard, {
  type Fundamental,
} from './FundamentalCard';

export type FundamentalCategory =
  | 'programming'
  | 'engineering'
  | 'architecture';

interface FundamentalGridProps {
  category: FundamentalCategory;
  fundamentals?: Fundamental[];
  showDescriptions?: boolean;
  showLevels?: boolean;
  showTags?: boolean;
  columns?: 2 | 3 | 4;
  className?: string;
}

const fundamentalsByCategory: Record<
  FundamentalCategory,
  Fundamental[]
> = {
  programming: [
    {
      id: 'object-oriented-programming',
      title: 'Programación orientada a objetos',
      description:
        'Aplicación de clases, objetos, encapsulamiento, herencia y polimorfismo para desarrollar soluciones mantenibles.',
      category: 'Paradigmas',
      level: 'advanced',
      tags: ['POO', 'SOLID', 'Abstracción'],
      featured: true,
    },
    {
      id: 'data-structures',
      title: 'Estructuras de datos',
      description:
        'Organización y manipulación eficiente de información mediante estructuras y colecciones.',
      category: 'Fundamentos',
      level: 'intermediate',
      tags: ['Arrays', 'Listas', 'Mapas', 'Árboles'],
    },
    {
      id: 'algorithms',
      title: 'Algoritmos',
      description:
        'Diseño y análisis de soluciones computacionales considerando eficiencia, complejidad y optimización.',
      category: 'Fundamentos',
      level: 'intermediate',
      tags: ['Lógica', 'Big O', 'Optimización'],
    },
    {
      id: 'functional-programming',
      title: 'Programación funcional',
      description:
        'Uso de funciones puras, inmutabilidad y composición para construir código predecible.',
      category: 'Paradigmas',
      level: 'intermediate',
      tags: ['Inmutabilidad', 'Funciones puras'],
    },
    {
      id: 'clean-code',
      title: 'Clean Code',
      description:
        'Escritura de código legible, organizado y fácil de mantener mediante buenas prácticas.',
      category: 'Buenas prácticas',
      level: 'advanced',
      tags: ['SOLID', 'DRY', 'KISS'],
    },
    {
      id: 'design-patterns',
      title: 'Patrones de diseño',
      description:
        'Aplicación de soluciones reutilizables a problemas comunes en el diseño de software.',
      category: 'Diseño',
      level: 'intermediate',
      tags: ['Factory', 'Strategy', 'Observer'],
    },
  ],

  engineering: [
    {
      id: 'software-development',
      title: 'Ciclo de vida del software',
      description:
        'Comprensión de las etapas de análisis, diseño, desarrollo, pruebas, despliegue y mantenimiento.',
      category: 'Procesos',
      level: 'advanced',
      tags: ['SDLC', 'Requerimientos', 'Mantenimiento'],
    },
    {
      id: 'version-control',
      title: 'Control de versiones',
      description:
        'Gestión del historial de cambios y colaboración mediante sistemas de control de versiones.',
      category: 'Herramientas',
      level: 'advanced',
      tags: ['Git', 'GitHub', 'Branches'],
    },
    {
      id: 'testing',
      title: 'Pruebas de software',
      description:
        'Validación del comportamiento y la calidad del software mediante diferentes niveles de pruebas.',
      category: 'Calidad',
      level: 'intermediate',
      tags: ['Unitarias', 'Integración', 'E2E'],
    },
    {
      id: 'agile-methodologies',
      title: 'Metodologías ágiles',
      description:
        'Organización del trabajo mediante iteraciones, entregas incrementales y colaboración continua.',
      category: 'Procesos',
      level: 'intermediate',
      tags: ['Scrum', 'Kanban', 'Sprints'],
    },
    {
      id: 'debugging',
      title: 'Depuración y análisis',
      description:
        'Identificación, diagnóstico y resolución sistemática de errores en aplicaciones.',
      category: 'Calidad',
      level: 'advanced',
      tags: ['Debugging', 'Logs', 'Profiling'],
    },
    {
      id: 'documentation',
      title: 'Documentación técnica',
      description:
        'Comunicación de decisiones, estructuras, configuraciones y funcionamiento de los sistemas.',
      category: 'Buenas prácticas',
      level: 'intermediate',
      tags: ['README', 'API Docs', 'Diagramas'],
    },
  ],

  architecture: [
    {
      id: 'clean-architecture',
      title: 'Clean Architecture',
      description:
        'Separación de responsabilidades y reglas de negocio para construir sistemas independientes de frameworks.',
      category: 'Arquitectura',
      level: 'intermediate',
      tags: ['Use Cases', 'Entities', 'Dependency Rule'],
      featured: true,
    },
    {
      id: 'mvc',
      title: 'Modelo-Vista-Controlador',
      description:
        'Separación de la presentación, la lógica de control y la gestión de datos de una aplicación.',
      category: 'Patrones',
      level: 'advanced',
      tags: ['Model', 'View', 'Controller'],
    },
    {
      id: 'rest-api',
      title: 'Diseño de APIs REST',
      description:
        'Construcción de interfaces HTTP mediante recursos, métodos, códigos de estado y contratos consistentes.',
      category: 'Backend',
      level: 'advanced',
      tags: ['HTTP', 'JSON', 'OpenAPI'],
    },
    {
      id: 'microservices',
      title: 'Microservicios',
      description:
        'Diseño de sistemas distribuidos mediante servicios independientes y responsabilidades delimitadas.',
      category: 'Sistemas distribuidos',
      level: 'intermediate',
      tags: ['Servicios', 'Comunicación', 'Escalabilidad'],
    },
    {
      id: 'database-design',
      title: 'Diseño de bases de datos',
      description:
        'Modelado de información, relaciones, restricciones y normalización para garantizar integridad.',
      category: 'Datos',
      level: 'advanced',
      tags: ['SQL', 'Normalización', '3NF'],
    },
    {
      id: 'layered-architecture',
      title: 'Arquitectura por capas',
      description:
        'Organización de aplicaciones en capas con responsabilidades claramente definidas.',
      category: 'Arquitectura',
      level: 'advanced',
      tags: ['Controller', 'Service', 'Repository'],
    },
  ],
};

export default function FundamentalGrid({
  category,
  fundamentals,
  showDescriptions = true,
  showLevels = false,
  showTags = true,
  columns = 3,
  className = '',
}: FundamentalGridProps) {
  const items = fundamentals ?? fundamentalsByCategory[category];

  const gridClasses = [
    'fundamental-grid',
    `fundamental-grid--${columns}`,
    `fundamental-grid--${category}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (items.length === 0) {
    return (
      <div className="fundamental-grid__empty" role="status">
        No hay fundamentos disponibles en esta categoría.
      </div>
    );
  }

  return (
    <div className={gridClasses}>
      {items.map((fundamental) => (
        <FundamentalCard
          key={fundamental.id}
          fundamental={fundamental}
          showDescription={showDescriptions}
          showLevel={showLevels}
          showTags={showTags}
        />
      ))}
    </div>
  );
}
