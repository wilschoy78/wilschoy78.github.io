import { contactInfo, professionalSummary, socialLinks } from './navigation';
import { projectFacts } from './projectFacts';
import { services } from './services';
import { skills, skillCategories } from './skills';
import { experience, teachingExperience, education } from './experience';
import { certifications } from './certifications';

export interface RouteLink {
  label: string;
  to: string;
}

export interface KnowledgeChunk {
  id: string;
  title: string;
  section: string;
  route: string;
  linkLabel: string;
  keywords: string[];
  content: string;
}

export const ALLOWED_ROUTES = new Set<string>([
  '/',
  '/about',
  '/projects',
  '/ai-personal-tutor',
  '/education',
  '/services',
  '/skills',
  '/resume',
  '/contact',
]);

export const STARTER_QUESTIONS: string[] = [
  'What services do you offer?',
  'Tell me about your projects',
  'What IBM & Credly certificates do you have?',
  'Tell me about the AI Personal Tutor plugin',
  'How can I contact or hire you?',
];

const credlyCerts = certifications.filter((c) => c.group === 'credly');
const completedCerts = certifications.filter((c) => c.group === 'completed');

/**
 * Pure-text knowledge base constructed directly from portfolio data modules
 * and curated FAQ entries (used identically by server-side Gemini RAG and client fallback search).
 */
