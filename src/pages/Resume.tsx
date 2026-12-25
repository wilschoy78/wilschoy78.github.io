import React, { useEffect } from 'react';
import { Mail, Phone, MapPin, Printer, Download, Link as LinkIcon, Calendar, Smartphone } from 'lucide-react';
import { experience, teachingExperience, education } from '../data/experience';
import { contactInfo, professionalSummary, socialLinks } from '../data/navigation';
import { skills as allSkills } from '../data/skills';
import { SITE_TITLE, SITE_URL, CV_DOWNLOAD_URL, CV_FILENAME } from '../config';

export const Resume: React.FC = () => {
  const googleDevUrl =
    socialLinks.find((s) => s.name === 'Google Developers')?.url ??
    'https://developers.google.com/profile/u/111695751234782502699';

  const coreResumeSkills = allSkills.filter((s) => s.proficiency >= 4).map((s) => s.name);

  const handlePrint = () => {
    window.print();
  };

  useEffect(() => {
    document.title = 'Wilson_Gayo_Resume';
    return () => {
      document.title = SITE_TITLE;
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      {/* Top Action Bar for Print/Download (no floating overlap on mobile) */}
      <div className="max-w-[210mm] mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Printable A4 view · Updated for {new Date().getFullYear()}
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={CV_DOWNLOAD_URL}
            download={CV_FILENAME}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download CV (PDF)</span>
          </a>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Resume Container (A4 width) */}
      <div className="max-w-[210mm] mx-auto bg-white dark:bg-gray-900 shadow-lg border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden print:shadow-none print:border-0 print:rounded-none print:w-full print:max-w-none print:bg-white">
        {/* Header Section */}
        <div className="bg-gray-900 text-white p-8 print:p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-1.5">{contactInfo.fullName}</h1>
              <h2 className="text-lg text-blue-400 font-medium">{professionalSummary.title}</h2>
            </div>
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
                  {contactInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <span className="tabular-nums">{contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{contactInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <LinkIcon className="w-4 h-4 shrink-0" />
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Portfolio Website
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 shrink-0" />
                <a
                  href={googleDevUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Google Developer Profile
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 space-y-8 print:p-6 print:space-y-6 print:text-black">
          {/* Summary */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b-2 border-blue-600 pb-1.5 mb-3 print:text-black">
              Professional Summary
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed print:text-black">
              {professionalSummary.description}
            </p>
          </section>

          {/* Skills */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b-2 border-blue-600 pb-1.5 mb-3 print:text-black">
              Technical Skills
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed print:text-black">
              {coreResumeSkills.join(' · ')}
            </p>
          </section>

          {/* Industry Experience */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b-2 border-blue-600 pb-1.5 mb-4 print:text-black">
              Professional Experience
            </h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between mb-1">
                    <h4 className="text-base font-bold text-gray-900 dark:text-white print:text-black">
                      {exp.title}
                    </h4>
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400 print:text-gray-600 inline-flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      {new Date(exp.startDate).getFullYear()} –{' '}
                      {exp.current ? 'Present' : exp.endDate ? new Date(exp.endDate).getFullYear() : ''}
                    </span>
                  </div>
                  <p className="text-sm mb-2">
                    <span className="text-blue-600 dark:text-blue-400 font-semibold print:text-blue-700">
                      {exp.company}
                    </span>
                    <span className="text-gray-400 mx-1.5">·</span>
                    <span className="text-gray-500 dark:text-gray-400">{exp.location}</span>
                  </p>
                  <ul className="list-disc list-outside ml-5 space-y-1 text-gray-700 dark:text-gray-300 print:text-black text-sm">
                    {exp.description.map((desc, idx) => (
                      <li key={idx}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Teaching Experience */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b-2 border-blue-600 pb-1.5 mb-4 print:text-black">
              Academic Experience
            </h3>
            <div className="space-y-5">
              {teachingExperience.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between mb-1">
                    <h4 className="text-base font-bold text-gray-900 dark:text-white print:text-black">
                      {exp.title}
                    </h4>
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400 print:text-gray-600 inline-flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      {new Date(exp.startDate).getFullYear()} –{' '}
                      {exp.current ? 'Present' : exp.endDate ? new Date(exp.endDate).getFullYear() : ''}
                    </span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-1.5 print:text-blue-700">
                    {exp.company}
                  </p>
                  <ul className="list-disc list-outside ml-5 space-y-1 text-gray-700 dark:text-gray-300 print:text-black text-sm">
                    {exp.description.slice(0, 3).map((desc, idx) => (
                      <li key={idx}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="break-inside-avoid">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b-2 border-blue-600 pb-1.5 mb-4 print:text-black">
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <h4 className="text-base font-bold text-gray-900 dark:text-white print:text-black">
                      {edu.degree}
                    </h4>
                    <span className="text-xs text-gray-600 dark:text-gray-400 print:text-gray-600 tabular-nums">
                      {new Date(edu.startDate).getFullYear()} – {new Date(edu.endDate).getFullYear()}
                    </span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400 print:text-blue-700">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer for Resume */}
        <div className="bg-gray-50 dark:bg-gray-950 p-5 text-center text-gray-500 dark:text-gray-400 text-xs border-t border-gray-200 dark:border-gray-800 print:hidden">
          Generated from online portfolio · Visit {SITE_URL} for the interactive version.
        </div>
      </div>
    </div>
  );
};
