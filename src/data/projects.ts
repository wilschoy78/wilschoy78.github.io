import type { Project } from '../types';
import colegioWebsiteImg from '../assets/images/colegio_website_1798209962182.jpg';
import colegioMisImg from '../assets/images/colegio_mis_1798209963110.jpg';
import array3dVizImg from '../assets/images/array_3d_viz_1798209963861.jpg';
import erpnextRetailImg from '../assets/images/erpnext_retail_1798209963337.jpg';
import emrCashierImg from '../assets/images/emr_cashier_1798209965494.jpg';
import enterpriseApiImg from '../assets/images/enterprise_api_1798209965311.jpg';

/**
 * Portfolio projects data
 * Top 6 featured projects use locally generated studio thumbnails.
 * Remaining 3 projects render crisp inline SVG technical previews via `previewVariant`.
 */
export const projects: Project[] = [
  {
    id: 'colegio-de-alicia-website',
    title: 'Colegio De Alicia Official Website',
    description: 'Public-facing institutional website for Colegio De Alicia, Alicia, Bohol.',
    longDescription:
      'A modern, responsive institutional website for Colegio De Alicia featuring program information, community highlights, mission and values, and future academic offerings. The site emphasizes accessibility, clear content structure, and fast performance for a broad audience.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    imageUrl: colegioWebsiteImg,
    demoUrl: 'https://www.colegiodealicia.com/',
    githubUrl: '',
    featured: true,
    category: 'web',
    status: 'in-progress',
    startDate: '2025-09-01',
  },
  {
    id: 'colegio-de-alicia-mis-login',
    title: 'Colegio De Alicia School Management System',
    description: 'Secure MIS login portal for Colegio De Alicia faculty and staff.',
    longDescription:
      'Authenticated access portal for the Colegio De Alicia Management Information System, designed around clear user flows, role-aware entry, and dependable security for faculty and administrative staff.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    imageUrl: colegioMisImg,
    demoUrl: 'https://mis.colegiodealicia.com/login',
    githubUrl: '',
    featured: true,
    category: 'web',
    status: 'in-progress',
    startDate: '2025-09-01',
  },
  {
    id: 'array-data-structures-3d',
    title: 'Interactive 3D Array Data Structures Presentation',
    description: 'Educational 3D visualization demonstrating array concepts and operations.',
    longDescription:
      'An immersive educational presentation that teaches array data structures through interactive 3D visualizations. Features animated demonstrations of insertion, deletion, searching, and sorting built with Three.js, GSAP, and syntax-highlighted code examples.',
    technologies: ['Three.js', 'JavaScript', 'GSAP', 'HTML5', 'CSS3', 'Highlight.js', 'Tailwind CSS'],
    imageUrl: array3dVizImg,
    demoUrl: '/arrays.html',
    githubUrl: 'https://github.com/wilschoy78/array-visualization',
    featured: true,
    category: 'tool',
    status: 'completed',
    startDate: '2024-12-01',
    endDate: '2024-12-31',
  },
  {
    id: 'erpnext-retail-implementation',
    title: 'ERPNext Implementation for Retail Appliance Company',
    description: 'End-to-end ERP system implementation using ERPNext and Frappe.',
    longDescription:
      'Comprehensive ERPNext rollout for a retail appliance business covering inventory management, sales, purchasing, accounting, and CRM. Custom workflows and operational reports streamline daily retail operations.',
    technologies: ['ERPNext', 'Python', 'Frappe Framework', 'MySQL', 'JavaScript', 'Jinja2'],
    imageUrl: erpnextRetailImg,
    githubUrl: 'https://github.com/wilschoy78/erpnext-retail-implementation',
    featured: true,
    category: 'web',
    status: 'in-progress',
    startDate: '2024-10-01',
  },
  {
    id: 'emr-cashier-system',
    title: 'EMR Cashier-Supported Inventory and Sales System',
    description: 'Enhanced Manual Recording POS automating sales, stock, and reporting.',
    longDescription:
      'Empowers cashiers with an intuitive interface that automates inventory tracking, order creation, and daily sales reporting—eliminating manual count errors and supporting faster, data-driven store decisions.',
    technologies: ['Java Enterprise Edition', 'Angular', 'MySQL', 'Spring Boot', 'TypeScript', 'Bootstrap'],
    imageUrl: emrCashierImg,
    githubUrl: 'https://github.com/wilschoy78/emr-cashier-system',
    featured: true,
    category: 'web',
    status: 'completed',
    startDate: '2023-01-01',
    endDate: '2023-12-31',
  },
  {
    id: 'nestjs-api-platform',
    title: 'Enterprise API Platform',
    description: 'Scalable RESTful API platform built with NestJS and MongoDB.',
    longDescription:
      'A robust enterprise-grade API platform featuring modular microservices architecture, JWT authentication, automated testing, Swagger documentation, and containerized deployment.',
    technologies: ['NestJS', 'MongoDB', 'TypeScript', 'JWT', 'Swagger', 'Docker'],
    imageUrl: enterpriseApiImg,
    githubUrl: 'https://github.com/wilschoy78/nestjs-api-platform',
    featured: true,
    category: 'api',
    status: 'completed',
    startDate: '2023-06-01',
    endDate: '2023-11-30',
  },
  {
    id: 'angular-enterprise-dashboard',
    title: 'Enterprise Analytics Dashboard',
    description: 'Business intelligence dashboard built with Angular and RxJS.',
    longDescription:
      'A feature-rich enterprise dashboard providing real-time analytics, data visualization, role-based user management, and multi-source reporting built with Angular and MySQL.',
    technologies: ['Angular', 'TypeScript', 'Chart.js', 'RxJS', 'Angular Material', 'MySQL'],
    previewVariant: 'analytics',
    githubUrl: 'https://github.com/wilschoy78/angular-enterprise-dashboard',
    featured: false,
    category: 'web',
    status: 'completed',
    startDate: '2022-09-01',
    endDate: '2023-02-28',
  },
  {
    id: 'nodejs-microservices',
    title: 'Node.js Microservices Architecture',
    description: 'Distributed microservices system with Node.js, Redis, and RabbitMQ.',
    longDescription:
      'A scalable distributed microservices system featuring service discovery, API gateway routing, event-driven messaging, and Docker-based horizontal scaling.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Docker', 'Redis', 'RabbitMQ'],
    previewVariant: 'microservices',
    githubUrl: 'https://github.com/wilschoy78/nodejs-microservices',
    featured: false,
    category: 'api',
    status: 'completed',
    startDate: '2022-03-01',
    endDate: '2022-08-31',
  },
  {
    id: 'java-web-application',
    title: 'Java Enterprise Web Application',
    description: 'Full-stack enterprise web application using Java EE and MySQL.',
    longDescription:
      'Comprehensive Java Enterprise Edition web application featuring user authentication, role-based access control, JPA persistence, and structured reporting built with Maven.',
    technologies: ['Java Enterprise Edition', 'JSF', 'MySQL', 'JPA', 'CDI', 'Maven'],
    previewVariant: 'java-ee',
    githubUrl: 'https://github.com/wilschoy78/java-enterprise-app',
    featured: false,
    category: 'web',
    status: 'completed',
    startDate: '2021-10-01',
    endDate: '2022-02-28',
  },
];

/**
 * Get featured projects
 */
export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured);
};

/**
 * Get projects by category
 */
export const getProjectsByCategory = (category: Project['category']): Project[] => {
  return projects.filter((project) => project.category === category);
};

/**
 * Get projects by status
 */
export const getProjectsByStatus = (status: Project['status']): Project[] => {
  return projects.filter((project) => project.status === status);
};