export const knowledgeBase: KnowledgeChunk[] = [
  {
    id: 'profile-overview',
    title: 'About Wilson A. Gayo',
    section: 'Profile',
    route: '/about',
    linkLabel: 'About Page',
    keywords: [
      'wilson',
      'gayo',
      'about',
      'who',
      'bio',
      'background',
      'profile',
      'experience',
      'years',
      'cebu',
      'philippines',
      'cit',
      'msit',
      'masters',
    ],
    content: `${contactInfo.fullName} is a ${professionalSummary.title} based in ${contactInfo.location} with over ${professionalSummary.experienceLabel} years in the software industry and ${professionalSummary.projectsCompletedLabel} completed projects. ${professionalSummary.description}`,
  },
  {
    id: 'contact-and-availability',
    title: 'Contact Information & Availability',
    section: 'Contact',
    route: '/contact',
    linkLabel: 'Contact Page',
    keywords: [
      'contact',
      'email',
      'phone',
      'call',
      'reach',
      'hire',
      'quote',
      'schedule',
      'consultation',
      'available',
      'availability',
      'response',
      'timezone',
      'message',
      'emailjs',
      'social',
      'linkedin',
      'github',
    ],
    content: `You can reach Wilson directly via the contact form on the Contact page (/contact, powered by EmailJS), by email at ${contactInfo.email}, or by phone at ${contactInfo.phone}. Location: ${contactInfo.location} (${contactInfo.timezone}). Status: ${contactInfo.availability}. ${contactInfo.responseTime}. Social profiles: ${socialLinks
      .filter((s) => s.name !== 'Email')
      .map((s) => `${s.name}: ${s.url}`)
      .join(', ')}.`,
  },
  {
    id: 'resume-cv',
    title: 'Resume & Downloadable CV',
    section: 'Resume',
    route: '/resume',
    linkLabel: 'View Resume',
    keywords: ['resume', 'cv', 'download', 'pdf', 'print', 'curriculum', 'vitae', 'summary'],
    content: `Wilson's printable A4 resume is available on the Resume page (/resume), where visitors can print/save as PDF or download the official CV file (wilson-gayo-cv-2025.pdf). It summarizes ${professionalSummary.experienceLabel} years of software engineering, academic roles, education, and core technical skills.`,
  },
  {
    id: 'ai-personal-tutor-plugin',
    title: 'AI Personal Tutor (Moodle Block Plugin)',
    section: 'AI Tutor Plugin',
    route: '/ai-personal-tutor',
    linkLabel: 'AI Personal Tutor',
    keywords: [
      'ai',
      'tutor',
      'personal',
      'moodle',
      'plugin',
      'block',
      'block_ai_tutor',
      'zip',
      'download',
      'course',
      'grounded',
      'adaptive',
      'lms',
      'install',
    ],
    content: `AI Personal Tutor (Blocks :: block_ai_tutor, release v1.0.0) is a Moodle block plugin maintained by ${contactInfo.displayName} (currently waiting for Moodle directory approval). It embeds a course-aware AI tutor grounded in instructor course materials like pages and PDFs, providing adaptive hints while preserving teacher oversight and academic integrity. Compatible with Moodle 3.9 through 5.2. You can download block_ai_tutor.zip and view version, compatibility, translation, and installation details on the AI Tutor page (/ai-personal-tutor).`,
  },
  {
    id: 'arrays-3d-presentation',
    title: 'Interactive 3D Array Data Structures Presentation',
    section: 'Education',
    route: '/education',
    linkLabel: 'Education Page',
    keywords: [
      'array',
      'arrays',
      '3d',
      'visualization',
      'presentation',
      'three.js',
      'webgl',
      'gsap',
      'data',
      'structures',
      'memory',
      'teaching',
      'interactive',
      'demo',
    ],
    content: `The Interactive 3D Array Data Structures Presentation (/arrays.html, featured on /education and /projects) is a 45-minute beginner-to-intermediate teaching tool built with JavaScript, Three.js, WebGL, and GSAP. It visualizes array basics, memory layout, insertion, deletion, searching, sorting, and performance with syntax-highlighted code examples.`,
  },
  {
    id: 'services-summary',
    title: 'Professional Services Overview',
    section: 'Services',
    route: '/services',
    linkLabel: 'Services Page',
    keywords: [
      'service',
      'services',
      'offer',
      'provide',
      'consulting',
      'consultation',
      'erpnext',
      'moodle',
      'lms',
      'wordpress',
      'custom',
      'software',
      'website',
      'development',
    ],
    content: `Wilson offers ${services.length} professional services detailed on /services: ${services
      .map((s) => s.title)
      .join(', ')}. To request a quote or schedule a consultation, submit your requirements on the Contact page (/contact).`,
  },
  ...services.map((service) => ({
    id: `service-${service.id}`,
    title: service.title,
    section: 'Services',
    route: '/services',
    linkLabel: 'Services Page',
    keywords: [
      service.title.toLowerCase(),
      service.category,
      ...(service.technologies ?? []).map((t) => t.toLowerCase()),
      ...service.features.slice(0, 4).map((f) => f.toLowerCase()),
    ],
    content: `${service.title} (${service.category}): ${service.description} Key features: ${service.features.join(', ')}.${
      service.technologies?.length ? ` Technologies: ${service.technologies.join(', ')}.` : ''
    }${
      service.links?.length
        ? ` Live examples: ${service.links.map((l) => `${l.label} (${l.url})`).join(', ')}.`
        : ''
    }`,
  })),
  {
    id: 'projects-summary',
    title: 'Portfolio Projects Overview',
    section: 'Projects',
    route: '/projects',
    linkLabel: 'Projects Page',
    keywords: ['project', 'projects', 'portfolio', 'work', 'demo', 'live', 'code', 'github', 'source'],
    content: `The Projects page (/projects) showcases ${projectFacts.length} projects across Web, API, and Tool categories with live search and filtering. Projects include: ${projectFacts
      .map((p) => p.title)
      .join('; ')}. Live demos and public GitHub source links are available directly on project cards where published.`,
  },
  ...projectFacts.map((project) => ({
    id: `project-${project.id}`,
    title: project.title,
    section: 'Projects',
    route: '/projects',
    linkLabel: 'Projects Page',
    keywords: [
      ...project.title.toLowerCase().split(/\s+/),
      project.category,
      project.status,
      ...project.technologies.map((t) => t.toLowerCase()),
    ],
    content: `${project.title} (${project.category}, ${
      project.status === 'in-progress' ? 'in progress' : 'completed'
    }): ${project.longDescription || project.description} Technologies: ${project.technologies.join(', ')}.${
      project.demoUrl ? ` Live link: ${project.demoUrl}.` : ''
    }${project.githubUrl ? ` Source code: ${project.githubUrl}.` : ''}`,
  })),
  {
    id: 'skills-overview',
    title: 'Technical Skills & Expertise',
    section: 'Skills',
    route: '/skills',
    linkLabel: 'Skills Page',
    keywords: [
      'skill',
      'skills',
      'tech',
      'stack',
      'technology',
      'technologies',
      'language',
      'languages',
      'framework',
      'java',
      'spring',
      'node',
      'nestjs',
      'angular',
      'react',
      'typescript',
      'python',
      'php',
      'mysql',
      'oracle',
      'mongodb',
      'postgresql',
      'redis',
      'kotlin',
      'swift',
      'docker',
      'erpnext',
      'moodle',
      'wordpress',
    ],
    content: `Across ${skillCategories.length} categories on /skills (${skills.length} skills total): ${skillCategories
      .map((cat) => {
        const list = skills
          .filter((s) => s.category === cat.id)
          .map((s) => s.name)
          .join(', ');
        return `${cat.name}: ${list}`;
      })
      .join(' | ')}.`,
  },
  {
    id: 'experience-industry',
    title: 'Industry Work Experience',
    section: 'Experience',
    route: '/about',
    linkLabel: 'About Page',
    keywords: [
      'work',
      'job',
      'career',
      'company',
      'questnova',
      'ninja',
      'summit',
      'senior',
      'developer',
      'history',
      'employer',
      'employment',
    ],
    content: experience
      .map(
        (exp) =>
          `${exp.title} at ${exp.company} (${exp.location}, ${new Date(exp.startDate).getFullYear()}–${
            exp.current ? 'Present' : exp.endDate ? new Date(exp.endDate).getFullYear() : ''
          }): ${exp.description.slice(0, 3).join('; ')}. Tech: ${exp.technologies.join(', ')}.`
      )
      .join(' '),
  },
  {
    id: 'experience-teaching',
    title: 'Teaching & Academic Experience',
    section: 'Teaching',
    route: '/about',
    linkLabel: 'About Page',
    keywords: [
      'teach',
      'teaching',
      'teacher',
      'faculty',
      'professor',
      'instructor',
      'university',
      'college',
      'uc',
      'benedicto',
      'visayas',
      'uv',
      'golden',
      'success',
      'chairperson',
      'trade-tech',
      'iso',
    ],
    content: teachingExperience
      .map(
        (exp) =>
          `${exp.title} at ${exp.company} (${new Date(exp.startDate).getFullYear()}–${
            exp.current ? 'Present' : exp.endDate ? new Date(exp.endDate).getFullYear() : ''
          }): ${exp.description.slice(0, 2).join('; ')}.`
      )
      .join(' '),
  },
  {
    id: 'education-degrees',
    title: 'Academic Degrees & Education',
    section: 'Education',
    route: '/about',
    linkLabel: 'About Page',
    keywords: [
      'education',
      'degree',
      'degrees',
      'school',
      'graduated',
      'master',
      'msit',
      'bachelor',
      'bscs',
      'computer',
      'science',
      'cit-u',
      'uv',
      'eastern',
      'diploma',
    ],
    content: education
      .map(
        (edu) =>
          `${edu.degree}, ${edu.institution} (${new Date(edu.startDate).getFullYear()}–${new Date(
            edu.endDate
          ).getFullYear()}): ${edu.description}`
      )
      .join(' '),
  },
  {
    id: 'certifications-credly',
    title: `Credly Digital Credentials (${credlyCerts.length})`,
    section: 'Certifications',
    route: '/education',
    linkLabel: 'View Certificates',
    keywords: [
      'credly',
      'badge',
      'badges',
      'credential',
      'credentials',
      'certificate',
      'certificates',
      'certification',
      'certifications',
      'ibm',
      'ai',
      'fundamentals',
      'watson',
      'trustworthy',
      'ethics',
      'nlp',
      'machine',
      'learning',
    ],
    content: `Wilson holds ${credlyCerts.length} Credly digital credentials (all viewable as PDFs on /education): ${credlyCerts
      .map((c) => c.title)
      .join(', ')}. Credly profile: https://www.credly.com/users/wilson-gayo/badges#credly.`,
  },
  {
    id: 'certifications-completed',
    title: `IBM SkillsBuild Completed Learning (${completedCerts.length})`,
    section: 'Certifications',
    route: '/education',
    linkLabel: 'View Certificates',
    keywords: [
      'ibm',
      'skillsbuild',
      'completed',
      'learning',
      'course',
      'courses',
      'certificate',
      'certificates',
      'certification',
      'granite',
      'rag',
      'llm',
      'chatbot',
      'vector',
      'embeddings',
      'multiagent',
      'agents',
      'speech',
      'watson',
    ],
    content: `Wilson has completed ${completedCerts.length} IBM SkillsBuild AI courses (totaling ${certifications.length} PDF certificates on /education): ${completedCerts
      .map((c) => c.title)
      .join(', ')}.`,
  },
  {
    id: 'faq-site-stack',
    title: 'How This Portfolio Website Was Built',
    section: 'FAQ',
    route: '/skills',
    linkLabel: 'Skills Page',
    keywords: ['built', 'website', 'site', 'framework', 'vite', 'tailwind', 'emailjs', 'faq', 'theme', 'dark'],
    content:
      'This portfolio site is built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons, with light/dark mode support. The Contact form sends messages client-side via EmailJS, and this built-in assistant combines server-side Gemini AI with local search over portfolio data.',
  },
  {
    id: 'faq-rates-weekends',
    title: 'Consultations, Weekends & Quotes',
    section: 'FAQ',
    route: '/contact',
    linkLabel: 'Contact Page',
    keywords: ['weekend', 'weekends', 'hours', 'price', 'pricing', 'cost', 'rate', 'rates', 'quote', 'budget', 'consult'],
    content:
      'For project quotes, share your requirements through the Contact page (/contact) and Wilson usually responds within 24 hours during business days (UTC+8 PHT). He is available for urgent matters on weekends and prefers scheduling discovery calls on weekdays. Pricing depends on scope across custom web apps, APIs, ERPNext, Moodle LMS, and WordPress.',
  },
];

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'was',
  'were',
  'be',
  'been',
  'being',
  'am',
  'do',
  'does',
  'did',
  'can',
  'could',
  'would',
  'should',
  'will',
  'what',
  'which',
  'who',
  'whom',
  'where',
  'when',
  'why',
  'how',
  'tell',
  'me',
  'you',
  'your',
  'yours',
  'about',
  'with',
  'for',
  'from',
  'into',
  'onto',
  'in',
  'on',
  'at',
  'to',
  'of',
  'and',
  'or',
  'if',
  'any',
  'some',
  'have',
  'has',
  'had',
  'hi',
  'hello',
  'hey',
  'please',
  'show',
  'give',
  'list',
  'more',
]);

