
/**
 * DevBlog - Projects Data
 *
 * Portfolio projects with simulated architecture,
 * databases, API endpoints and technical case studies.
 *
 * IMPORTANT:
 * All database records and API responses are fictional.
 * No real backend or database connections are used.
 *
 * @module data/projects
 * @author Isai Reyes
 */

import {
  ProjectStatus,
  ProjectVisibility,
  ProjectType,
  ProjectDemoType,
  ArchitectureComponentType,
  HttpMethod,
  type Project,
  type ProjectApiEndpoint,
  type ProjectDatabaseTable,
  type ProjectArchitecture,
} from '../types/project.types';

/* ============================================
   SIMULATION HELPERS
============================================ */

/**
 * Creates a simulated CRUD API for a project.
 */
const createCrudEndpoints = (
  resource: string,
  singular: string,
  sample: Record<string, unknown>,
): ProjectApiEndpoint[] => {
  const basePath = `/${resource}`;

  return [
    {
      id: `get-${resource}`,
      name: `Consultar ${resource}`,
      description: `Obtiene todos los registros de ${resource}.`,
      method: HttpMethod.GET,
      path: basePath,
      successResponse: {
        status: 200,
        data: [sample],
      },
      tags: ['GET', 'List'],
      simulatedDelay: 300,
    },
    {
      id: `get-${singular}`,
      name: `Consultar ${singular}`,
      description: `Obtiene un registro de ${singular} por identificador.`,
      method: HttpMethod.GET,
      path: `${basePath}/1`,
      parameters: [
        {
          name: 'id',
          type: 'number',
          required: true,
          description: 'Identificador del registro.',
          example: 1,
        },
      ],
      successResponse: {
        status: 200,
        data: sample,
      },
      errorResponses: [
        {
          status: 404,
          description: 'Registro no encontrado.',
          message: 'El registro solicitado no existe.',
        },
      ],
      tags: ['GET', 'Detail'],
      simulatedDelay: 250,
    },
    {
      id: `create-${singular}`,
      name: `Crear ${singular}`,
      description: `Simula la creación de un registro de ${singular}.`,
      method: HttpMethod.POST,
      path: basePath,
      headers: {
        'Content-Type': 'application/json',
      },
      requestBody: sample,
      successResponse: {
        status: 201,
        message: `${singular} creado correctamente.`,
        data: {
          ...sample,
          id: 999,
        },
      },
      errorResponses: [
        {
          status: 400,
          description: 'Solicitud incorrecta.',
          message: 'Los datos enviados no son válidos.',
        },
      ],
      tags: ['POST', 'Create'],
      simulatedDelay: 400,
    },
    {
      id: `replace-${singular}`,
      name: `Reemplazar ${singular}`,
      description: `Simula el reemplazo completo de un registro.`,
      method: HttpMethod.PUT,
      path: `${basePath}/1`,
      headers: {
        'Content-Type': 'application/json',
      },
      requestBody: sample,
      successResponse: {
        status: 200,
        message: `${singular} actualizado mediante PUT.`,
        data: sample,
      },
      tags: ['PUT', 'Update'],
      simulatedDelay: 350,
    },
    {
      id: `update-${singular}`,
      name: `Actualizar ${singular}`,
      description: `Simula una actualización parcial.`,
      method: HttpMethod.PATCH,
      path: `${basePath}/1`,
      headers: {
        'Content-Type': 'application/json',
      },
      requestBody: {
        status: 'UPDATED',
      },
      successResponse: {
        status: 200,
        message: `${singular} actualizado mediante PATCH.`,
        data: {
          ...sample,
          status: 'UPDATED',
        },
      },
      tags: ['PATCH', 'Update'],
      simulatedDelay: 300,
    },
    {
      id: `delete-${singular}`,
      name: `Eliminar ${singular}`,
      description: `Simula la eliminación de un registro.`,
      method: HttpMethod.DELETE,
      path: `${basePath}/1`,
      successResponse: {
        status: 200,
        message: `${singular} eliminado correctamente.`,
      },
      errorResponses: [
        {
          status: 404,
          description: 'Registro no encontrado.',
          message: 'No se encontró el registro que se desea eliminar.',
        },
      ],
      tags: ['DELETE', 'Delete'],
      simulatedDelay: 350,
    },
  ];
};

/**
 * Creates a simulated database table.
 */
const createTable = (
  name: string,
  description: string,
  columns: ProjectDatabaseTable['columns'],
  sampleData: ProjectDatabaseTable['sampleData'],
): ProjectDatabaseTable => ({
  name,
  description,
  columns,
  sampleData,
});

/**
 * Creates a common architecture structure.
 */
const createArchitecture = (
  description: string,
  layers: ProjectArchitecture['layers'],
  nodes: NonNullable<ProjectArchitecture['nodes']>,
  connections: NonNullable<ProjectArchitecture['connections']>,
): ProjectArchitecture => ({
  description,
  pattern: 'Layered Architecture',
  layers,
  nodes,
  connections,
});

/* ============================================
   PROJECTS
============================================ */

