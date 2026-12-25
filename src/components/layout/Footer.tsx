import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Award, Smartphone, Globe } from 'lucide-react';
import { socialLinks, contactInfo, professionalSummary } from '../../data/navigation';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
  award: Award,
  google: Smartphone,
  facebook: Globe,
};

/**
 * Footer component reading canonical data from navigation module.
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 border-t border-gray-200 dark:border-gray-800 transition-colors duration-200 print:hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Brand and Description */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-base">
                  W
                </span>
                <span className="text-lg font-bold tracking-tight">{contactInfo.displayName}</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-sm">
                {professionalSummary.subtitle}. Over {professionalSummary.experienceLabel} years delivering
                enterprise systems, web platforms, and computer science education.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 dark:text-gray-400">
                <Link to="/projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Projects
                </Link>
                <Link to="/services" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Services
                </Link>
                <Link to="/resume" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Resume
                </Link>
                <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Contact
                </Link>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">Contact Info</h3>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p>
                  <span className="font-medium text-gray-900 dark:text-gray-200">Email:</span>{' '}
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-gray-900 dark:text-gray-200">Phone:</span>{' '}
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors tabular-nums"
                  >
                    {contactInfo.phone}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-gray-900 dark:text-gray-200">Location:</span>{' '}
                  {contactInfo.location}
                </p>
                <p>
                  <span className="font-medium text-gray-900 dark:text-gray-200">Status:</span>{' '}
                  {contactInfo.availability}
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">Connect With Me</h3>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.icon as keyof typeof iconMap] ?? Mail;
                  const isMail = link.url.startsWith('mailto:');

                  return (
                    <motion.a
                      key={link.name}
                      href={link.url}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noopener noreferrer'}
                      className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-white hover:bg-blue-600 dark:hover:bg-blue-600 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.96 }}
                      aria-label={`Visit ${link.name}`}
                      title={link.name}
                    >
                      <Icon size={18} />
                    </motion.a>
                  );
                })}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {contactInfo.responseTime} · {contactInfo.timezone}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-400">
            <span className="tabular-nums">
              &copy; 2005 - {currentYear} {contactInfo.displayName}. All rights reserved.
            </span>
            <span>Built with React, TypeScript & Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};