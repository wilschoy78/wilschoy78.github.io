import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Code2,
  Database,
  Server,
  Play,
  Award,
  Smartphone,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getFeaturedProjects } from '../data/projects';
import { contactInfo, professionalSummary, socialLinks } from '../data/navigation';
import { certifications } from '../data/certifications';
import { ProjectPreview } from '../components/ui/ProjectPreview';

/**
 * Home page reading canonical profile, featured projects, and metrics from shared data modules.
 */
export const Home: React.FC = () => {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const featuredProjects = getFeaturedProjects();

  const coreSkills = [
    { name: 'Java / J2EE', icon: Code2, note: '20 yrs' },
    { name: 'Spring & APIs', icon: Server, note: '12 yrs' },
    { name: 'Node.js & NestJS', icon: Server, note: '7 yrs' },
    { name: 'Angular & React', icon: Layers, note: '6 yrs' },
    { name: 'ERPNext & Moodle', icon: Layers, note: '8 yrs' },
    { name: 'MySQL & MongoDB', icon: Database, note: '18 yrs' },
  ];

  const heroSocials = socialLinks.filter((s) =>
    ['GitHub', 'LinkedIn', 'Credly', 'Google Developers'].includes(s.name)
  );

  const socialIconMap: Record<string, React.ComponentType<{ size?: number }>> = {
    github: Github,
    linkedin: Linkedin,
    award: Award,
    google: Smartphone,
  };

  const metrics = [
    { value: professionalSummary.experienceLabel, label: 'Years of Experience' },
    { value: professionalSummary.projectsCompletedLabel, label: 'Projects Completed' },
    { value: String(certifications.length), label: 'AI & Credly Credentials' },
    { value: '15+', label: 'Years Teaching CS & IT' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      {/* Hero Section */}
      <section className="section-padding bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {contactInfo.location} · {contactInfo.availability}
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
                  Hi, I'm{' '}
                  <span className="text-blue-600 dark:text-blue-400">
                    {contactInfo.displayName}
                  </span>
                </h1>
                <p className="text-xl text-gray-700 dark:text-gray-200 font-medium">
                  {professionalSummary.title}
                </p>
                <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
                  {professionalSummary.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  to="/projects"
                  className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>View My Work</span>
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/resume"
                  className="btn-secondary inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <FileText size={18} />
                  <span>View Resume</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {heroSocials.map((link) => {
                  const Icon = socialIconMap[link.icon] ?? Github;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-150"
                      aria-label={link.name}
                      title={link.name}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
                <Link
                  to="/contact"
                  className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-150"
                  aria-label="Contact"
                  title="Contact"
                >
                  <Mail size={18} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 shadow-sm">
                {!avatarFailed ? (
                  <img
                    src="/graduation-avatar.jpg"
                    alt={contactInfo.fullName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <img
                    src="/profile.jpg"
                    alt={contactInfo.fullName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
            </motion.div>
          </div>

          {/* Full-width Key Metrics Row */}
          <div className="mt-14 pt-10 border-t border-gray-200 dark:border-gray-800 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Technologies Preview */}
      <section className="section-padding bg-gray-50 dark:bg-gray-950">
        <div className="container-max">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                Core Technologies
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-400 max-w-xl">
                Enterprise backends, modern web frameworks, ERP rollouts, and academic LMS platforms.
              </p>
            </div>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All Skills</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {coreSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div key={skill.name} className="card p-5 space-y-3">
                  <Icon size={24} className="text-blue-600 dark:text-blue-400" />
                  <div className="space-y-0.5">
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-white">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                      {skill.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="section-padding bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="container-max">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                Featured Projects
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-400 max-w-xl">
                Recent institutional portals, ERPNext implementations, POS systems, and interactive
                educational tools.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All Projects</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => {
              const yearLabel = project.endDate
                ? new Date(project.endDate).getFullYear()
                : `${new Date(project.startDate).getFullYear()} – Ongoing`;

              return (
                <article key={project.id} className="card overflow-hidden flex flex-col group">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800">
                    <ProjectPreview
                      project={project}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2 tabular-nums">
                      <span className="capitalize">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{yearLabel}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed flex-1">
                      {project.description}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">
                      {project.technologies.slice(0, 4).join(' · ')}
                    </p>
                    <div className="flex items-center gap-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                        >
                          {project.category === 'tool' ? <Play size={14} /> : <ExternalLink size={14} />}
                          <span>{project.category === 'tool' ? 'Launch' : 'Live Site'}</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
                        >
                          <Github size={14} />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-900 dark:bg-gray-950 border-t border-gray-800 text-white">
        <div className="container-max text-center space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ready to Start Your Project?
          </h2>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
            Let's discuss custom software, ERPNext rollouts, Moodle LMS deployments, or technical
            consulting tailored to your organization.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-7 rounded-lg transition-colors duration-150 whitespace-nowrap"
            >
              <span>Get In Touch</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
