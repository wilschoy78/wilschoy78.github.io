import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Download,
  Lock,
  Code2,
  GraduationCap,
  CheckCircle,
  Globe,
  Terminal,
  Package,
  BarChart3,
} from 'lucide-react';
import { contactInfo } from '../data/navigation';

type TabId = 'description' | 'versions' | 'stats' | 'translations' | 'developer';

const tabs: { id: TabId; label: string }[] = [
  { id: 'description', label: 'Description' },
  { id: 'versions', label: 'Versions' },
  { id: 'stats', label: 'Stats' },
  { id: 'translations', label: 'Translations' },
  { id: 'developer', label: 'Developer zone' },
];

export const AiPersonalTutor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('description');

  const plugin = {
    name: 'AI Personal Tutor',
    component: 'Blocks :: block_ai_tutor',
    release: 'v1.0.0',
    status: 'Waiting for Moodle directory approval',
    maintainedBy: contactInfo.displayName,
    moodleCompatibility: [
      '3.9',
      '3.10',
      '3.11',
      '4.0',
      '4.1',
      '4.2',
      '4.3',
      '4.4',
      '4.5',
      '5.0',
      '5.1',
      '5.2',
    ],
    downloadUrl: '/block_ai_tutor.zip',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Download Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-4"
        >
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Plugins · Course · Blocks · {plugin.name}
          </p>

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="space-y-2.5">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
                {plugin.name}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-medium text-gray-900 dark:text-gray-200">
                  {plugin.component}
                </span>
                <span className="mx-2">·</span>
                <span>Maintained by {plugin.maintainedBy}</span>
                <span className="mx-2">·</span>
                <span className="text-amber-700 dark:text-amber-400 font-medium">
                  {plugin.status}
                </span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2.5 shrink-0">
              <span className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                Release {plugin.release} · block_ai_tutor.zip
              </span>
              <a
                href={plugin.downloadUrl}
                download="block_ai_tutor.zip"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download ZIP</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Tabbed Plugin Card */}
        <div className="card overflow-hidden">
          <div className="border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 overflow-x-auto">
            <div className="flex gap-1 py-2" role="tablist" aria-label="Plugin information sections">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'description' && (
              <div className="space-y-8">
                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Overview</h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    AI Personal Tutor is a Moodle block plugin that embeds a course-aware AI tutor
                    inside Moodle. It provides secure, course-anchored guidance by grounding answers
                    in your course materials (such as pages and PDFs), helping learners get targeted
                    support while preserving teacher oversight and academic integrity.
                  </p>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-5 bg-gray-50 dark:bg-gray-800/50 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        Course-Grounded
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      Aligns responses strictly with uploaded course content and instructor-curated
                      references.
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-5 bg-gray-50 dark:bg-gray-800/50 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <h3 className="font-semibold text-gray-900 dark:text-white">Moodle Block</h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      Packaged as a standard Moodle block plugin for straightforward installation and
                      flexible course placement.
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-5 bg-gray-50 dark:bg-gray-800/50 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <h3 className="font-semibold text-gray-900 dark:text-white">Adaptive Help</h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      Supports hints and progress-aware guidance to reinforce understanding rather
                      than giving away final answers.
                    </p>
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Moodle Compatibility
                  </h2>
                  <p className="text-sm text-gray-700 dark:text-gray-300 tabular-nums leading-relaxed">
                    {plugin.moodleCompatibility.join(' · ')}
                  </p>
                </section>
              </div>
            )}

            {activeTab === 'versions' && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Release History
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Current installable package submitted for review.
                  </p>
                </div>

                <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white tabular-nums">
                        Release {plugin.release}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Initial public package · Moodle {plugin.moodleCompatibility[0]} –{' '}
                        {plugin.moodleCompatibility[plugin.moodleCompatibility.length - 1]}
                      </p>
                    </div>
                    <a
                      href={plugin.downloadUrl}
                      download="block_ai_tutor.zip"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download v1.0.0</span>
                    </a>
                  </div>

                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Course-scoped Moodle block architecture for pages and PDF context</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Teacher-controlled placement and academic integrity guardrails</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Standard ZIP packaging compatible with Moodle Site Administration upload</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'stats' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Directory Statistics
                  </h2>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
                  Public Moodle Plugin Directory download and active-site telemetry will appear here
                  once the submission completes directory approval.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 space-y-1">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white tabular-nums">
                      {plugin.release}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Latest release</p>
                  </div>
                  <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 space-y-1">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white tabular-nums">
                      {plugin.moodleCompatibility.length}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Moodle versions targeted
                    </p>
                  </div>
                  <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 space-y-1">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">Pending</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Directory approval status
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'translations' && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Language Packs & Translations
                  </h2>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
                  Built using Moodle's standard language string API so administrators and
                  contributors can localize labels and prompts via AMOS once listed in the Moodle
                  plugins directory.
                </p>
                <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">
                      English (en)
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Default bundled language pack
                    </p>
                  </div>
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
                    100% included
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'developer' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Terminal className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Installation & Developer Notes
                  </h2>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                    Standard Installation Steps
                  </h3>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>Download the packaged archive (<code className="font-mono text-xs bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">block_ai_tutor.zip</code>).</li>
                    <li>In Moodle, open <strong>Site administration → Plugins → Install plugins</strong>.</li>
                    <li>Upload the ZIP file and select plugin type <strong>Block (block)</strong>.</li>
                    <li>Complete the database upgrade step and add the block inside any course page.</li>
                  </ol>
                </div>

                <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Package className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">
                        Need custom Moodle plugin integration or pilot deployment?
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Reach out for school onboarding, configuration, or feature customization.
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="btn-primary py-2 px-5 text-sm whitespace-nowrap shrink-0 text-center"
                  >
                    Contact Maintainer
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
