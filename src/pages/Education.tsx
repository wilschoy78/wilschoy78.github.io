import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code2, Users, ArrowRight, Play, ExternalLink, Award, ShieldCheck } from 'lucide-react';
import { certifications } from '../data/certifications';
import type { Certification } from '../types';

const CertificateCard: React.FC<{ cert: Certification }> = ({ cert }) => {
  const [imgError, setImgError] = useState(false);
  const isCredly = cert.group === 'credly';

  return (
    <article className="card overflow-hidden flex flex-col h-full group">
      <div className="relative h-44 overflow-hidden bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800">
        {cert.imageUrl && !imgError ? (
          <img
            src={cert.imageUrl}
            alt={cert.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`w-full h-full p-6 flex flex-col justify-between ${
              isCredly
                ? 'bg-gradient-to-br from-blue-950 via-slate-900 to-slate-900 text-white'
                : 'bg-gradient-to-br from-slate-100 via-blue-50 to-slate-100 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 text-gray-900 dark:text-white'
            }`}
          >
            <div className="flex items-center justify-between">
              {isCredly ? (
                <ShieldCheck className="w-7 h-7 text-blue-400" />
              ) : (
                <Award className="w-7 h-7 text-blue-600 dark:text-blue-400" />
              )}
              <span
                className={`text-xs font-medium tabular-nums ${
                  isCredly ? 'text-blue-200' : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {cert.date}
              </span>
            </div>
            <p className="text-sm font-semibold leading-snug line-clamp-2">{cert.title}</p>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2 tabular-nums">
          <span className="text-blue-600 dark:text-blue-400 font-medium">{cert.issuer}</span>
          <span aria-hidden="true">·</span>
          <span>{cert.date}</span>
        </div>

        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 leading-snug line-clamp-2">
          {cert.title}
        </h3>

        {cert.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed flex-1">
            {cert.description}
          </p>
        )}

        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline mt-auto pt-3 border-t border-gray-100 dark:border-gray-800"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span>View Certificate PDF</span>
          </a>
        )}
      </div>
    </article>
  );
};

/**
 * Education page showcasing the interactive 3D array presentation, all 27 IBM/Credly certificates, and teaching philosophy.
 */
export function Education() {
  const [certFilter, setCertFilter] = useState<'all' | 'credly' | 'completed'>('all');

  const credlyCount = useMemo(
    () => certifications.filter((c) => c.group === 'credly').length,
    []
  );
  const completedCount = useMemo(
    () => certifications.filter((c) => c.group === 'completed').length,
    []
  );

  const visibleCerts = useMemo(() => {
    if (certFilter === 'all') return certifications;
    return certifications.filter((c) => c.group === certFilter);
  }, [certFilter]);

  const teachingPhilosophy = [
    {
      icon: BookOpen,
      title: 'Visual Learning',
      description:
        'Complex concepts become clear through interactive 3D visualizations and hands-on demonstrations.',
    },
    {
      icon: Code2,
      title: 'Practical Application',
      description:
        'Every concept is reinforced with real-world coding examples and practical exercises.',
    },
    {
      icon: Users,
      title: 'Collaborative Growth',
      description:
        'Learning thrives in an environment of peer interaction and collaborative problem-solving.',
    },
  ];

  const filterTabs = [
    { id: 'all' as const, label: `All (${certifications.length})` },
    { id: 'credly' as const, label: `Credly Credentials (${credlyCount})` },
    { id: 'completed' as const, label: `Completed Learning (${completedCount})` },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            Educational Content & Credentials
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Interactive computer science teaching materials paired with verified IBM SkillsBuild and
            Credly AI credentials.
          </p>
        </motion.div>

        {/* Featured Educational Project */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center">
            Featured Presentation
          </h2>

          <div className="card p-6 sm:p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-5">
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  Data Structures · Beginner to Intermediate · 45 minutes
                </p>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Interactive 3D Array Visualization
                </h3>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  A comprehensive 3D presentation exploring array data structures with interactive
                  visualizations and real-time code examples. Built for understanding memory layout,
                  operations, and performance characteristics.
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Topics: Array Basics · Memory Layout · Operations · Performance
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="/arrays.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 py-2.5 px-5 text-sm whitespace-nowrap"
                  >
                    <Play className="w-4 h-4" />
                    <span>Launch Presentation</span>
                  </a>
                  <a
                    href="/arrays.html"
                    className="btn-secondary inline-flex items-center gap-2 py-2.5 px-5 text-sm whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Here</span>
                  </a>
                </div>
              </div>

              <a
                href="/arrays.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block aspect-video bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 rounded-xl flex items-center justify-center border border-gray-200 dark:border-gray-800 hover:border-blue-500 transition-colors group"
              >
                <div className="text-center space-y-3 p-6">
                  <div className="w-14 h-14 bg-blue-600 group-hover:bg-blue-500 rounded-full flex items-center justify-center mx-auto transition-colors">
                    <Play className="w-6 h-6 text-white ml-0.5" />
                  </div>
                  <p className="text-white font-medium text-sm">
                    Interactive 3D Array Visualization
                  </p>
                  <p className="text-slate-300 text-xs">JavaScript · Three.js · WebGL</p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Certifications & Training
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              All {certifications.length} local IBM SkillsBuild certificates and Credly digital
              credentials, filterable by track with direct PDF access.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center">
            <div
              className="inline-flex flex-wrap justify-center gap-1 p-1 bg-gray-200/70 dark:bg-gray-800 rounded-lg"
              role="tablist"
              aria-label="Filter certificates"
            >
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={certFilter === tab.id}
                  onClick={() => setCertFilter(tab.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap tabular-nums transition-colors duration-150 ${
                    certFilter === tab.id
                      ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCerts.map((cert) => (
              <CertificateCard key={cert.id} cert={cert} />
            ))}
          </div>
        </section>

        {/* Teaching Philosophy */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center">
            Teaching Philosophy
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {teachingPhilosophy.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card p-6 space-y-3">
                  <div className="p-2.5 bg-blue-50 dark:bg-blue-900/30 rounded-lg w-fit text-blue-600 dark:text-blue-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-blue-600 dark:bg-blue-700 rounded-xl p-10 text-white space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Ready to Explore Data Structures?</h2>
          <p className="text-blue-100 text-base max-w-2xl mx-auto">
            Dive into the interactive 3D array presentation and explore how arrays operate in memory.
          </p>
          <div className="pt-2">
            <a
              href="/arrays.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-gray-100 px-7 py-3 rounded-lg font-semibold transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Start Learning Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}