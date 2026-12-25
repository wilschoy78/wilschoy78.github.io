import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  MapPin,
  GraduationCap,
  Briefcase,
  Award,
  Code2,
  Phone,
  Mail,
  User,
  BookOpen,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { experience, teachingExperience, education } from '../data/experience';
import { contactInfo, professionalSummary, socialLinks } from '../data/navigation';
import { skills } from '../data/skills';

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
};

const calculateYears = (startDate: string, endDate?: string): string => {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();
  const years = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 365));
  return years > 0 ? `${years} year${years > 1 ? 's' : ''}` : 'Less than 1 year';
};

export const About: React.FC = () => {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const expertiseAreas = [
    'Java/J2EE Enterprise Development',
    'Node.js, NestJS & TypeScript APIs',
    'ERPNext & Frappe Implementation',
    'Moodle LMS & Plugin Development',
    'Mobile Application Development (Kotlin & Swift)',
    'ISO Quality Management & Academic Curriculum Design',
  ];

  const credlyUrl =
    socialLinks.find((s) => s.name === 'Credly')?.url ??
    'https://www.credly.com/users/wilson-gayo/badges#credly';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            About {contactInfo.fullName}
          </h1>

          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto overflow-hidden border-4 border-white dark:border-gray-800 shadow-md bg-gray-100 dark:bg-gray-800">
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

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experienced Software Developer, Educator, and Technology Leader with over{' '}
            {professionalSummary.experienceLabel} years in the industry. Graduated with a Master of
            Science in Information Technology from Cebu Institute of Technology - University (CIT-U),
            with a focus on enterprise software development, ERPNext implementation, and mentoring
            the next generation of developers.
          </p>

          {/* Profile Info (public city only, private street address omitted) */}
          <div className="card p-6 sm:p-8 max-w-4xl mx-auto text-left">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-gray-800 dark:text-gray-200 font-medium">
                  {contactInfo.fullName}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{contactInfo.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                <a
                  href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 tabular-nums"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1">
                  {contactInfo.publicEmails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Professional Summary */}
        <section className="card p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <Code2 className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Professional Summary
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">What I Do</h3>
              <ul className="space-y-2.5 text-sm text-gray-600 dark:text-gray-300 list-disc list-inside">
                <li>Enterprise full-stack web application development (Java/J2EE, Angular, React)</li>
                <li>RESTful backend API engineering (Spring Boot, Node.js, NestJS)</li>
                <li>ERPNext business rollout and Moodle LMS customization</li>
                <li>IT consultation, technical mentoring, and university instruction</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Core Values</h3>
              <ul className="space-y-2.5 text-sm text-gray-600 dark:text-gray-300 list-disc list-inside">
                <li>Clean, maintainable, well-structured software architecture</li>
                <li>Practical, user-centered workflows that solve real business bottlenecks</li>
                <li>Continuous learning across AI, enterprise systems, and education</li>
                <li>Clear documentation and collaborative mentoring</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Teaching Experience */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <BookOpen className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Teaching Experience
            </h2>
          </div>
          <div className="space-y-5">
            {teachingExperience.map((exp) => (
              <article key={exp.id} className="card p-6 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-base text-blue-600 dark:text-blue-400 font-semibold">
                      {exp.company}
                    </span>
                    {exp.website && (
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                        title="Visit Website"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {exp.document && (
                      <a
                        href={exp.document}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                        title="View Document"
                      >
                        <FileText className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate!)}{' '}
                      ({calculateYears(exp.startDate, exp.endDate)})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
                  {exp.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>

                <p className="text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-800">
                  {exp.technologies.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Industry Experience */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Briefcase className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Industry Experience
            </h2>
          </div>
          <div className="space-y-5">
            {experience.map((exp) => (
              <article key={exp.id} className="card p-6 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-base text-blue-600 dark:text-blue-400 font-semibold">
                      {exp.company}
                    </span>
                    {exp.website && (
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                        title="Visit Website"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {exp.document && (
                      <a
                        href={exp.document}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                        title="View Document"
                      >
                        <FileText className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate!)}{' '}
                      ({calculateYears(exp.startDate, exp.endDate)})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
                  {exp.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>

                <p className="text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-800">
                  {exp.technologies.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Education
            </h2>
          </div>
          <div className="space-y-5">
            {education.map((edu) => (
              <article key={edu.id} className="card p-6 sm:p-8 flex items-start gap-4">
                <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0 mt-1" />
                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-base text-blue-600 dark:text-blue-400 font-medium">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed pt-1">
                    {edu.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills Snapshot */}
        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Code2 className="h-7 w-7 text-blue-600 dark:text-blue-400" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Skills & Technologies
              </h2>
            </div>
            <Link
              to="/skills"
              className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
            >
              View full breakdown
            </Link>
          </div>
          <div className="card p-6 sm:p-8">
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-loose">
              {skills.map((s) => s.name).join(' · ')}
            </p>
          </div>
        </section>

        {/* Certifications & Expertise */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Award className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Core Expertise
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {expertiseAreas.map((area) => (
              <div key={area} className="card p-5 flex items-center gap-3">
                <Award className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{area}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-6 pt-2 text-sm font-medium">
            <Link to="/education" className="text-blue-600 dark:text-blue-400 hover:underline">
              Browse all 27 IBM & Credly certificates
            </Link>
            <a
              href={credlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
            >
              <Award className="w-4 h-4" />
              <span>View Verified Badges on Credly</span>
            </a>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-blue-600 dark:bg-blue-700 rounded-xl p-10 sm:p-12 text-white space-y-5">
          <h2 className="text-3xl font-bold tracking-tight">Let's Collaborate</h2>
          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto">
            Whether you need enterprise software development, ERPNext rollout, educational technology
            solutions, or technical consultation, I'm here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
            <Link
              to="/contact"
              className="bg-white text-blue-600 hover:bg-gray-100 px-7 py-3 rounded-lg font-semibold transition-colors"
            >
              Start a Project
            </Link>
            <Link
              to="/services"
              className="border border-white text-white hover:bg-white hover:text-blue-600 px-7 py-3 rounded-lg font-semibold transition-colors"
            >
              View Services
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
