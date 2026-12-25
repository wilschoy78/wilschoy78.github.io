import type { Skill } from '../types';

/**
 * Authentic technical skills organized by category
 * Proficiency scale: 1 (Beginner) to 5 (Expert)
 */
export const skills: Skill[] = [
  // Backend & Enterprise
  {
    id: 'java',
    name: 'Java / J2EE',
    category: 'backend',
    proficiency: 5,
    yearsOfExperience: 20,
    icon: 'coffee',
    description: 'Enterprise web applications, JSF, JPA, JDBC, and scalable backend architecture.',
  },
  {
    id: 'spring',
    name: 'Spring Framework & Boot',
    category: 'backend',
    proficiency: 5,
    yearsOfExperience: 12,
    icon: 'layers',
    description: 'Production REST APIs, dependency injection, Hibernate ORM, and security.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    proficiency: 5,
    yearsOfExperience: 7,
    icon: 'server',
    description: 'Server-side JavaScript/TypeScript services, APIs, and distributed workloads.',
  },
  {
    id: 'nestjs',
    name: 'NestJS',
    category: 'backend',
    proficiency: 5,
    yearsOfExperience: 4,
    icon: 'layers',
    description: 'Modular enterprise RESTful APIs with clean data flow, JWT auth, and Swagger.',
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    proficiency: 5,
    yearsOfExperience: 6,
    icon: 'zap',
    description: 'Fast middleware-driven APIs and microservices integration.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    proficiency: 4,
    yearsOfExperience: 5,
    icon: 'code',
    description: 'Frappe/ERPNext customization, scripting, and foundational AI instruction.',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'backend',
    proficiency: 4,
    yearsOfExperience: 8,
    icon: 'code',
    description: 'Moodle LMS block plugin development and custom WordPress solutions.',
  },
  {
    id: 'rest-api',
    name: 'REST APIs',
    category: 'backend',
    proficiency: 5,
    yearsOfExperience: 12,
    icon: 'api',
    description: 'API design, versioning, role-based access control, and OpenAPI documentation.',
  },

  // Frontend
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    proficiency: 5,
    yearsOfExperience: 6,
    icon: 'angular',
    description: 'Enterprise single-page applications with TypeScript, RxJS, and Angular Material.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    proficiency: 5,
    yearsOfExperience: 5,
    icon: 'react',
    description: 'Component architecture, hooks, context state management, and modern SPA tooling.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    proficiency: 5,
    yearsOfExperience: 6,
    icon: 'typescript',
    description: 'Strict static typing across full-stack Node.js, NestJS, Angular, and React apps.',
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'frontend',
    proficiency: 5,
    yearsOfExperience: 15,
    icon: 'javascript',
    description: 'Asynchronous programming, DOM engineering, and interactive visualizations.',
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    category: 'frontend',
    proficiency: 5,
    yearsOfExperience: 20,
    icon: 'code',
    description: 'Semantic markup, responsive layouts, accessibility, and modern Flexbox/Grid.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    proficiency: 4,
    yearsOfExperience: 3,
    icon: 'palette',
    description: 'Utility-first responsive interfaces with structured light and dark themes.',
  },

  // Databases
  {
    id: 'mysql',
    name: 'MySQL & MariaDB',
    category: 'database',
    proficiency: 5,
    yearsOfExperience: 18,
    icon: 'database',
    description: 'Relational schema design, query optimization, and ERPNext/Moodle databases.',
  },
  {
    id: 'oracle',
    name: 'Oracle Database',
    category: 'database',
    proficiency: 4,
    yearsOfExperience: 10,
    icon: 'database',
    description: 'Enterprise database integration, complex SQL queries, and transaction tuning.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    proficiency: 4,
    yearsOfExperience: 5,
    icon: 'database',
    description: 'NoSQL document modeling, aggregation pipelines, and scalable API storage.',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    proficiency: 4,
    yearsOfExperience: 4,
    icon: 'database',
    description: 'Relational modeling, indexing strategies, and transactional integrity.',
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'database',
    proficiency: 4,
    yearsOfExperience: 4,
    icon: 'zap',
    description: 'Caching layers, session handling, and background job queues for ERPNext/APIs.',
  },

  // ERP, LMS & Web Platforms
  {
    id: 'erpnext',
    name: 'ERPNext & Frappe',
    category: 'erp-lms',
    proficiency: 5,
    yearsOfExperience: 4,
    icon: 'layers',
    description: 'End-to-end ERP rollouts covering inventory, sales, accounting, workflows, and reports.',
  },
  {
    id: 'moodle',
    name: 'Moodle LMS',
    category: 'erp-lms',
    proficiency: 5,
    yearsOfExperience: 8,
    icon: 'graduation-cap',
    description: 'Institutional LMS deployment, custom themes, plugin authoring, and faculty training.',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    category: 'erp-lms',
    proficiency: 5,
    yearsOfExperience: 10,
    icon: 'globe',
    description: 'Custom websites, theme customization, SEO setup, security hardening, and maintenance.',
  },

  // Mobile Development
  {
    id: 'kotlin',
    name: 'Kotlin (Android)',
    category: 'mobile',
    proficiency: 4,
    yearsOfExperience: 4,
    icon: 'smartphone',
    description: 'Native Android application development and REST API integration.',
  },
  {
    id: 'swift',
    name: 'Swift (iOS)',
    category: 'mobile',
    proficiency: 4,
    yearsOfExperience: 3,
    icon: 'smartphone',
    description: 'Native iOS application development and responsive mobile UI flows.',
  },

  // Tools, DevOps & Systems
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'tools',
    proficiency: 5,
    yearsOfExperience: 12,
    icon: 'git-branch',
    description: 'Version control, code review workflows, and automated deployment pipelines.',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'tools',
    proficiency: 4,
    yearsOfExperience: 4,
    icon: 'package',
    description: 'Containerized deployments for APIs, ERPNext stacks, and local dev environments.',
  },
  {
    id: 'maven',
    name: 'Maven & Nginx',
    category: 'tools',
    proficiency: 4,
    yearsOfExperience: 10,
    icon: 'settings',
    description: 'Java build automation, reverse proxy configuration, and production hosting.',
  },
  {
    id: 'sysadmin',
    name: 'System & Network Admin',
    category: 'tools',
    proficiency: 4,
    yearsOfExperience: 12,
    icon: 'settings',
    description: 'Linux server administration, ISO quality processes, and institutional IT support.',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'tools',
    proficiency: 4,
    yearsOfExperience: 3,
    icon: 'zap',
    description: 'Fast modern frontend bundling and TypeScript build workflows.',
  },
];

