import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Folder } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4 py-20 transition-colors duration-200">
      <div className="max-w-lg w-full text-center space-y-6">
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 tabular-nums">
          Error 404
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          Page not found
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
          The page you are looking for may have been moved, renamed, or does not exist.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="btn-secondary inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Folder size={18} />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