export const projects: Project[] = [

  /* ==========================================
     1. LABGUARDIAN AI
  ========================================== */

  {
    id: 'labguardian-ai',
    name: 'LabGuardian AI',
    slug: 'labguardian-ai',

    shortDescription:
      'Sistema inteligente para monitoreo, trazabilidad y evaluación de calidad de muestras de laboratorio.',

    description:
      'Plataforma orientada a supervisar las condiciones de almacenamiento, transporte y procesamiento de muestras clínicas, utilizando análisis de datos y aprendizaje automático.',

    type: ProjectType.AI,
    status: ProjectStatus.IN_DEVELOPMENT,
    visibility: ProjectVisibility.PUBLIC,

    featured: true,
    pinned: true,

    thumbnail: {
      src: '/images/projects/labguardian.png',
      alt: 'LabGuardian AI',
    },

    technologies: [
      { id: 'python', name: 'Python', primary: true },
      { id: 'fastapi', name: 'FastAPI', primary: true },
      { id: 'sqlalchemy', name: 'SQLAlchemy' },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'sklearn', name: 'Scikit-learn' },
      { id: 'qrcode', name: 'QR Code' },
    ],

    features: [
      {
        id: 'sample-tracking',
        title: 'Trazabilidad de muestras',
        description: 'Seguimiento de las diferentes etapas de una muestra.',
        implemented: true,
        featured: true,
      },
      {
        id: 'equipment-management',
        title: 'Gestión de equipos',
        description: 'Registro y seguimiento de equipos de laboratorio.',
        implemented: true,
      },
      {
        id: 'risk-analysis',
        title: 'Evaluación de riesgos',
        description: 'Identificación de posibles condiciones de degradación.',
        implemented: false,
        featured: true,
      },
      {
        id: 'alerts',
        title: 'Sistema de alertas',
        description: 'Registro de alertas relacionadas con las muestras.',
        implemented: true,
      },
    ],

    architecture: createArchitecture(
      'Arquitectura de una plataforma de trazabilidad y análisis de muestras.',
      [
        {
          id: 'presentation',
          name: 'Presentación',
          description: 'Interfaz de usuario.',
          technologies: ['React', 'TypeScript'],
        },
        {
          id: 'application',
          name: 'Aplicación',
          description: 'Servicios y reglas de negocio.',
          technologies: ['Python', 'FastAPI'],
        },
        {
          id: 'intelligence',
          name: 'Inteligencia artificial',
          description: 'Evaluación experimental de riesgos.',
          technologies: ['Scikit-learn'],
        },
        {
          id: 'persistence',
          name: 'Persistencia',
          description: 'Almacenamiento de información.',
          technologies: ['PostgreSQL', 'SQLAlchemy'],
        },
      ],
      [
        {
          id: 'frontend',
          name: 'Frontend',
          type: ArchitectureComponentType.FRONTEND,
          description: 'Interfaz para administrar muestras.',
          technologies: ['React', 'TypeScript'],
        },
        {
          id: 'api',
          name: 'API REST',
          type: ArchitectureComponentType.API,
          description: 'Procesamiento de solicitudes.',
          technologies: ['FastAPI'],
        },
        {
          id: 'ml',
          name: 'Modelo ML',
          type: ArchitectureComponentType.AI_MODEL,
          description: 'Análisis de condiciones de las muestras.',
          technologies: ['Scikit-learn'],
        },
        {
          id: 'database',
          name: 'Base de datos',
          type: ArchitectureComponentType.DATABASE,
          description: 'Datos de muestras y equipos.',
          technologies: ['PostgreSQL'],
        },
      ],
      [
        { id: 'c1', source: 'frontend', target: 'api', label: 'HTTP / JSON', animated: true },
        { id: 'c2', source: 'api', target: 'ml', label: 'Análisis', animated: true },
        { id: 'c3', source: 'api', target: 'database', label: 'Persistencia', animated: true },
      ],
    ),

    database: {
      engine: 'PostgreSQL (simulado)',
      description: 'Representación ficticia de la estructura de datos del laboratorio.',
      simulated: true,

      tables: [
        createTable(
          'users',
          'Usuarios del laboratorio.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'name', type: 'VARCHAR(100)' },
            { name: 'email', type: 'VARCHAR(150)', unique: true },
            { name: 'role', type: 'VARCHAR(30)' },
          ],
          [
            { id: 1, name: 'Administrador', email: 'admin@example.com', role: 'ADMIN' },
            { id: 2, name: 'Técnico', email: 'tecnico@example.com', role: 'TECHNICIAN' },
          ],
        ),
        createTable(
          'samples',
          'Muestras clínicas registradas.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'sample_type', type: 'VARCHAR(50)' },
            { name: 'temperature', type: 'DECIMAL(5,2)' },
            { name: 'status', type: 'VARCHAR(30)' },
          ],
          [
            { id: 1, sample_type: 'Blood', temperature: 4.2, status: 'PROCESSING' },
            { id: 2, sample_type: 'Urine', temperature: 12.5, status: 'REVIEW_REQUIRED' },
          ],
        ),
        createTable(
          'equipment',
          'Equipos utilizados en el laboratorio.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'name', type: 'VARCHAR(100)' },
            { name: 'equipment_type', type: 'VARCHAR(50)' },
            { name: 'status', type: 'VARCHAR(30)' },
          ],
          [
            { id: 1, name: 'Refrigerador clínico', equipment_type: 'REFRIGERATOR', status: 'ACTIVE' },
            { id: 2, name: 'Centrífuga', equipment_type: 'CENTRIFUGE', status: 'ACTIVE' },
          ],
        ),
        createTable(
          'alerts',
          'Alertas relacionadas con las muestras.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'sample_id', type: 'INTEGER', foreignKey: true, references: { table: 'samples', column: 'id' } },
            { name: 'message', type: 'TEXT' },
            { name: 'severity', type: 'VARCHAR(20)' },
          ],
          [
            { id: 1, sample_id: 2, message: 'Temperatura fuera del rango esperado.', severity: 'HIGH' },
          ],
        ),
      ],

      relationships: [
        {
          id: 'sample-alert',
          sourceTable: 'samples',
          sourceColumn: 'id',
          targetTable: 'alerts',
          targetColumn: 'sample_id',
          type: 'one-to-many',
        },
      ],
    },

    api: {
      baseUrl: '/simulated/labguardian/api/v1',
      version: 'v1',
      enabled: true,
      simulated: true,
      endpoints: [
        ...createCrudEndpoints('samples', 'sample', {
          sampleType: 'Blood',
          temperature: 4.2,
          status: 'PROCESSING',
        }),
        ...createCrudEndpoints('equipment', 'equipment-item', {
          name: 'Refrigerador clínico',
          status: 'ACTIVE',
        }),
        ...createCrudEndpoints('alerts', 'alert', {
          message: 'Temperatura fuera del rango esperado.',
          severity: 'HIGH',
        }),
      ],
    },

    caseStudy: {
      introduction: 'Proyecto enfocado en la calidad y trazabilidad de muestras clínicas.',
      problem: 'La falta de seguimiento de las condiciones de transporte y almacenamiento puede afectar la calidad de las muestras.',
      solution: 'Diseñar una plataforma para centralizar la trazabilidad y analizar posibles condiciones de riesgo.',
      objectives: [
        'Registrar muestras clínicas.',
        'Monitorear condiciones de almacenamiento.',
        'Mantener un historial de eventos.',
        'Identificar posibles riesgos.',
      ],
      requirements: [
        'Registro de muestras.',
        'Control de equipos.',
        'Historial de eventos.',
        'Sistema de alertas.',
      ],
      technicalDecisions: [
        'FastAPI para los servicios REST.',
        'SQLAlchemy para el modelado de datos.',
        'PostgreSQL como base de datos.',
        'Scikit-learn para experimentación con aprendizaje automático.',
      ],
      implementation: [
        'Diseño de entidades y relaciones.',
        'Registro de muestras y equipos.',
        'Organización de eventos y alertas.',
      ],
      challenges: [
        'Diseñar un historial de trazabilidad.',
        'Definir criterios de riesgo.',
        'Representar diferentes etapas del procesamiento.',
      ],
      results: [
        'Estructura inicial de datos.',
        'Registro de muestras y eventos.',
        'Diseño de alertas.',
      ],
      lessonsLearned: [
        'Importancia de la trazabilidad.',
        'Organización de datos clínicos.',
        'Separación entre reglas de negocio y análisis.',
      ],
      futureImprovements: [
        'Integración con sensores de temperatura.',
        'Mejora de modelos predictivos.',
        'Reportes avanzados.',
      ],
    },

    demo: {
      type: ProjectDemoType.INTERACTIVE,
      enabled: true,
      description: 'Demostración local con datos ficticios.',
      apiPlayground: true,
    },

    links: {},

    metrics: {
      views: 0,
      likes: 0,
    },

    tags: ['AI', 'Healthcare', 'Machine Learning', 'Python', 'FastAPI'],

    createdAt: '2026-01-01',
    updatedAt: '2026-12-04',
  },

  /* ==========================================
     2. BUSTICKETSYSTEM
  ========================================== */

  {
    id: 'busticketsystem',
    name: 'BusTicketSystem',
    slug: 'busticketsystem',

    shortDescription:
      'Sistema de gestión de transporte y venta de boletos de autobús.',

    description:
      'Plataforma de administración de rutas, vehículos, conductores, taquillas, reservaciones y selección de asientos, diseñada para web y dispositivos móviles.',

    type: ProjectType.FULL_STACK,
    status: ProjectStatus.IN_DEVELOPMENT,
    visibility: ProjectVisibility.PUBLIC,

    featured: true,

    thumbnail: {
      src: '/images/projects/busticketsystem.png',
      alt: 'BusTicketSystem',
    },

    technologies: [
      { id: 'java', name: 'Java', primary: true },
      { id: 'spring-boot', name: 'Spring Boot', primary: true },
      { id: 'flutter', name: 'Flutter' },
      { id: 'firebase', name: 'Firebase' },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'stripe', name: 'Stripe' },
    ],

    features: [
      {
        id: 'drivers',
        title: 'Gestión de conductores',
        description: 'Administración del catálogo de choferes.',
        implemented: false,
      },
      {
        id: 'vehicles',
        title: 'Gestión de vehículos',
        description: 'Registro de autobuses y capacidades.',
        implemented: false,
      },
      {
        id: 'routes',
        title: 'Gestión de rutas',
        description: 'Administración de trayectos y horarios.',
        implemented: false,
        featured: true,
      },
      {
        id: 'seats',
        title: 'Selección de asientos',
        description: 'Visualización de disponibilidad de asientos.',
        implemented: false,
        featured: true,
      },
      {
        id: 'reservations',
        title: 'Reservaciones',
        description: 'Administración de apartados y boletos.',
        implemented: false,
      },
      {
        id: 'payments',
        title: 'Pagos',
        description: 'Diseño de integración con pasarela de pagos.',
        implemented: false,
      },
    ],

    architecture: createArchitecture(
      'Arquitectura de una plataforma de reservaciones y transporte.',
      [
        {
          id: 'client',
          name: 'Aplicaciones cliente',
          description: 'Interfaces web y móvil.',
          technologies: ['Flutter'],
        },
        {
          id: 'backend',
          name: 'Backend',
          description: 'Servicios y reglas de reservación.',
          technologies: ['Java', 'Spring Boot'],
        },
        {
          id: 'identity',
          name: 'Identidad',
          description: 'Servicios de autenticación previstos.',
          technologies: ['Firebase'],
        },
        {
          id: 'data',
          name: 'Datos',
          description: 'Información de transporte.',
          technologies: ['PostgreSQL'],
        },
        {
          id: 'payments',
          name: 'Pagos',
          description: 'Pasarela de pagos prevista.',
          technologies: ['Stripe'],
        },
      ],
      [
        {
          id: 'frontend',
          name: 'Web / Mobile',
          type: ArchitectureComponentType.FRONTEND,
          description: 'Aplicación para clientes y administradores.',
          technologies: ['Flutter'],
        },
        {
          id: 'api',
          name: 'Spring Boot API',
          type: ArchitectureComponentType.API,
          description: 'Servicios de transporte y reservaciones.',
          technologies: ['Java', 'Spring Boot'],
        },
        {
          id: 'auth',
          name: 'Autenticación',
          type: ArchitectureComponentType.AUTHENTICATION,
          description: 'Servicio de identidad previsto.',
          technologies: ['Firebase'],
        },
        {
          id: 'database',
          name: 'Base de datos',
          type: ArchitectureComponentType.DATABASE,
          description: 'Rutas, vehículos y boletos.',
          technologies: ['PostgreSQL'],
        },
        {
          id: 'payment',
          name: 'Pasarela de pagos',
          type: ArchitectureComponentType.EXTERNAL_SERVICE,
          description: 'Integración de pagos prevista.',
          technologies: ['Stripe'],
        },
      ],
      [
        { id: 'c1', source: 'frontend', target: 'api', label: 'HTTP / JSON', animated: true },
        { id: 'c2', source: 'api', target: 'auth', label: 'Autenticación' },
        { id: 'c3', source: 'api', target: 'database', label: 'Consultas' },
        { id: 'c4', source: 'api', target: 'payment', label: 'Pagos previstos' },
      ],
    ),

    database: {
      engine: 'PostgreSQL (simulado)',
      description: 'Modelo ficticio de información de transporte y reservaciones.',
      simulated: true,

      tables: [
        createTable(
          'drivers',
          'Conductores registrados.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'name', type: 'VARCHAR(100)' },
            { name: 'license_number', type: 'VARCHAR(50)', unique: true },
            { name: 'status', type: 'VARCHAR(30)' },
          ],
          [
            { id: 1, name: 'Carlos Hernández', license_number: 'LIC-001', status: 'ACTIVE' },
            { id: 2, name: 'Luis Martínez', license_number: 'LIC-002', status: 'ACTIVE' },
          ],
        ),
        createTable(
          'vehicles',
          'Autobuses y sus capacidades.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'plate', type: 'VARCHAR(20)' },
            { name: 'capacity', type: 'INTEGER' },
            { name: 'status', type: 'VARCHAR(30)' },
          ],
          [
            { id: 1, plate: 'ABC-123', capacity: 40, status: 'AVAILABLE' },
            { id: 2, plate: 'XYZ-456', capacity: 45, status: 'AVAILABLE' },
          ],
        ),
        createTable(
          'routes',
          'Rutas de transporte.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'origin', type: 'VARCHAR(100)' },
            { name: 'destination', type: 'VARCHAR(100)' },
            { name: 'price', type: 'DECIMAL(10,2)' },
          ],
          [
            { id: 1, origin: 'Huajuapan', destination: 'Oaxaca', price: 250 },
            { id: 2, origin: 'Oaxaca', destination: 'Puebla', price: 450 },
          ],
        ),
        createTable(
          'reservations',
          'Reservaciones de pasajeros.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'route_id', type: 'INTEGER', foreignKey: true, references: { table: 'routes', column: 'id' } },
            { name: 'passenger', type: 'VARCHAR(100)' },
            { name: 'seat_number', type: 'INTEGER' },
            { name: 'status', type: 'VARCHAR(30)' },
          ],
          [
            { id: 1, route_id: 1, passenger: 'Ana López', seat_number: 12, status: 'CONFIRMED' },
            { id: 2, route_id: 1, passenger: 'Pedro García', seat_number: 15, status: 'PENDING' },
          ],
        ),
      ],

      relationships: [
        {
          id: 'route-reservation',
          sourceTable: 'routes',
          sourceColumn: 'id',
          targetTable: 'reservations',
          targetColumn: 'route_id',
          type: 'one-to-many',
        },
      ],
    },

    api: {
      baseUrl: '/simulated/busticketsystem/api/v1',
      version: 'v1',
      enabled: true,
      simulated: true,
      endpoints: [
        ...createCrudEndpoints('drivers', 'driver', {
          name: 'Carlos Hernández',
          licenseNumber: 'LIC-001',
          status: 'ACTIVE',
        }),
        ...createCrudEndpoints('vehicles', 'vehicle', {
          plate: 'ABC-123',
          capacity: 40,
          status: 'AVAILABLE',
        }),
        ...createCrudEndpoints('routes', 'route', {
          origin: 'Huajuapan',
          destination: 'Oaxaca',
          price: 250,
        }),
        ...createCrudEndpoints('reservations', 'reservation', {
          passenger: 'Ana López',
          routeId: 1,
          seatNumber: 12,
          status: 'CONFIRMED',
        }),
      ],
    },

    caseStudy: {
      introduction: 'Proyecto de gestión de transporte y reservación de boletos.',
      problem: 'La administración de rutas, unidades, asientos y reservaciones requiere centralizar diferentes procesos.',
      solution: 'Diseñar una plataforma web y móvil para administrar el transporte y facilitar la compra de boletos.',
      objectives: [
        'Administrar conductores y vehículos.',
        'Gestionar rutas y horarios.',
        'Consultar disponibilidad de asientos.',
        'Administrar reservaciones.',
        'Diseñar un flujo de pagos electrónicos.',
      ],
      requirements: [
        'Catálogo de conductores.',
        'Catálogo de vehículos.',
        'Administración de rutas.',
        'Selección de asientos.',
        'Reservaciones y pagos.',
      ],
      technicalDecisions: [
        'Spring Boot para el backend.',
        'Flutter para aplicaciones cliente.',
        'PostgreSQL para persistencia prevista.',
        'Firebase para servicios de identidad previstos.',
        'Stripe como pasarela de pagos prevista.',
      ],
      implementation: [
        'Diseño de módulos de transporte.',
        'Modelado de vehículos y rutas.',
        'Diseño del flujo de reservaciones.',
      ],
      challenges: [
        'Controlar la disponibilidad de asientos.',
        'Evitar reservaciones duplicadas.',
        'Coordinar horarios y unidades.',
      ],
      results: [
        'Diseño modular del sistema.',
        'Modelo inicial de transporte.',
        'Diseño de flujo de reservaciones.',
      ],
      futureImprovements: [
        'Integración real de pasarela de pagos.',
        'Generación de boletos digitales.',
        'Notificaciones de reservaciones.',
        'Panel de administración avanzado.',
      ],
    },

    demo: {
      type: ProjectDemoType.INTERACTIVE,
      enabled: true,
      description: 'Simulación de rutas, vehículos y reservaciones.',
      apiPlayground: true,
    },

    links: {},

    metrics: {
      views: 0,
      likes: 0,
    },

    tags: ['Java', 'Spring Boot', 'Flutter', 'Transportation', 'Full Stack'],

    createdAt: '2026-01-01',
    updatedAt: '2026-12-04',
  },

  /* ==========================================
     3. SISMEDICO
  ========================================== */

  {
    id: 'sismedico',
    name: 'SISMedico',
    slug: 'sismedico',

    shortDescription:
      'Sistema de administración de citas, pacientes y expedientes médicos.',

    description:
      'Aplicación orientada a gestionar información de pacientes, médicos, especialidades, citas, diagnósticos y notificaciones.',

    type: ProjectType.FULL_STACK,
    status: ProjectStatus.IN_DEVELOPMENT,
    visibility: ProjectVisibility.PUBLIC,

    featured: true,

    thumbnail: {
      src: '/images/projects/sismedico.png',
      alt: 'SISMedico',
    },

    technologies: [
      { id: 'java', name: 'Java', primary: true },
      { id: 'spring-boot', name: 'Spring Boot', primary: true },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'jwt', name: 'JWT' },
      { id: 'hibernate', name: 'Hibernate' },
    ],

    features: [
      {
        id: 'users',
        title: 'Usuarios y roles',
        description: 'Administración de usuarios y permisos.',
        implemented: false,
      },
      {
        id: 'patients',
        title: 'Pacientes',
        description: 'Registro y administración de pacientes.',
        implemented: false,
        featured: true,
      },
      {
        id: 'doctors',
        title: 'Médicos',
        description: 'Administración de médicos y especialidades.',
        implemented: false,
      },
      {
        id: 'appointments',
        title: 'Citas médicas',
        description: 'Gestión de citas y horarios.',
        implemented: false,
        featured: true,
      },
      {
        id: 'diagnoses',
        title: 'Diagnósticos',
        description: 'Registro de diagnósticos médicos.',
        implemented: false,
      },
      {
        id: 'notifications',
        title: 'Notificaciones',
        description: 'Avisos relacionados con citas.',
        implemented: false,
      },
    ],

    architecture: createArchitecture(
      'Arquitectura backend organizada en controladores, servicios y repositorios.',
      [
        {
          id: 'presentation',
          name: 'Controladores',
          description: 'Exposición de servicios REST.',
          technologies: ['Spring Web'],
        },
        {
          id: 'business',
          name: 'Servicios',
          description: 'Reglas de negocio médico.',
          technologies: ['Java', 'Spring Boot'],
        },
        {
          id: 'security',
          name: 'Seguridad',
          description: 'Autenticación y autorización.',
          technologies: ['Spring Security', 'JWT'],
        },
        {
          id: 'persistence',
          name: 'Persistencia',
          description: 'Acceso a entidades.',
          technologies: ['JPA', 'PostgreSQL'],
        },
      ],
      [
        {
          id: 'client',
          name: 'Cliente',
          type: ArchitectureComponentType.FRONTEND,
          description: 'Interfaz de administración médica.',
        },
        {
          id: 'api',
          name: 'REST API',
          type: ArchitectureComponentType.API,
          description: 'Endpoints médicos.',
          technologies: ['Spring Boot'],
        },
        {
          id: 'security',
          name: 'JWT Security',
          type: ArchitectureComponentType.AUTHENTICATION,
          description: 'Autenticación y roles.',
          technologies: ['JWT'],
        },
        {
          id: 'database',
          name: 'Base de datos',
          type: ArchitectureComponentType.DATABASE,
          description: 'Información de pacientes y citas.',
          technologies: ['PostgreSQL'],
        },
      ],
      [
        { id: 'c1', source: 'client', target: 'api', label: 'HTTP / JSON', animated: true },
        { id: 'c2', source: 'api', target: 'security', label: 'Validación' },
        { id: 'c3', source: 'api', target: 'database', label: 'JPA / SQL', animated: true },
      ],
    ),

    database: {
      engine: 'PostgreSQL (simulado)',
      description: 'Modelo de datos ficticio para administración médica.',
      simulated: true,

      tables: [
        createTable(
          'usuarios',
          'Usuarios del sistema.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'correo', type: 'VARCHAR(150)', unique: true },
            { name: 'password', type: 'VARCHAR(255)' },
            { name: 'rol', type: 'VARCHAR(30)' },
          ],
          [
            { id: 'u-001', correo: 'admin@example.com', password: '********', rol: 'ADMIN' },
            { id: 'u-002', correo: 'medico@example.com', password: '********', rol: 'DOCTOR' },
          ],
        ),
        createTable(
          'pacientes',
          'Información de pacientes.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'nombre', type: 'VARCHAR(100)' },
            { name: 'telefono', type: 'VARCHAR(20)' },
            { name: 'fecha_nacimiento', type: 'DATE' },
          ],
          [
            { id: 'p-001', nombre: 'María López', telefono: '0000000000', fecha_nacimiento: '1995-04-12' },
            { id: 'p-002', nombre: 'Juan Pérez', telefono: '0000000000', fecha_nacimiento: '1988-09-20' },
          ],
        ),
        createTable(
          'medicos',
          'Información de médicos.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'nombre', type: 'VARCHAR(100)' },
            { name: 'especialidad', type: 'VARCHAR(100)' },
            { name: 'usuario_id', type: 'UUID', foreignKey: true },
          ],
          [
            { id: 'm-001', nombre: 'Dr. Ejemplo', especialidad: 'Medicina General', usuario_id: 'u-002' },
          ],
        ),
        createTable(
          'citas',
          'Citas médicas programadas.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'paciente_id', type: 'UUID', foreignKey: true },
            { name: 'medico_id', type: 'UUID', foreignKey: true },
            { name: 'fecha', type: 'TIMESTAMP' },
            { name: 'estado', type: 'VARCHAR(30)' },
          ],
          [
            { id: 'c-001', paciente_id: 'p-001', medico_id: 'm-001', fecha: '2026-12-10T10:00:00', estado: 'CONFIRMED' },
          ],
        ),
        createTable(
          'diagnosticos',
          'Registro de diagnósticos.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'paciente_id', type: 'UUID', foreignKey: true },
            { name: 'descripcion', type: 'TEXT' },
            { name: 'fecha', type: 'DATE' },
          ],
          [
            { id: 'd-001', paciente_id: 'p-001', descripcion: 'Registro de ejemplo.', fecha: '2026-12-01' },
          ],
        ),
      ],

      relationships: [
        {
          id: 'patient-appointment',
          sourceTable: 'pacientes',
          sourceColumn: 'id',
          targetTable: 'citas',
          targetColumn: 'paciente_id',
          type: 'one-to-many',
        },
        {
          id: 'doctor-appointment',
          sourceTable: 'medicos',
          sourceColumn: 'id',
          targetTable: 'citas',
          targetColumn: 'medico_id',
          type: 'one-to-many',
        },
        {
          id: 'patient-diagnosis',
          sourceTable: 'pacientes',
          sourceColumn: 'id',
          targetTable: 'diagnosticos',
          targetColumn: 'paciente_id',
          type: 'one-to-many',
        },
      ],
    },

    api: {
      baseUrl: '/simulated/sismedico/api/v1',
      version: 'v1',
      enabled: true,
      simulated: true,
      endpoints: [
        ...createCrudEndpoints('pacientes', 'paciente', {
          id: 'p-001',
          nombre: 'María López',
          telefono: '0000000000',
        }),
        ...createCrudEndpoints('medicos', 'medico', {
          id: 'm-001',
          nombre: 'Dr. Ejemplo',
          especialidad: 'Medicina General',
        }),
        ...createCrudEndpoints('citas', 'cita', {
          id: 'c-001',
          pacienteId: 'p-001',
          medicoId: 'm-001',
          estado: 'CONFIRMED',
        }),
        ...createCrudEndpoints('diagnosticos', 'diagnostico', {
          id: 'd-001',
          pacienteId: 'p-001',
          descripcion: 'Registro de ejemplo.',
        }),
      ],
    },

    caseStudy: {
      introduction: 'Sistema de información orientado a la administración de servicios médicos.',
      problem: 'La administración de pacientes, médicos y citas puede requerir herramientas centralizadas para organizar la información.',
      solution: 'Desarrollar una plataforma de servicios médicos con una API REST y módulos independientes.',
      objectives: [
        'Administrar usuarios y roles.',
        'Registrar pacientes.',
        'Administrar médicos y especialidades.',
        'Gestionar citas.',
        'Registrar diagnósticos.',
      ],
      technicalDecisions: [
        'Java como lenguaje backend.',
        'Spring Boot para los servicios REST.',
        'JWT para autenticación.',
        'JPA para persistencia.',
        'PostgreSQL como base de datos.',
      ],
      challenges: [
        'Diseñar las relaciones entre entidades.',
        'Administrar los permisos de usuarios.',
        'Organizar la agenda médica.',
      ],
      results: [
        'Diseño de entidades médicas.',
        'Estructura de seguridad.',
        'Organización modular del backend.',
      ],
      futureImprovements: [
        'Integración de recetas electrónicas.',
        'Notificaciones automáticas.',
        'Historial clínico avanzado.',
        'Panel para pacientes.',
      ],
    },

    demo: {
      type: ProjectDemoType.INTERACTIVE,
      enabled: true,
      description: 'Simulación de pacientes, médicos y citas.',
      apiPlayground: true,
    },

    links: {},

    metrics: {
      views: 0,
      likes: 0,
    },

    tags: ['Java', 'Spring Boot', 'Healthcare', 'JWT', 'PostgreSQL'],

    createdAt: '2026-01-01',
    updatedAt: '2026-12-04',
  },

  /* ==========================================
     4. COMUNITOS
  ========================================== */

  {
    id: 'comunitos',
    name: 'ComunitOS',
    slug: 'comunitos',

    shortDescription:
      'Plataforma digital para la administración y organización de comunidades.',

    description:
      'Sistema para apoyar a las autoridades comunitarias mediante el registro de ciudadanos, familias, cooperaciones, tequios, comités, constancias y reportes.',

    type: ProjectType.WEB,
    status: ProjectStatus.IN_DEVELOPMENT,
    visibility: ProjectVisibility.PUBLIC,

    featured: true,

    thumbnail: {
      src: '/images/projects/comunitos.png',
      alt: 'ComunitOS',
    },

    technologies: [
      { id: 'react', name: 'React', primary: true },
      { id: 'typescript', name: 'TypeScript', primary: true },
      { id: 'tailwind', name: 'Tailwind CSS' },
      { id: 'firebase', name: 'Firebase' },
    ],

    features: [
      {
        id: 'citizens',
        title: 'Padrón ciudadano',
        description: 'Registro de ciudadanos y familias.',
        implemented: false,
        featured: true,
      },
      {
        id: 'committees',
        title: 'Comités comunitarios',
        description: 'Administración de comités y cargos.',
        implemented: false,
      },
      {
        id: 'cooperations',
        title: 'Cooperaciones',
        description: 'Control de aportaciones comunitarias.',
        implemented: false,
      },
      {
        id: 'tequios',
        title: 'Tequios',
        description: 'Seguimiento de trabajos comunitarios.',
        implemented: false,
      },
      {
        id: 'certificates',
        title: 'Constancias',
        description: 'Gestión de documentos comunitarios.',
        implemented: false,
      },
      {
        id: 'reports',
        title: 'Reportes',
        description: 'Información y estadísticas de cumplimiento.',
        implemented: false,
      },
    ],

    architecture: createArchitecture(
      'Arquitectura web modular para la administración comunitaria.',
      [
        {
          id: 'ui',
          name: 'Interfaz',
          description: 'Panel de administración comunitaria.',
          technologies: ['React', 'TypeScript'],
        },
        {
          id: 'logic',
          name: 'Lógica de aplicación',
          description: 'Gestión de ciudadanos y servicios.',
          technologies: ['TypeScript'],
        },
        {
          id: 'auth',
          name: 'Identidad',
          description: 'Autenticación prevista.',
          technologies: ['Firebase'],
        },
        {
          id: 'data',
          name: 'Datos',
          description: 'Información comunitaria.',
          technologies: ['Firebase'],
        },
      ],
      [
        {
          id: 'frontend',
          name: 'React App',
          type: ArchitectureComponentType.FRONTEND,
          description: 'Panel de administración.',
          technologies: ['React', 'TypeScript'],
        },
        {
          id: 'services',
          name: 'Servicios',
          type: ArchitectureComponentType.SERVICE,
          description: 'Lógica de administración.',
          technologies: ['TypeScript'],
        },
        {
          id: 'auth',
          name: 'Autenticación',
          type: ArchitectureComponentType.AUTHENTICATION,
          description: 'Gestión de identidad prevista.',
          technologies: ['Firebase'],
        },
        {
          id: 'database',
          name: 'Base de datos',
          type: ArchitectureComponentType.DATABASE,
          description: 'Información comunitaria.',
          technologies: ['Firebase'],
        },
      ],
      [
        { id: 'c1', source: 'frontend', target: 'services', label: 'Acciones', animated: true },
        { id: 'c2', source: 'services', target: 'auth', label: 'Identidad' },
        { id: 'c3', source: 'services', target: 'database', label: 'Datos', animated: true },
      ],
    ),

    database: {
      engine: 'Firebase / NoSQL (simulado)',
      description: 'Representación ficticia de colecciones comunitarias.',
      simulated: true,

      tables: [
        createTable(
          'citizens',
          'Ciudadanos registrados.',
          [
            { name: 'id', type: 'STRING', primaryKey: true },
            { name: 'fullName', type: 'STRING' },
            { name: 'familyId', type: 'STRING' },
            { name: 'status', type: 'STRING' },
          ],
          [
            { id: 'cit-001', fullName: 'Juan López', familyId: 'fam-001', status: 'ACTIVE' },
            { id: 'cit-002', fullName: 'María Pérez', familyId: 'fam-001', status: 'ACTIVE' },
          ],
        ),
        createTable(
          'families',
          'Familias de la comunidad.',
          [
            { name: 'id', type: 'STRING', primaryKey: true },
            { name: 'headOfFamily', type: 'STRING' },
            { name: 'address', type: 'STRING' },
            { name: 'members', type: 'NUMBER' },
          ],
          [
            { id: 'fam-001', headOfFamily: 'Juan López', address: 'Barrio Centro', members: 4 },
          ],
        ),
        createTable(
          'cooperations',
          'Aportaciones comunitarias.',
          [
            { name: 'id', type: 'STRING', primaryKey: true },
            { name: 'citizenId', type: 'STRING' },
            { name: 'amount', type: 'NUMBER' },
            { name: 'status', type: 'STRING' },
          ],
          [
            { id: 'coop-001', citizenId: 'cit-001', amount: 200, status: 'PAID' },
            { id: 'coop-002', citizenId: 'cit-002', amount: 200, status: 'PENDING' },
          ],
        ),
        createTable(
          'tequios',
          'Actividades de trabajo comunitario.',
          [
            { name: 'id', type: 'STRING', primaryKey: true },
            { name: 'title', type: 'STRING' },
            { name: 'date', type: 'DATE' },
            { name: 'status', type: 'STRING' },
          ],
          [
            { id: 'teq-001', title: 'Limpieza comunitaria', date: '2026-12-15', status: 'SCHEDULED' },
          ],
        ),
        createTable(
          'committees',
          'Comités y cargos comunitarios.',
          [
            { name: 'id', type: 'STRING', primaryKey: true },
            { name: 'name', type: 'STRING' },
            { name: 'president', type: 'STRING' },
            { name: 'status', type: 'STRING' },
          ],
          [
            { id: 'com-001', name: 'Comité de Agua', president: 'Pedro García', status: 'ACTIVE' },
          ],
        ),
      ],

      relationships: [
        {
          id: 'family-citizens',
          sourceTable: 'families',
          sourceColumn: 'id',
          targetTable: 'citizens',
          targetColumn: 'familyId',
          type: 'one-to-many',
        },
      ],
    },

    api: {
      baseUrl: '/simulated/comunitos/api/v1',
      version: 'v1',
      enabled: true,
      simulated: true,
      endpoints: [
        ...createCrudEndpoints('citizens', 'citizen', {
          fullName: 'Juan López',
          familyId: 'fam-001',
          status: 'ACTIVE',
        }),
        ...createCrudEndpoints('families', 'family', {
          headOfFamily: 'Juan López',
          address: 'Barrio Centro',
          members: 4,
        }),
        ...createCrudEndpoints('cooperations', 'cooperation', {
          citizenId: 'cit-001',
          amount: 200,
          status: 'PAID',
        }),
        ...createCrudEndpoints('tequios', 'tequio', {
          title: 'Limpieza comunitaria',
          status: 'SCHEDULED',
        }),
      ],
    },

    caseStudy: {
      introduction: 'Plataforma para digitalizar procesos administrativos de comunidades.',
      problem: 'La administración comunitaria puede depender de registros físicos y procesos manuales.',
      solution: 'Crear una plataforma para organizar ciudadanos, familias, cargos, cooperaciones y actividades.',
      objectives: [
        'Digitalizar el padrón ciudadano.',
        'Administrar familias.',
        'Registrar cooperaciones.',
        'Organizar tequios.',
        'Gestionar comités.',
        'Generar constancias y reportes.',
      ],
      technicalDecisions: [
        'React para la interfaz.',
        'TypeScript para tipado.',
        'Tailwind CSS para estilos.',
        'Firebase como servicio de backend previsto.',
      ],
      challenges: [
        'Representar las relaciones familiares.',
        'Organizar diferentes procesos comunitarios.',
        'Diseñar reportes de cumplimiento.',
      ],
      results: [
        'Definición de módulos comunitarios.',
        'Diseño de estructuras de información.',
        'Organización funcional del sistema.',
      ],
      futureImprovements: [
        'Generación automática de constancias.',
        'Reportes financieros.',
        'Control de asistencia.',
        'Paneles de cumplimiento.',
      ],
    },

    demo: {
      type: ProjectDemoType.INTERACTIVE,
      enabled: true,
      description: 'Simulación de administración comunitaria.',
      apiPlayground: true,
    },

    links: {
      github: 'https://github.com/isairey/ComunitOS',
    },

    metrics: {
      views: 0,
      likes: 0,
    },

    tags: ['React', 'TypeScript', 'Community', 'Firebase', 'Management'],

    createdAt: '2026-01-01',
    updatedAt: '2026-12-04',
  },

  /* ==========================================
     5. SHIELDPHP
  ========================================== */

  {
    id: 'shieldphp',
    name: 'ShieldPHP',
    slug: 'shieldphp',

    shortDescription:
      'Librería de autenticación y seguridad para aplicaciones PHP y Vue.js.',

    description:
      'Proyecto de librería orientado a simplificar la implementación de autenticación, autorización, JWT, OAuth2 y administración de sesiones en aplicaciones web.',

    type: ProjectType.LIBRARY,
    status: ProjectStatus.IN_DEVELOPMENT,
    visibility: ProjectVisibility.PUBLIC,

    featured: true,

    thumbnail: {
      src: '/images/projects/shieldphp.png',
      alt: 'ShieldPHP',
    },

    technologies: [
      { id: 'php', name: 'PHP', primary: true },
      { id: 'vue', name: 'Vue.js', primary: true },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'jwt', name: 'JWT' },
      { id: 'oauth2', name: 'OAuth2' },
    ],

    features: [
      {
        id: 'authentication',
        title: 'Autenticación',
        description: 'Abstracción de flujos de autenticación.',
        implemented: false,
        featured: true,
      },
      {
        id: 'jwt',
        title: 'JWT',
        description: 'Herramientas para gestión de tokens.',
        implemented: false,
      },
      {
        id: 'oauth',
        title: 'OAuth2',
        description: 'Integración prevista con proveedores externos.',
        implemented: false,
      },
      {
        id: 'vue',
        title: 'Integración Vue',
        description: 'Composables y utilidades para Vue.js.',
        implemented: false,
      },
      {
        id: 'authorization',
        title: 'Autorización',
        description: 'Protección de rutas y control de acceso.',
        implemented: false,
      },
    ],

    architecture: createArchitecture(
      'Arquitectura modular de una librería de seguridad con integración para Vue.',
      [
        {
          id: 'core',
          name: 'PHP Core',
          description: 'Funcionalidad principal de autenticación.',
          technologies: ['PHP'],
        },
        {
          id: 'security',
          name: 'Security',
          description: 'Gestión de tokens y autorización.',
          technologies: ['JWT', 'OAuth2'],
        },
        {
          id: 'integration',
          name: 'Framework Integrations',
          description: 'Integraciones con frameworks.',
          technologies: ['Laravel', 'Slim'],
        },
        {
          id: 'vue',
          name: 'Vue Package',
          description: 'Composables y cliente de autenticación.',
          technologies: ['Vue.js', 'TypeScript'],
        },
      ],
      [
        {
          id: 'app',
          name: 'Aplicación cliente',
          type: ArchitectureComponentType.FRONTEND,
          description: 'Aplicación que consume la librería.',
          technologies: ['Vue.js'],
        },
        {
          id: 'vue',
          name: 'ShieldPHP Vue',
          type: ArchitectureComponentType.SERVICE,
          description: 'Integración de autenticación para Vue.',
          technologies: ['TypeScript', 'Vue.js'],
        },
        {
          id: 'core',
          name: 'PHP Core',
          type: ArchitectureComponentType.SERVICE,
          description: 'Servicios de seguridad.',
          technologies: ['PHP'],
        },
        {
          id: 'auth',
          name: 'OAuth2 / JWT',
          type: ArchitectureComponentType.AUTHENTICATION,
          description: 'Mecanismos de autenticación.',
          technologies: ['OAuth2', 'JWT'],
        },
      ],
      [
        { id: 'c1', source: 'app', target: 'vue', label: 'Composable API', animated: true },
        { id: 'c2', source: 'vue', target: 'core', label: 'HTTP / SDK', animated: true },
        { id: 'c3', source: 'core', target: 'auth', label: 'Seguridad' },
      ],
    ),

    database: {
      engine: 'JSON / In-memory (simulado)',
      description: 'Representación conceptual de usuarios, sesiones y aplicaciones. No es una base de datos propia de la librería.',
      simulated: true,

      tables: [
        createTable(
          'users',
          'Usuarios de una aplicación cliente de ejemplo.',
          [
            { name: 'id', type: 'STRING', primaryKey: true },
            { name: 'email', type: 'STRING', unique: true },
            { name: 'name', type: 'STRING' },
            { name: 'role', type: 'STRING' },
          ],
          [
            { id: 'usr-001', email: 'developer@example.com', name: 'Developer', role: 'ADMIN' },
            { id: 'usr-002', email: 'user@example.com', name: 'Example User', role: 'USER' },
          ],
        ),
        createTable(
          'sessions',
          'Sesiones ficticias de autenticación.',
          [
            { name: 'id', type: 'STRING', primaryKey: true },
            { name: 'user_id', type: 'STRING', foreignKey: true },
            { name: 'provider', type: 'STRING' },
            { name: 'status', type: 'STRING' },
          ],
          [
            { id: 'ses-001', user_id: 'usr-001', provider: 'LOCAL', status: 'ACTIVE' },
          ],
        ),
        createTable(
          'roles',
          'Roles de autorización de ejemplo.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'name', type: 'STRING' },
            { name: 'description', type: 'STRING' },
          ],
          [
            { id: 1, name: 'ADMIN', description: 'Administrador de ejemplo.' },
            { id: 2, name: 'USER', description: 'Usuario estándar.' },
          ],
        ),
      ],

      relationships: [
        {
          id: 'user-session',
          sourceTable: 'users',
          sourceColumn: 'id',
          targetTable: 'sessions',
          targetColumn: 'user_id',
          type: 'one-to-many',
        },
      ],
    },

    api: {
      baseUrl: '/simulated/shieldphp/api/v1',
      version: 'v1',
      enabled: true,
      simulated: true,
      endpoints: [
        ...createCrudEndpoints('users', 'user', {
          id: 'usr-001',
          email: 'developer@example.com',
          role: 'ADMIN',
        }),
        ...createCrudEndpoints('sessions', 'session', {
          id: 'ses-001',
          userId: 'usr-001',
          provider: 'LOCAL',
          status: 'ACTIVE',
        }),
        {
          id: 'login',
          name: 'Iniciar sesión',
          description: 'Simula una operación de autenticación.',
          method: HttpMethod.POST,
          path: '/auth/login',
          requestBody: {
            email: 'developer@example.com',
            password: 'example-password',
          },
          successResponse: {
            status: 200,
            message: 'Autenticación simulada correctamente.',
            data: {
              token: 'mock.jwt.token',
              tokenType: 'Bearer',
            },
          },
          tags: ['Authentication'],
          simulatedDelay: 400,
        },
        {
          id: 'logout',
          name: 'Cerrar sesión',
          description: 'Simula el cierre de una sesión.',
          method: HttpMethod.POST,
          path: '/auth/logout',
          successResponse: {
            status: 200,
            message: 'Sesión finalizada correctamente.',
          },
          tags: ['Authentication'],
          simulatedDelay: 200,
        },
      ],
    },

    caseStudy: {
      introduction: 'Librería de seguridad diseñada para simplificar la autenticación en aplicaciones PHP y Vue.',
      problem: 'La implementación de autenticación y autorización puede repetirse entre proyectos y requerir configuraciones complejas.',
      solution: 'Crear una librería modular con componentes reutilizables y una integración para Vue.js.',
      objectives: [
        'Centralizar funcionalidades de autenticación.',
        'Facilitar el uso de JWT.',
        'Diseñar soporte para OAuth2.',
        'Proporcionar integración con Vue.',
        'Facilitar la protección de rutas.',
      ],
      technicalDecisions: [
        'PHP para el núcleo.',
        'TypeScript para la integración Vue.',
        'JWT para manejo de tokens.',
        'OAuth2 para flujos de autorización.',
        'Integraciones previstas con Laravel y Slim.',
      ],
      challenges: [
        'Separar el núcleo de las integraciones.',
        'Diseñar una API pública consistente.',
        'Mantener una integración sencilla con Vue.',
      ],
      results: [
        'Estructura modular de paquetes.',
        'Diseño de servicios de autenticación.',
        'Integración Vue en desarrollo.',
      ],
      futureImprovements: [
        'Ampliar las pruebas automatizadas.',
        'Mejorar la documentación.',
        'Agregar proveedores de identidad.',
        'Publicar paquetes estables.',
      ],
    },

    demo: {
      type: ProjectDemoType.INTERACTIVE,
      enabled: true,
      description: 'Simulación de autenticación y administración de sesiones.',
      apiPlayground: true,
    },

    links: {
      github: 'https://github.com/isairey/shieldphp',
    },

    metrics: {
      views: 0,
      likes: 0,
    },

    tags: ['PHP', 'Vue.js', 'Security', 'JWT', 'OAuth2', 'Open Source'],

    createdAt: '2026-01-01',
    updatedAt: '2026-12-04',
  },

  /* ==========================================
     6. SOULMATCH AI
  ========================================== */

  {
    id: 'soulmatch-ai',
    name: 'SoulMatch AI',
    slug: 'soulmatch-ai',

    shortDescription:
      'Plataforma de compatibilidad inteligente basada en perfiles y análisis de información.',

    description:
      'Proyecto enfocado en el desarrollo de una plataforma de compatibilidad que contempla perfiles, preferencias, interacciones y servicios de análisis inteligente.',

    type: ProjectType.AI,
    status: ProjectStatus.IN_DEVELOPMENT,
    visibility: ProjectVisibility.PUBLIC,

    featured: true,

    thumbnail: {
      src: '/images/projects/soulmatch-ai.png',
      alt: 'SoulMatch AI',
    },

    technologies: [
      { id: 'java', name: 'Java', primary: true },
      { id: 'spring-boot', name: 'Spring Boot', primary: true },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'flyway', name: 'Flyway' },
      { id: 'ai', name: 'Artificial Intelligence' },
    ],

    features: [
      {
        id: 'profiles',
        title: 'Perfiles',
        description: 'Administración de perfiles de usuario.',
        implemented: false,
        featured: true,
      },
      {
        id: 'preferences',
        title: 'Preferencias',
        description: 'Registro de preferencias de compatibilidad.',
        implemented: false,
      },
      {
        id: 'matching',
        title: 'Compatibilidad',
        description: 'Diseño de un sistema de evaluación de compatibilidad.',
        implemented: false,
        featured: true,
      },
      {
        id: 'subscriptions',
        title: 'Suscripciones',
        description: 'Administración de planes y suscripciones.',
        implemented: false,
      },
    ],

    architecture: createArchitecture(
      'Arquitectura backend organizada por servicios y persistencia relacional.',
      [
        {
          id: 'client',
          name: 'Cliente',
          description: 'Aplicación de usuario.',
          technologies: ['Frontend'],
        },
        {
          id: 'backend',
          name: 'Backend',
          description: 'Servicios de aplicación.',
          technologies: ['Java', 'Spring Boot'],
        },
        {
          id: 'analysis',
          name: 'Compatibilidad',
          description: 'Módulo de análisis previsto.',
          technologies: ['AI'],
        },
        {
          id: 'database',
          name: 'Persistencia',
          description: 'Información de usuarios y suscripciones.',
          technologies: ['PostgreSQL', 'Flyway'],
        },
      ],
      [
        {
          id: 'frontend',
          name: 'Cliente',
          type: ArchitectureComponentType.FRONTEND,
          description: 'Interfaz de usuario.',
        },
        {
          id: 'api',
          name: 'Spring Boot API',
          type: ArchitectureComponentType.API,
          description: 'Servicios de perfiles y suscripciones.',
          technologies: ['Java', 'Spring Boot'],
        },
        {
          id: 'matching',
          name: 'Matching Engine',
          type: ArchitectureComponentType.AI_MODEL,
          description: 'Módulo conceptual de compatibilidad.',
          technologies: ['AI'],
        },
        {
          id: 'database',
          name: 'PostgreSQL',
          type: ArchitectureComponentType.DATABASE,
          description: 'Persistencia de información.',
          technologies: ['PostgreSQL'],
        },
      ],
      [
        { id: 'c1', source: 'frontend', target: 'api', label: 'HTTP / JSON', animated: true },
        { id: 'c2', source: 'api', target: 'matching', label: 'Análisis' },
        { id: 'c3', source: 'api', target: 'database', label: 'Persistencia', animated: true },
      ],
    ),

    database: {
      engine: 'PostgreSQL (simulado)',
      description: 'Modelo ficticio basado en perfiles, preferencias e interacciones.',
      simulated: true,

      tables: [
        createTable(
          'users',
          'Usuarios registrados.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'email', type: 'VARCHAR(150)', unique: true },
            { name: 'username', type: 'VARCHAR(50)' },
            { name: 'status', type: 'VARCHAR(30)' },
          ],
          [
            { id: 'usr-001', email: 'user1@example.com', username: 'user_one', status: 'ACTIVE' },
            { id: 'usr-002', email: 'user2@example.com', username: 'user_two', status: 'ACTIVE' },
          ],
        ),
        createTable(
          'profiles',
          'Perfiles de usuarios.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'user_id', type: 'UUID', foreignKey: true },
            { name: 'display_name', type: 'VARCHAR(100)' },
            { name: 'description', type: 'TEXT' },
          ],
          [
            { id: 'pro-001', user_id: 'usr-001', display_name: 'Alex', description: 'Perfil de ejemplo.' },
            { id: 'pro-002', user_id: 'usr-002', display_name: 'Sam', description: 'Perfil de ejemplo.' },
          ],
        ),
        createTable(
          'preferences',
          'Preferencias de compatibilidad.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'user_id', type: 'UUID', foreignKey: true },
            { name: 'category', type: 'VARCHAR(50)' },
            { name: 'value', type: 'VARCHAR(100)' },
          ],
          [
            { id: 'pref-001', user_id: 'usr-001', category: 'INTERESTS', value: 'Technology' },
            { id: 'pref-002', user_id: 'usr-002', category: 'INTERESTS', value: 'Technology' },
          ],
        ),
        createTable(
          'subscriptions',
          'Planes de suscripción.',
          [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'user_id', type: 'UUID', foreignKey: true },
            { name: 'plan', type: 'VARCHAR(50)' },
            { name: 'status', type: 'VARCHAR(30)' },
          ],
          [
            { id: 'sub-001', user_id: 'usr-001', plan: 'FREE', status: 'ACTIVE' },
            { id: 'sub-002', user_id: 'usr-002', plan: 'PREMIUM', status: 'ACTIVE' },
          ],
        ),
      ],

      relationships: [
        {
          id: 'user-profile',
          sourceTable: 'users',
          sourceColumn: 'id',
          targetTable: 'profiles',
          targetColumn: 'user_id',
          type: 'one-to-one',
        },
        {
          id: 'user-preferences',
          sourceTable: 'users',
          sourceColumn: 'id',
          targetTable: 'preferences',
          targetColumn: 'user_id',
          type: 'one-to-many',
        },
        {
          id: 'user-subscriptions',
          sourceTable: 'users',
          sourceColumn: 'id',
          targetTable: 'subscriptions',
          targetColumn: 'user_id',
          type: 'one-to-many',
        },
      ],
    },

    api: {
      baseUrl: '/simulated/soulmatch/api/v1',
      version: 'v1',
      enabled: true,
      simulated: true,
      endpoints: [
        ...createCrudEndpoints('users', 'user', {
          id: 'usr-001',
          email: 'user1@example.com',
          status: 'ACTIVE',
        }),
        ...createCrudEndpoints('profiles', 'profile', {
          id: 'pro-001',
          userId: 'usr-001',
          displayName: 'Alex',
        }),
        ...createCrudEndpoints('subscriptions', 'subscription', {
          id: 'sub-001',
          plan: 'FREE',
          status: 'ACTIVE',
        }),
        {
          id: 'compatibility',
          name: 'Evaluar compatibilidad',
          description: 'Simula un cálculo de compatibilidad.',
          method: HttpMethod.POST,
          path: '/matching/evaluate',
          requestBody: {
            userId: 'usr-001',
            targetUserId: 'usr-002',
          },
          successResponse: {
            status: 200,
            data: {
              compatibilityScore: 87,
              category: 'HIGH',
              simulated: true,
            },
          },
          tags: ['AI', 'Matching'],
          simulatedDelay: 600,
        },
      ],
    },

    caseStudy: {
      introduction: 'Proyecto orientado a explorar la compatibilidad mediante información estructurada.',
      problem: 'La comparación de perfiles y preferencias requiere organizar diferentes tipos de información.',
      solution: 'Diseñar una plataforma que centralice perfiles, preferencias e información para análisis de compatibilidad.',
      objectives: [
        'Administrar usuarios.',
        'Crear perfiles.',
        'Registrar preferencias.',
        'Diseñar un módulo de compatibilidad.',
        'Gestionar suscripciones.',
      ],
      technicalDecisions: [
        'Spring Boot para servicios backend.',
        'Java para la lógica de negocio.',
        'PostgreSQL para persistencia.',
        'Flyway para migraciones.',
      ],
      challenges: [
        'Diseñar relaciones entre usuarios y perfiles.',
        'Organizar preferencias.',
        'Definir un modelo de evaluación de compatibilidad.',
      ],
      results: [
        'Estructura inicial del backend.',
        'Diseño de entidades.',
        'Migraciones de base de datos.',
      ],
      futureImprovements: [
        'Desarrollar un motor de compatibilidad.',
        'Implementar recomendaciones.',
        'Mejorar los perfiles.',
        'Agregar analítica.',
      ],
    },

    demo: {
      type: ProjectDemoType.INTERACTIVE,
      enabled: true,
      description: 'Simulación de perfiles y evaluación de compatibilidad.',
      apiPlayground: true,
    },

    links: {},

    metrics: {
      views: 0,
      likes: 0,
    },

    tags: ['AI', 'Java', 'Spring Boot', 'PostgreSQL', 'Matching'],

    createdAt: '2026-01-01',
    updatedAt: '2026-12-04',
  },

  /* ==========================================
     7. TEACHERDESK PRO
  ========================================== */

  {
    id: 'teacherdesk-pro',
    name: 'TeacherDesk Pro',
    slug: 'teacherdesk-pro',

    shortDescription:
      'Aplicación de escritorio para apoyar la administración de información escolar.',

    description:
      'Aplicación desarrollada con Python y PySide6, con almacenamiento local mediante SQLite y una interfaz de escritorio.',

    type: ProjectType.DESKTOP,
    status: ProjectStatus.IN_DEVELOPMENT,
    visibility: ProjectVisibility.PUBLIC,

    featured: false,

    thumbnail: {
      src: '/images/projects/teacherdesk.png',
      alt: 'TeacherDesk Pro',
    },

    technologies: [
      { id: 'python', name: 'Python', primary: true },
      { id: 'pyside6', name: 'PySide6', primary: true },
      { id: 'sqlite', name: 'SQLite' },
    ],

    features: [
      {
        id: 'desktop-interface',
        title: 'Interfaz de escritorio',
        description: 'Interfaz gráfica con PySide6.',
        implemented: true,
      },
      {
        id: 'local-database',
        title: 'Base de datos local',
        description: 'Persistencia local con SQLite.',
        implemented: true,
        featured: true,
      },
      {
        id: 'school-management',
        title: 'Administración escolar',
        description: 'Organización de información escolar.',
        implemented: false,
      },
    ],

    architecture: createArchitecture(
      'Arquitectura de aplicación de escritorio con almacenamiento local.',
      [
        {
          id: 'ui',
          name: 'Interfaz gráfica',
          description: 'Componentes visuales.',
          technologies: ['PySide6'],
        },
        {
          id: 'logic',
          name: 'Lógica de aplicación',
          description: 'Procesamiento de operaciones.',
          technologies: ['Python'],
        },
        {
          id: 'storage',
          name: 'Almacenamiento',
          description: 'Persistencia local.',
          technologies: ['SQLite'],
        },
      ],
      [
        {
          id: 'desktop',
          name: 'Desktop UI',
          type: ArchitectureComponentType.FRONTEND,
          description: 'Interfaz de escritorio.',
          technologies: ['PySide6'],
        },
        {
          id: 'services',
          name: 'Application Logic',
          type: ArchitectureComponentType.SERVICE,
          description: 'Lógica de operaciones.',
          technologies: ['Python'],
        },
        {
          id: 'database',
          name: 'SQLite',
          type: ArchitectureComponentType.DATABASE,
          description: 'Base de datos local.',
          technologies: ['SQLite'],
        },
      ],
      [
        { id: 'c1', source: 'desktop', target: 'services', label: 'Eventos', animated: true },
        { id: 'c2', source: 'services', target: 'database', label: 'SQL', animated: true },
      ],
    ),

    database: {
      engine: 'SQLite (simulado)',
      description: 'Representación ficticia de la estructura de datos escolar.',
      simulated: true,

      tables: [
        createTable(
          'students',
          'Información de estudiantes.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'name', type: 'TEXT' },
            { name: 'email', type: 'TEXT' },
            { name: 'grade', type: 'TEXT' },
          ],
          [
            { id: 1, name: 'Ana López', email: 'ana@example.com', grade: '3A' },
            { id: 2, name: 'Carlos Pérez', email: 'carlos@example.com', grade: '2B' },
          ],
        ),
        createTable(
          'teachers',
          'Información de docentes.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'name', type: 'TEXT' },
            { name: 'email', type: 'TEXT' },
            { name: 'subject', type: 'TEXT' },
          ],
          [
            { id: 1, name: 'María García', email: 'maria@example.com', subject: 'Matemáticas' },
            { id: 2, name: 'José Martínez', email: 'jose@example.com', subject: 'Programación' },
          ],
        ),
        createTable(
          'subjects',
          'Materias escolares.',
          [
            { name: 'id', type: 'INTEGER', primaryKey: true },
            { name: 'name', type: 'TEXT' },
            { name: 'teacher_id', type: 'INTEGER', foreignKey: true },
          ],
          [
            { id: 1, name: 'Matemáticas', teacher_id: 1 },
            { id: 2, name: 'Programación', teacher_id: 2 },
          ],
        ),
      ],

      relationships: [
        {
          id: 'teacher-subject',
          sourceTable: 'teachers',
          sourceColumn: 'id',
          targetTable: 'subjects',
          targetColumn: 'teacher_id',
          type: 'one-to-many',
        },
      ],
    },

    api: {
      baseUrl: '/simulated/teacherdesk/api/v1',
      version: 'v1',
      enabled: true,
      simulated: true,
      endpoints: [
        ...createCrudEndpoints('students', 'student', {
          id: 1,
          name: 'Ana López',
          email: 'ana@example.com',
          grade: '3A',
        }),
        ...createCrudEndpoints('teachers', 'teacher', {
          id: 1,
          name: 'María García',
          subject: 'Matemáticas',
        }),
        ...createCrudEndpoints('subjects', 'subject', {
          id: 1,
          name: 'Matemáticas',
          teacherId: 1,
        }),
      ],
    },

    caseStudy: {
      introduction: 'Aplicación de escritorio para la administración de información escolar.',
      problem: 'La gestión de información escolar puede requerir herramientas sencillas y accesibles desde una computadora.',
      solution: 'Crear una aplicación de escritorio con interfaz gráfica y almacenamiento local.',
      objectives: [
        'Diseñar una interfaz gráfica.',
        'Organizar información escolar.',
        'Utilizar una base de datos local.',
        'Separar interfaz y lógica.',
      ],
      technicalDecisions: [
        'Python como lenguaje principal.',
        'PySide6 para la interfaz gráfica.',
        'SQLite para persistencia local.',
      ],
      challenges: [
        'Organizar la interfaz gráfica.',
        'Conectar operaciones con almacenamiento local.',
        'Mantener una estructura modular.',
      ],
      results: [
        'Aplicación de escritorio.',
        'Base de datos SQLite.',
        'Interfaz gráfica funcional.',
      ],
      futureImprovements: [
        'Agregar módulos escolares.',
        'Implementar reportes.',
        'Mejorar la experiencia de usuario.',
        'Agregar respaldos de información.',
      ],
    },

    demo: {
      type: ProjectDemoType.INTERACTIVE,
      enabled: true,
      description: 'Simulación de registros escolares y consultas.',
      apiPlayground: true,
    },

    links: {},

    metrics: {
      views: 0,
      likes: 0,
    },

    tags: ['Python', 'PySide6', 'SQLite', 'Desktop', 'Education'],

    createdAt: '2026-01-01',
    updatedAt: '2026-12-04',
  },
];