/**
 * Get skills by category
 */
export const getSkillsByCategory = (category: Skill['category']): Skill[] => {
  return skills.filter((skill) => skill.category === category);
};

/**
 * Get skills by proficiency level
 */
export const getSkillsByProficiency = (minProficiency: number): Skill[] => {
  return skills.filter((skill) => skill.proficiency >= minProficiency);
};

/**
 * Get top skills (proficiency 5)
 */
export const getTopSkills = (): Skill[] => {
  return skills.filter((skill) => skill.proficiency >= 5);
};

/**
 * Skill categories for tabbed browsing
 */
export const skillCategories = [
  {
    id: 'backend',
    name: 'Backend & Enterprise',
    description: 'Scalable server-side systems, APIs, and enterprise platforms',
  },
  {
    id: 'frontend',
    name: 'Frontend Development',
    description: 'Responsive, type-safe web interfaces and interactive experiences',
  },
  {
    id: 'database',
    name: 'Database & Storage',
    description: 'Relational and NoSQL modeling, tuning, and caching strategies',
  },
  {
    id: 'erp-lms',
    name: 'ERP, LMS & Web Platforms',
    description: 'Business operations with ERPNext, Moodle LMS, and WordPress',
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    description: 'Native Android and iOS application development',
  },
  {
    id: 'tools',
    name: 'Tools & Systems',
    description: 'Deployment, automation, version control, and IT infrastructure',
  },
] as const;