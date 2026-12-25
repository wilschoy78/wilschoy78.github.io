import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Search, Code2 } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectPreview } from '../components/ui/ProjectPreview';

const categoryOptions = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web' },
  { id: 'api', label: 'API' },
  { id: 'tool', label: 'Tool' },
] as const;

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        (project.longDescription ?? '').toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            My Projects
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Production websites, ERPNext implementations, enterprise APIs, and interactive educational
            tools built across 20+ years in software development.
          </p>
        </motion.div>

        {/* Filters & Search */}
        <div className="card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit"
            role="group"
            aria-label="Filter projects by category"
          >
            {categoryOptions.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  selectedCategory === cat.id
                    ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 max-w-md w-full">
            <Search
              className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search projects or technologies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const dateLabel = project.endDate
                ? String(new Date(project.endDate).getFullYear())
                : 'Ongoing';
              const statusLabel = project.status === 'in-progress' ? 'In progress' : 'Completed';

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="card overflow-hidden flex flex-col group"
                >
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
                      <span>{dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{statusLabel}</span>
                    </div>

                    <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                      {project.title}
                    </h2>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed line-clamp-3 flex-1">
                      {project.longDescription || project.description}
                    </p>

                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium whitespace-nowrap"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium whitespace-nowrap"
                        >
                          <Github className="h-4 w-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="card p-12 text-center space-y-3">
            <Code2 className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              No projects found
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Try adjusting your search terms or selecting a different category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchTerm('');
              }}
              className="mt-2 inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-blue-600 dark:bg-blue-700 rounded-xl p-10 text-center text-white space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Interested in Working Together?</h2>
          <p className="text-blue-100 max-w-xl mx-auto">
            I'm available for enterprise web development, ERPNext consulting, and educational software
            projects.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-block bg-white text-blue-600 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};