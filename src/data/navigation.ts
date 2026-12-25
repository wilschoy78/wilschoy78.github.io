import type { NavItem, SocialLink } from '../types/index';

/**
 * Main navigation items (single-line concise labels)
 */
export const navigationItems: NavItem[] = [
  { name: 'Home', href: '/', icon: 'home' },
  { name: 'About', href: '/about', icon: 'user' },
  { name: 'Projects', href: '/projects', icon: 'folder' },
  { name: 'AI Tutor', href: '/ai-personal-tutor', icon: 'code' },
  { name: 'Education', href: '/education', icon: 'academic-cap' },
  { name: 'Services', href: '/services', icon: 'briefcase' },
  { name: 'Skills', href: '/skills', icon: 'code' },
  { name: 'Resume', href: '/resume', icon: 'file-text' },
  { name: 'Contact', href: '/contact', icon: 'mail' },
];

/**
 * Canonical social media and professional links
 */
export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/wilschoy78',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/wilson-gayo',
    icon: 'linkedin',
  },
  {
    name: 'Credly',
    url: 'https://www.credly.com/users/wilson-gayo/badges#credly',
    icon: 'award',
  },
  {
    name: 'Google Developers',
    url: 'https://developers.google.com/profile/u/111695751234782502699?utm_source=developer.android.com',
    icon: 'google',
  },
  {
    name: 'X (Twitter)',
    url: 'https://x.com/wilsongayo',
    icon: 'twitter',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/wilsongayo',
    icon: 'facebook',
  },
  {
    name: 'Email',
    url: 'mailto:wilson@questnova.com',
    icon: 'mail',
  },
];

/**
 * Canonical contact information (single source of truth)
 */
export const contactInfo = {
  fullName: 'Wilson A. Gayo',
  displayName: 'Wilson Gayo',
  email: 'wilson@questnova.com',
  publicEmails: [
    'wilson@questnova.com',
    'wilschoy78@gmail.com',
    'wgayo@uc.edu.ph',
  ],
  phone: '+63 917-6203908',
  location: 'Cebu City, Philippines',
  availability: 'Available for freelance & consulting projects',
  responseTime: 'Usually responds within 24 hours',
  timezone: 'UTC+8 (PHT)',
};

/**
 * Canonical professional summary & metrics
 */
export const EXPERIENCE_START_YEAR = 2005;

export const professionalSummary = {
  title: 'Senior Software Developer, Educator & IT Consultant',
  subtitle: 'Full-Stack Web Applications, APIs, ERPNext & Moodle LMS',
  description:
    'Experienced Software Developer, Educator, and Technology Leader with over 20 years in the industry. Graduated with a Master of Science in Information Technology from Cebu Institute of Technology - University (CIT-U), specializing in Java/J2EE, Node.js, NestJS, Angular, React, ERPNext implementation, and Moodle LMS solutions.',
  experienceLabel: '20+',
  projectsCompletedLabel: '50+',
  clientsSatisfiedLabel: '25+',
};