/* ============================================
   PROJECT UTILITIES
============================================ */

/**
 * Get a project by its unique ID.
 */
export const getProjectById = (
  id: string,
): Project | undefined => {
  return projects.find((project) => project.id === id);
};

/**
 * Get a project by its URL slug.
 */
export const getProjectBySlug = (
  slug: string,
): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};

/**
 * Get featured projects.
 */
export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured);
};

/**
 * Get projects by type.
 */
export const getProjectsByType = (
  type: ProjectType,
): Project[] => {
  return projects.filter((project) => project.type === type);
};

/**
 * Get projects with interactive demonstrations.
 */
export const getInteractiveProjects = (): Project[] => {
  return projects.filter(
    (project) =>
      project.demo.enabled &&
      project.demo.type === ProjectDemoType.INTERACTIVE,
  );
};

/**
 * Get projects with simulated databases.
 */
export const getProjectsWithDatabase = (): Project[] => {
  return projects.filter(
    (project) => project.database?.simulated === true,
  );
};

/**
 * Get projects with simulated APIs.
 */
export const getProjectsWithApi = (): Project[] => {
  return projects.filter(
    (project) => project.api?.enabled && project.api.simulated,
  );
};

/**
 * Search projects by name, description or technology.
 */
export const searchProjects = (
  query: string,
): Project[] => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return projects;
  }

  return projects.filter((project) => {
    const searchableContent = [
      project.name,
      project.shortDescription,
      project.description,
      ...project.tags,
      ...project.technologies.map((technology) => technology.name),
    ]
      .join(' ')
      .toLowerCase();

    return searchableContent.includes(normalizedQuery);
  });
};

/**
 * Default export.
 */
export default projects;
