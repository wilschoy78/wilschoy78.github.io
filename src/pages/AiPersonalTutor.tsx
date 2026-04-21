import React from 'react';
import { motion } from 'framer-motion';
import { Download, Lock, Code, GraduationCap, ExternalLink } from 'lucide-react';

export const AiPersonalTutor: React.FC = () => {
  const plugin = {
    name: 'AI Personal Tutor',
    component: 'Blocks :: block_ai_tutor',
    release: 'v1.0.0',
    status: 'Waiting for approval',
    maintainedBy: 'Wilson Gayo',
    moodleCompatibility: ['3.9', '3.10', '3.11', '4.0', '4.1', '4.2', '4.3', '4.4', '4.5', '5.0', '5.1', '5.2'],
    downloadUrl: '/block_ai_tutor.zip',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45 },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-10">
          <motion.div variants={itemVariants} className="space-y-3">
            <nav className="text-sm text-gray-500 dark:text-gray-400">
              <span>Plugins</span>
              <span className="mx-2">/</span>
              <span>Course</span>
              <span className="mx-2">/</span>
              <span>Blocks</span>
              <span className="mx-2">/</span>
              <span className="text-gray-900 dark:text-white font-medium">{plugin.name}</span>
              <span className="mx-2">/</span>
              <span>Description</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">{plugin.name}</h1>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                    {plugin.status}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="font-medium text-gray-900 dark:text-white">{plugin.component}</span>
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  Maintained by <span className="font-semibold text-gray-900 dark:text-white">{plugin.maintainedBy}</span>
                </p>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-3">
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Release <span className="font-semibold text-gray-900 dark:text-white">{plugin.release}</span>
                </div>
                <a
                  href={plugin.downloadUrl}
                  download="block_ai_tutor.zip"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-semibold transition-colors"
                >
                  <Download className="w-5 h-5" />
                  Download
                </a>
                <a
                  href={plugin.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open ZIP in browser
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-300"
          >
            <div className="border-b border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-2 px-6 py-4">
                <span className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 font-semibold text-sm">
                  Description
                </span>
                <span className="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 font-semibold text-sm">
                  Versions
                </span>
                <span className="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 font-semibold text-sm">
                  Stats
                </span>
                <span className="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 font-semibold text-sm">
                  Translations
                </span>
                <span className="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 font-semibold text-sm">
                  Developer zone
                </span>
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-10">
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Overview</h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  AI Personal Tutor is a Moodle block plugin that embeds a course-aware AI tutor inside Moodle. It provides
                  secure, course-anchored guidance by grounding answers in your course materials (e.g., pages and PDFs),
                  helping learners get targeted support while preserving teacher oversight and academic integrity.
                </p>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-5 bg-gray-50 dark:bg-gray-900/30">
                  <div className="flex items-center gap-3 mb-3">
                    <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">Course-Grounded</h3>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    Promotes responsible usage by aligning responses with course content and instructor materials.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-5 bg-gray-50 dark:bg-gray-900/30">
                  <div className="flex items-center gap-3 mb-3">
                    <Code className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">Moodle Block</h3>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    Delivered as a standard Moodle block plugin for easy installation and course placement.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-5 bg-gray-50 dark:bg-gray-900/30">
                  <div className="flex items-center gap-3 mb-3">
                    <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">Adaptive Help</h3>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    Supports hints and progress-aware guidance to help students learn efficiently.
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Moodle Compatibility</h2>
                <div className="flex flex-wrap gap-2">
                  {plugin.moodleCompatibility.map((v) => (
                    <span
                      key={v}
                      className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Download</h2>
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-800">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="space-y-1">
                      <div className="font-semibold text-gray-900 dark:text-white">block_ai_tutor.zip</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        Moodle block plugin package for installation.
                      </div>
                    </div>
                    <a
                      href={plugin.downloadUrl}
                      download="block_ai_tutor.zip"
                      className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-semibold transition-colors"
                    >
                      <Download className="w-5 h-5" />
                      Download ZIP
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
