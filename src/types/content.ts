export type ProjectCategory = 'web' | 'make' | 'n8n' | 'design';

export interface ProjectMedia {
  kind: 'video' | 'image';
  src: string;
  /** Still frame shown before a video plays. */
  poster?: string;
  caption: string;
  /** Playback speed for the autoplay preview, e.g. 1.5. */
  playbackRate?: number;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  /** One sentence on what Abdul built. Shown on cards. */
  summary: string;
  /** Abdul's role on the project. */
  role: string;
  /** What he did, as short first-person-free statements of work. */
  contributions: string[];
  /** Measurable or concrete results, only where the source material states them. */
  outcomes?: string[];
  /** Short paragraph on the client and the problem. */
  context: string;
  stack: string[];
  /** Services delivered, shown as tags on cards. The tech stack shows on the detail page. */
  services: string[];
  media: ProjectMedia[];
  links?: ProjectLink[];
  featured?: boolean;
  year?: string;
}

export interface Role {
  id: string;
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  type: 'Full-time' | 'Contract' | 'Internship' | 'Teaching';
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  years: string;
  grade?: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface Recognition {
  title: string;
  issuer: string;
  date: string;
  kind: 'Achievement' | 'Leadership' | 'Participation' | 'Appreciation';
  image: string;
}
