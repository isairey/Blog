
import {
  ProfileAvailability,
  ExperienceLevel,
  type DeveloperProfile,
} from '../types/profile.types';

/**
 * DevBlog - Developer Profile
 *
 * Main professional profile information.
 *
 * @module data/profile
 * @author Isai Reyes
 */

export const profile: DeveloperProfile = {
  id: 'isai-reyes',

  /* ============================================
     PERSONAL INFORMATION
  ============================================ */

  personal: {
    firstName: 'Isai',
    lastName: 'Reyes Peña',
    fullName: 'Isai Reyes Peña',

    username: 'DevSnow',
    professionalTitle: 'Desarrollador Full Stack',
    location: 'México',

    avatar: '/images/avatar.png',

    website: '',
    email: '',
    phone: '',
  },

  /* ============================================
     BIOGRAPHY
  ============================================ */

  biography: {
    shortDescription:
      'Desarrollador Full Stack interesado en construir soluciones tecnológicas modernas, escalables e innovadoras.',

    introduction:
      'Soy Isai Reyes Peña, desarrollador Full Stack con formación en Ingeniería en Sistemas Computacionales. Me apasiona el desarrollo de software, la resolución de problemas y la creación de herramientas que aprovechen la tecnología para generar soluciones útiles.',

    about: `
Me interesa desarrollar aplicaciones web y móviles que combinen una buena experiencia de usuario con arquitecturas sólidas, eficientes y mantenibles.

Trabajo con tecnologías del ecosistema JavaScript y TypeScript, así como herramientas para el desarrollo backend, gestión de bases de datos y construcción de APIs.

También exploro áreas como Inteligencia Artificial, Machine Learning, Computer Vision y Deep Learning.

Mi interés por la innovación tecnológica me ha llevado a participar en proyectos y competencias de robótica, donde he podido desarrollar habilidades de resolución de problemas, pensamiento lógico y trabajo en equipo.

Mi objetivo es continuar fortaleciendo mis habilidades técnicas, desarrollar proyectos de impacto y enfrentar nuevos desafíos dentro de la ingeniería de software.
    `.trim(),

    interests: [
      'Desarrollo Full Stack',
      'Inteligencia Artificial',
      'Machine Learning',
      'Computer Vision',
      'Deep Learning',
      'Desarrollo móvil',
      'Robótica',
      'Arquitectura de software',
      'Desarrollo de APIs',
    ],

    specialties: [
      'Desarrollo frontend',
      'Desarrollo backend',
      'Diseño e integración de APIs REST',
      'Bases de datos relacionales y NoSQL',
      'Desarrollo de aplicaciones web',
      'Desarrollo de aplicaciones móviles',
    ],
  },

  /* ============================================
     SOCIAL NETWORKS
  ============================================ */

  social: {
    // Agrega aquí tus redes sociales.
    //
    // github: {
    //   id: 'github',
    //   platform: 'GitHub',
    //   username: 'tu-usuario',
    //   url: 'https://github.com/tu-usuario',
    //   icon: 'github',
    //   featured: true,
    // },
  },

  /* ============================================
     EDUCATION
  ============================================ */

  education: [
    // Agregar formación académica con fechas confirmadas.
    //
    // {
    //   id: 'ingenieria-sistemas',
    //   institution: 'Instituto Tecnológico de Tlaxiaco',
    //   degree: 'Ingeniería',
    //   fieldOfStudy: 'Sistemas Computacionales',
    //   startDate: 'AAAA-MM',
    //   endDate: 'AAAA-MM',
    //   status: EducationStatus.COMPLETED,
    // }
  ],

  /* ============================================
     CERTIFICATIONS
  ============================================ */

  certifications: [],

  /* ============================================
     PROFESSIONAL EXPERIENCE
  ============================================ */

  experience: [],

  /* ============================================
     ACHIEVEMENTS
  ============================================ */

  achievements: [
    // Agregar reconocimientos de:
    // - Robomatrix Continental
    // - RoboDuca
    // - RoboChallenge
    // - Infomatrix
    //
    // Se incorporarán con sus fechas y categorías confirmadas.
  ],

  /* ============================================
     STATISTICS
  ============================================ */

  statistics: {
    yearsOfExperience: 0,

    completedProjects: 0,
    technologiesUsed: 0,

    githubRepositories: 0,
    githubStars: 0,
    githubFollowers: 0,

    competitionsParticipated: 0,
    awardsReceived: 0,
  },

  /* ============================================
     AVAILABILITY
  ============================================ */

  availability: {
    status: ProfileAvailability.AVAILABLE,

    message: 'Abierto a nuevos retos y oportunidades profesionales.',

    remoteWork: false,
    freelance: false,
    fullTime: false,
    partTime: false,
  },

  /* ============================================
     EXPERIENCE LEVEL
  ============================================ */

  experienceLevel: ExperienceLevel.STUDENT,

  /* ============================================
     LANGUAGES
  ============================================ */

  languages: [
    'Español',
  ],

  /* ============================================
     SEO
  ============================================ */

  seo: {
    title: 'Isai Reyes Peña | Desarrollador Full Stack',

    description:
      'Portafolio profesional de Isai Reyes Peña. Desarrollador Full Stack interesado en inteligencia artificial, desarrollo web, aplicaciones móviles y robótica.',

    keywords: [
      'Isai Reyes Peña',
      'Desarrollador Full Stack',
      'Desarrollador de software',
      'React',
      'TypeScript',
      'JavaScript',
      'Spring Boot',
      'Node.js',
      'Python',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Inteligencia Artificial',
      'Machine Learning',
      'Computer Vision',
      'Robótica',
      'Portafolio de desarrollador',
    ],
  },

  /* ============================================
     METADATA
  ============================================ */

  updatedAt: '2026-12-04',
};

export default profile;