const SYNONYMS: Record<string, string[]> = {
  cv: ['resume', 'pdf'],
  resume: ['cv', 'pdf'],
  hire: ['contact', 'quote', 'available', 'consultation'],
  price: ['quote', 'cost', 'contact'],
  cost: ['quote', 'price', 'contact'],
  rate: ['quote', 'cost', 'contact'],
  cert: ['certificate', 'certification', 'credly', 'ibm'],
  certs: ['certificates', 'certifications', 'credly', 'ibm'],
  badge: ['credly', 'credential'],
  badges: ['credly', 'credentials'],
  mail: ['email', 'contact'],
  reach: ['contact', 'email', 'phone'],
  work: ['projects', 'experience'],
  app: ['application', 'web', 'projects'],
  erp: ['erpnext', 'frappe'],
  lms: ['moodle', 'courses'],
  plugin: ['moodle', 'block_ai_tutor', 'tutor'],
  teach: ['teaching', 'faculty', 'education'],
  degree: ['education', 'msit', 'bscs'],
  masters: ['msit', 'cit-u', 'education'],
  github: ['source', 'code', 'projects'],
};

function tokenize(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9+.#/\s-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));

  const expanded = new Set<string>(cleaned);
  for (const token of cleaned) {
    const syns = SYNONYMS[token];
    if (syns) {
      for (const s of syns) expanded.add(s);
    }
  }
  return Array.from(expanded);
}

