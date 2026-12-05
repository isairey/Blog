
/**
 * DevBlog - Profile Types
 *
 * Defines the data structures used for the developer profile.
 *
 * @module types/profile
 * @author Isai Reyes
 */

/* ============================================
   PROFILE ENUMS
============================================ */

/**
 * Developer availability status.
 */
export const ProfileAvailability = {
  AVAILABLE: 'available',
  BUSY: 'busy',
  UNAVAILABLE: 'unavailable',
} as const;

export type ProfileAvailability =
  (typeof ProfileAvailability)[keyof typeof ProfileAvailability];

/**
 * Professional experience level.
 */
export const ExperienceLevel = {
  STUDENT: 'student',
  JUNIOR: 'junior',
  MID_LEVEL: 'mid-level',
  SENIOR: 'senior',
  EXPERT: 'expert',
} as const;

export type ExperienceLevel =
  (typeof ExperienceLevel)[keyof typeof ExperienceLevel];

/**
 * Education status.
 */
export const EducationStatus = {
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  PAUSED: 'paused',
} as const;

export type EducationStatus =
  (typeof EducationStatus)[keyof typeof EducationStatus];

/* ============================================
   PERSONAL INFORMATION
============================================ */

export interface PersonalInformation {
  firstName: string;
  lastName: string;
  fullName: string;

  username?: string;
  professionalTitle: string;
  location: string;

  email?: string;
  phone?: string;

  avatar: string;
  coverImage?: string;

  birthDate?: string;
  website?: string;
}

/* ============================================
   DEVELOPER BIOGRAPHY
============================================ */

export interface ProfileBiography {
  shortDescription: string;
  introduction: string;
  about: string;

  mission?: string;
  vision?: string;

  interests: string[];
  specialties: string[];
}

/* ============================================
   SOCIAL NETWORKS
============================================ */

export interface SocialLink {
  id: string;
  platform: string;
  username?: string;
  url: string;
  icon: string;

  label?: string;
  featured?: boolean;
}

/**
 * Developer social profiles.
 */
export interface SocialProfiles {
  github?: SocialLink;
  linkedin?: SocialLink;
  twitter?: SocialLink;
  instagram?: SocialLink;
  facebook?: SocialLink;
  youtube?: SocialLink;
  portfolio?: SocialLink;

  additional?: SocialLink[];
}

/* ============================================
   EDUCATION
============================================ */

export interface Education {
  id: string;

  institution: string;
  degree: string;
  fieldOfStudy: string;

  location?: string;

  startDate: string;
  endDate?: string;

  status: EducationStatus;

  description?: string;
  achievements?: string[];

  certificateUrl?: string;
  institutionLogo?: string;
}

/* ============================================
   CERTIFICATIONS
============================================ */

export interface Certification {
  id: string;

  name: string;
  organization: string;

  issueDate: string;
  expirationDate?: string;

  credentialId?: string;
  credentialUrl?: string;

  image?: string;
}

/* ============================================
   PROFESSIONAL EXPERIENCE
============================================ */

export interface ProfessionalExperience {
  id: string;

  position: string;
  company: string;

  location?: string;

  employmentType?: string;

  startDate: string;
  endDate?: string;

  current: boolean;

  description: string;
  responsibilities: string[];

  technologies?: string[];
  companyLogo?: string;
}

/* ============================================
   ACHIEVEMENTS
============================================ */

export interface Achievement {
  id: string;

  title: string;
  description: string;

  organization?: string;
  event?: string;

  date: string;

  position?: string;
  category?: string;

  image?: string;
  certificateUrl?: string;

  featured?: boolean;
}

/* ============================================
   DEVELOPER STATISTICS
============================================ */

export interface ProfileStatistics {
  yearsOfExperience: number;

  completedProjects: number;
  technologiesUsed: number;

  githubRepositories?: number;
  githubStars?: number;
  githubFollowers?: number;

  competitionsParticipated?: number;
  awardsReceived?: number;
}

/* ============================================
   DEVELOPER AVAILABILITY
============================================ */

export interface AvailabilityInformation {
  status: ProfileAvailability;

  message?: string;

  remoteWork: boolean;
  freelance: boolean;
  fullTime: boolean;
  partTime: boolean;
}

/* ============================================
   PROFILE SEO
============================================ */

export interface ProfileSEO {
  title: string;
  description: string;

  keywords: string[];

  ogImage?: string;
  canonicalUrl?: string;
}

/* ============================================
   MAIN DEVELOPER PROFILE
============================================ */

export interface DeveloperProfile {
  id: string;

  personal: PersonalInformation;

  biography: ProfileBiography;

  social: SocialProfiles;

  education: Education[];

  certifications: Certification[];

  experience: ProfessionalExperience[];

  achievements: Achievement[];

  statistics: ProfileStatistics;

  availability: AvailabilityInformation;

  seo: ProfileSEO;

  experienceLevel: ExperienceLevel;

  languages: string[];

  updatedAt: string;
}

/* ============================================
   PROFILE FORM
============================================ */

export interface ProfileFormData {
  personal: PersonalInformation;
  biography: ProfileBiography;
  social: SocialProfiles;
  availability: AvailabilityInformation;
}

/* ============================================
   PROFILE PREVIEW
============================================ */

export type ProfilePreview = Pick<
  DeveloperProfile,
  | 'id'
  | 'personal'
  | 'biography'
  | 'social'
  | 'experienceLevel'
  | 'availability'
>;

/* ============================================
   PROFILE SECTION
============================================ */

export interface ProfileSection {
  id: string;
  title: string;
  description?: string;
  visible: boolean;
  order: number;
}

/* ============================================
   PROFILE API RESPONSE
============================================ */

export interface ProfileResponse {
  success: boolean;
  message?: string;
  data: DeveloperProfile;
}
