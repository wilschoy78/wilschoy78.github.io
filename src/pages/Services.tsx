import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Settings, CheckCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { getAllServices } from '../data/services';
import type { Service } from '../types/index';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Settings,
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const IconComponent = iconMap[service.icon] || Settings;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="card p-6 sm:p-8 flex flex-col h-full space-y-6"
    >
      {/* Service Header */}
      <div className="flex items-start gap-4">
        <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg shrink-0">
          <IconComponent className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-snug">
            {service.title}
          </h2>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400 capitalize">
            {service.category}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
        {service.description}
      </p>

      {/* Key Features */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Key Features</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {service.features.map((feature) => (
            <div key={feature} className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Technologies */}
      {service.technologies && service.technologies.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Technologies</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            {service.technologies.join(' · ')}
          </p>
        </div>
      )}

      {/* Live Links */}
      {service.links && service.links.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Live Examples</h3>
          <div className="flex flex-col gap-2.5">
            {service.links.map((link) => (
              <div
                key={link.url}
                className={
                  link.highlight
                    ? 'bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-800/60'
                    : ''
                }
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>{link.label}</span>
                  {link.highlight && (
                    <span className="text-xs text-blue-700 dark:text-blue-300 font-normal">
                      · Featured
                    </span>
                  )}
                </a>
                {link.description && (
                  <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 ml-6">
                    {link.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA Link */}
      <Link
        to="/contact"
        className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-150 inline-flex items-center justify-center gap-2 group"
      >
        <span>Get Started</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      </Link>
    </motion.article>
  );
};

const Services: React.FC = () => {
  const services = getAllServices();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            Professional Services
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Comprehensive technology solutions and expert consultation to help your business or
            school thrive—from strategic planning to full implementation and training.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Call to Action */}
        <section className="bg-blue-600 dark:bg-blue-700 rounded-xl p-10 md:p-12 text-center text-white space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-base md:text-lg text-blue-100 max-w-2xl mx-auto">
            Let's discuss how these services can help you achieve your technology goals and drive
            measurable efficiency.
          </p>
          <div className="pt-1">
            <Link
              to="/contact"
              className="bg-white text-blue-600 font-semibold py-3 px-7 rounded-lg hover:bg-gray-100 transition-colors duration-150 inline-flex items-center gap-2"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;