/**
 * Ranks portfolio knowledge chunks using weighted keyword, title, and content term scoring.
 */
export function retrieveRelevantChunks(query: string, topK = 5): KnowledgeChunk[] {
  const normalizedQuery = query.toLowerCase().trim();
  const terms = tokenize(normalizedQuery);

  if (terms.length === 0) {
    return knowledgeBase.slice(0, topK);
  }

  const scored = knowledgeBase.map((chunk) => {
    const titleLower = chunk.title.toLowerCase();
    const sectionLower = chunk.section.toLowerCase();
    const contentLower = chunk.content.toLowerCase();
    const keywordsJoined = chunk.keywords.join(' ').toLowerCase();

    let score = 0;

    if (normalizedQuery.length >= 4 && (titleLower.includes(normalizedQuery) || contentLower.includes(normalizedQuery))) {
      score += 10;
    }

    for (const term of terms) {
      if (chunk.keywords.some((kw) => kw === term)) {
        score += 5;
      } else if (keywordsJoined.includes(term)) {
        score += 2.5;
      }

      if (titleLower.includes(term)) {
        score += 4;
      }
      if (sectionLower.includes(term)) {
        score += 2;
      }
      if (contentLower.includes(term)) {
        score += 1.5;
      }
    }

    // Prefer overview chunks slightly when query is broad
    if (chunk.id.endsWith('-overview') || chunk.id.endsWith('-summary')) {
      score += 0.6;
    }

    return { chunk, score };
  });

  const hits = scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((item) => item.chunk);

  return hits.length > 0 ? hits : knowledgeBase.slice(0, 3);
}

