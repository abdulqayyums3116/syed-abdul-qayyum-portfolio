/**
 * One place for everything that identifies the site and its owner.
 * Change a link here and it updates the header, footer, contact page, SEO tags and sitemap.
 */
export const site = {
  name: 'Syed Abdul Qayyum',
  shortName: 'Syed Abdul Qayyum',
  url: 'https://abdulqayyum.site',
  role: 'Full Stack Developer & AI Automation Engineer',
  headline: 'Team Lead · Full Stack Developer · AI Automation Engineer',
  description:
    'Syed Abdul Qayyum is a full stack developer and AI automation engineer in Lahore. He builds web apps, automates business systems with n8n and Make.com, and drives growth with SEO, AEO and GEO.',
  location: 'Lahore, Pakistan',
  email: 'aq653837@gmail.com',
  phone: '+92 337 0466782',
  phoneHref: 'tel:+923370466782',
  whatsapp: 'https://wa.me/923370466782',
  resume: '/resume/Syed_Abdul_Qayyum_Resume.pdf',
  company: 'CodeSquad.ai',
  social: {
    linkedin: 'https://www.linkedin.com/in/syed-abdul-qayyum',
    // Same account as the resume and the previous site.
    github: 'https://github.com/qayyums3116',
    facebook: 'https://www.facebook.com/profile.php?id=100084147759219',
    instagram: 'https://www.instagram.com/abdul_qayyum_3116',
  },
  /** Full-time since April 2024; internship Sep 2022 – Oct 2023. */
  careerStartYear: 2022,
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Work' },
  { href: '/experience', label: 'Experience' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;
