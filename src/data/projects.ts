import type { Project } from '../types';
import { projectFacts } from './projectFacts';
import colegioWebsiteImg from '../assets/images/colegio_website_1798209962182.jpg';
import colegioMisImg from '../assets/images/colegio_mis_1798209963110.jpg';
import array3dVizImg from '../assets/images/array_3d_viz_1798209963861.jpg';
import erpnextRetailImg from '../assets/images/erpnext_retail_1798209963337.jpg';
import emrCashierImg from '../assets/images/emr_cashier_1798209965494.jpg';
import enterpriseApiImg from '../assets/images/enterprise_api_1798209965311.jpg';

const imageMap: Record<string, string> = {
  'colegio-de-alicia-website': colegioWebsiteImg,
  'colegio-de-alicia-mis-login': colegioMisImg,
  'array-data-structures-3d': array3dVizImg,
  'erpnext-retail-implementation': erpnextRetailImg,
  'emr-cashier-system': emrCashierImg,
  'nestjs-api-platform': enterpriseApiImg,
};

const variantMap: Record<string, NonNullable<Project['previewVariant']>> = {
  'angular-enterprise-dashboard': 'analytics',
  'nodejs-microservices': 'microservices',
  'java-web-application': 'java-ee',
};

/**
 * Portfolio projects combining canonical text facts with locally bundled thumbnails
 * and inline SVG preview variants.
 */
export const projects: Project[] = projectFacts.map((fact) => ({
  ...fact,
  imageUrl: imageMap[fact.id],
  previewVariant: variantMap[fact.id],
}));

export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured);
};

export const getProjectsByCategory = (category: Project['category']): Project[] => {
  return projects.filter((project) => project.category === category);
};

export const getProjectsByStatus = (status: Project['status']): Project[] => {
  return projects.filter((project) => project.status === status);
};