export function extractUniqueLinks(chunks: KnowledgeChunk[], limit = 3): RouteLink[] {
  const seen = new Set<string>();
  const links: RouteLink[] = [];

  for (const chunk of chunks) {
    if (ALLOWED_ROUTES.has(chunk.route) && !seen.has(chunk.route)) {
      seen.add(chunk.route);
      links.push({ label: chunk.linkLabel, to: chunk.route });
    }
    if (links.length >= limit) break;
  }

  return links;
}

/**
 * Deterministic browser-side fallback answer generated directly from retrieved portfolio chunks.
 */
export function buildLocalFallbackAnswer(query: string): { text: string; links: RouteLink[] } {
  const trimmed = query.trim().toLowerCase();

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(trimmed)) {
    return {
      text: `Hello! I can help you explore ${contactInfo.fullName}'s portfolio—ask about his services, projects, 20+ years of experience, 27 IBM & Credly certificates, the AI Personal Tutor Moodle plugin, or how to get in touch.`,
      links: [
        { label: 'Projects Page', to: '/projects' },
        { label: 'Services Page', to: '/services' },
        { label: 'Contact Page', to: '/contact' },
      ],
    };
  }

  const chunks = retrieveRelevantChunks(query, 3);
  const top = chunks[0];
  const secondary = chunks.slice(1, 2);

  if (!top) {
    return {
      text: `I couldn't find a direct match for that question. You can browse Wilson's Services, Projects, Education, or send him a message at ${contactInfo.email}.`,
      links: [
        { label: 'About Page', to: '/about' },
        { label: 'Contact Page', to: '/contact' },
      ],
    };
  }

  const lines = [top.content];
  if (secondary.length > 0 && secondary[0].section !== top.section) {
    lines.push(secondary[0].content);
  }

  return {
    text: lines.join('\n\n'),
    links: extractUniqueLinks(chunks, 3),
  };
}
