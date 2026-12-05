
/**
 * DevBlog - Professional Experience Data
 *
 * Professional experience and career history.
 */

import type { ProfessionalExperience } from '../types/profile.types';

export const experiences: ProfessionalExperience[] = [
  {
    id: 'studio-mantis-erp',

    position: 'Backend Developer (Lead Engineer)',
    company: 'Studio Mantis',
    location: 'México',
    employmentType: 'Experiencia profesional',

    startDate: '2025-08-01',
    endDate: '2025-12-31',
    current: false,

    description:
      'Lideré la arquitectura y el desarrollo del backend de un ERP corporativo a la medida, orientado a digitalizar y centralizar las operaciones administrativas, la gestión de personal y los reportes financieros. El sistema llegó a producción y permitió reemplazar completamente los procesos basados en hojas de cálculo manuales.',

    responsibilities: [
      'Lideré la arquitectura y el desarrollo del núcleo backend de un ERP corporativo.',
      'Reemplacé el uso de hojas de cálculo manuales mediante la implementación de un sistema centralizado de gestión empresarial.',
      'Diseñé un esquema de base de datos relacional normalizado hasta la Tercera Forma Normal (3NF) en PostgreSQL, garantizando la integridad y consistencia de la información histórica.',
      'Configuré entornos contenerizados con Docker, manteniendo paridad entre desarrollo y producción.',
      'Centralicé la comunicación entre módulos mediante servicios REST desarrollados con Java 17 y Spring Boot.',
      'Participé en la implementación de funcionalidades para operaciones administrativas, gestión de personal y reportes financieros.'
    ],

    technologies: [
      'Java 17',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
      'REST API'
    ]
  }
];

/**
 * Returns the total number of professional experiences.
 */
export const getExperienceCount = (): number => {
  return experiences.length;
};

/**
 * Returns experiences ordered from newest to oldest.
 */
export const getExperiencesByDate = (): ProfessionalExperience[] => {
  return [...experiences].sort(
    (a, b) =>
      new Date(b.startDate).getTime() -
      new Date(a.startDate).getTime()
  );
};

/**
 * Returns currently active professional experiences.
 */
export const getCurrentExperiences = (): ProfessionalExperience[] => {
  return experiences.filter((experience) => experience.current);
};

export default experiences;
