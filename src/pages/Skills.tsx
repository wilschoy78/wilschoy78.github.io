import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Monitor,
  Smartphone,
  Server,
  Settings,
  Award,
  Activity,
  Layers,
} from 'lucide-react';
import { skills, skillCategories } from '../data/skills';
import { professionalSummary } from '../data/navigation';
import type { Skill } from '../types';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  backend: Server,
  frontend: Monitor,
  database: Database,
  'erp-lms': Layers,
  mobile: Smartphone,
  tools: Settings,
};

const proficiencyToPercent = (proficiency: Skill['proficiency']) => proficiency * 20;

const proficiencyLabel = (proficiency: Skill['proficiency']) => {
  if (proficiency >= 5) return 'Expert';
  if (proficiency >= 4) return 'Advanced';
  if (proficiency >= 3) return 'Intermediate';
  return 'Foundational';
};

const proficiencyColor = (proficiency: Skill['proficiency']) => {
  if (proficiency >= 5) return 'bg-blue-600 dark:bg-blue-500';
  if (proficiency >= 4) return 'bg-emerald-600 dark:bg-emerald-500';
  return 'bg-amber-500';
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('backend');

  const activeCategory = skillCategories.find((cat) => cat.id === selectedCategory);
  const categorySkills = skills.filter((skill) => skill.category === selectedCategory);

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
            Skills & Expertise
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            An accurate overview of my production technology stack spanning enterprise Java, Node.js,
            modern frontend frameworks, ERPNext, Moodle LMS, and native mobile development.
          </p>
        </motion.div>

        {/* Overview Metrics */}
        <div className="card p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
              <Code2 className="h-6 w-6" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white tabular-nums">
              {professionalSummary.experienceLabel}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Years of Experience</p>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
              <Award className="h-6 w-6" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white tabular-nums">
              {skills.length}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Core Technical Skills</p>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
              <Activity className="h-6 w-6" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white tabular-nums">
              {professionalSummary.projectsCompletedLabel}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center" role="tablist" aria-label="Skill categories">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const isActive = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Grid */}
        {activeCategory && (
          <motion.section
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="card p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-1 border-b border-gray-200 dark:border-gray-800 pb-5">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {activeCategory.name}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{activeCategory.description}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {categorySkills.map((skill) => {
                const percent = proficiencyToPercent(skill.proficiency);
                return (
                  <div
                    key={skill.id}
                    className="p-5 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-800 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap tabular-nums">
                        {proficiencyLabel(skill.proficiency)}
                        {skill.yearsOfExperience ? ` · ${skill.yearsOfExperience} yrs` : ''}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${proficiencyColor(
                            skill.proficiency
                          )}`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    {skill.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {skill.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}

        {/* Current Focus */}
        <section className="bg-gray-900 dark:bg-gray-900 border border-gray-800 rounded-xl p-8 sm:p-10 text-center text-white space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Continuous Learning</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Actively expanding practical expertise in applied AI for education, Retrieval Augmented
            Generation (RAG), multi-agent workflows, and Moodle plugin architecture.
          </p>
          <p className="text-sm text-blue-300">
            AI Personal Tutor for Moodle · IBM Granite & Watson · Enterprise ERPNext Automation
          </p>
        </section>

        {/* CTA */}
        <div className="card p-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Let's Build Something Reliable
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Need help architecting an API, deploying ERPNext, or building an educational platform?
          </p>
          <div className="pt-1">
            <Link to="/contact" className="btn-primary inline-block">
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};