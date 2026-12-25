import React, { useState } from 'react';
import { BarChart3, Code2, Network } from 'lucide-react';
import type { Project } from '../../types';

interface ProjectPreviewProps {
  project: Pick<Project, 'title' | 'imageUrl' | 'previewVariant' | 'category'>;
  className?: string;
}

const variantMeta = {
  analytics: {
    label: 'Business Intelligence · Angular',
    bg: 'from-slate-900 via-blue-950 to-slate-900',
    accent: '#60a5fa',
    Icon: BarChart3,
  },
  microservices: {
    label: 'Distributed Services · Node.js',
    bg: 'from-slate-900 via-slate-800 to-blue-950',
    accent: '#93c5fd',
    Icon: Network,
  },
  'java-ee': {
    label: 'Enterprise Web · Java EE',
    bg: 'from-slate-900 via-indigo-950 to-slate-900',
    accent: '#818cf8',
    Icon: Code2,
  },
} as const;

const ArchitecturalSvg: React.FC<{ variant: NonNullable<Project['previewVariant']> }> = ({
  variant,
}) => {
  if (variant === 'analytics') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id="grid-analytics" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#grid-analytics)" />
        <rect x="36" y="48" width="328" height="204" rx="12" fill="rgba(15,23,42,0.85)" stroke="rgba(148,163,184,0.28)" />
        <rect x="56" y="70" width="84" height="10" rx="5" fill="rgba(226,232,240,0.65)" />
        <rect x="56" y="88" width="54" height="6" rx="3" fill="rgba(148,163,184,0.4)" />
        <rect x="56" y="176" width="28" height="52" rx="4" fill="#1d4ed8" />
        <rect x="96" y="148" width="28" height="80" rx="4" fill="#2563eb" />
        <rect x="136" y="160" width="28" height="68" rx="4" fill="#3b82f6" />
        <rect x="176" y="122" width="28" height="106" rx="4" fill="#60a5fa" />
        <rect x="216" y="138" width="28" height="90" rx="4" fill="#3b82f6" />
        <rect x="256" y="106" width="28" height="122" rx="4" fill="#2563eb" />
        <rect x="296" y="128" width="28" height="100" rx="4" fill="#60a5fa" />
        <polyline
          points="70,162 110,136 150,148 190,110 230,126 270,92 310,114"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [70, 162],
          [110, 136],
          [150, 148],
          [190, 110],
          [230, 126],
          [270, 92],
          [310, 114],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="#0f172a" stroke="#93c5fd" strokeWidth="2" />
        ))}
      </svg>
    );
  }

  if (variant === 'microservices') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id="grid-micro" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#grid-micro)" />
        <g stroke="rgba(147,197,253,0.45)" strokeWidth="2">
          <line x1="200" y1="78" x2="100" y2="152" />
          <line x1="200" y1="78" x2="200" y2="152" />
          <line x1="200" y1="78" x2="300" y2="152" />
          <line x1="100" y1="184" x2="150" y2="230" />
          <line x1="200" y1="184" x2="150" y2="230" />
          <line x1="200" y1="184" x2="250" y2="230" />
          <line x1="300" y1="184" x2="250" y2="230" />
        </g>
        <rect x="140" y="42" width="120" height="36" rx="8" fill="#1e3a8a" stroke="#60a5fa" />
        <text x="200" y="65" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace">
          API Gateway
        </text>
        {[
          { x: 52, label: 'Auth' },
          { x: 152, label: 'Orders' },
          { x: 252, label: 'Events' },
        ].map((node) => (
          <g key={node.label}>
            <rect x={node.x} y="148" width="96" height="36" rx="8" fill="#1e293b" stroke="#64748b" />
            <text
              x={node.x + 48}
              y="170"
              textAnchor="middle"
              fill="#f1f5f9"
              fontSize="11"
              fontFamily="monospace"
            >
              {node.label}
            </text>
          </g>
        ))}
        <rect x="98" y="220" width="104" height="34" rx="8" fill="#0f172a" stroke="#3b82f6" />
        <text x="150" y="241" textAnchor="middle" fill="#bfdbfe" fontSize="10" fontFamily="monospace">
          MongoDB
        </text>
        <rect x="218" y="220" width="104" height="34" rx="8" fill="#0f172a" stroke="#3b82f6" />
        <text x="270" y="241" textAnchor="middle" fill="#bfdbfe" fontSize="10" fontFamily="monospace">
          Redis / MQ
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
      <defs>
        <pattern id="grid-javaee" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#grid-javaee)" />
      {[
        { y: 54, label: 'JSF / Presentation Layer', fill: '#312e81', stroke: '#818cf8' },
        { y: 112, label: 'CDI Services & RBAC Logic', fill: '#1e3a8a', stroke: '#60a5fa' },
        { y: 170, label: 'JPA Persistence & Maven Build', fill: '#1e293b', stroke: '#64748b' },
        { y: 224, label: 'MySQL Relational Database', fill: '#0f172a', stroke: '#475569' },
      ].map((layer) => (
        <g key={layer.label}>
          <rect x="52" y={layer.y} width="296" height="40" rx="8" fill={layer.fill} stroke={layer.stroke} />
          <text
            x="200"
            y={layer.y + 24}
            textAnchor="middle"
            fill="#f1f5f9"
            fontSize="11.5"
            fontFamily="monospace"
          >
            {layer.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ project, className = '' }) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (project.imageUrl && !imageFailed) {
    return (
      <img
        src={project.imageUrl}
        alt={project.title}
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  const variant = project.previewVariant ?? 'analytics';
  const meta = variantMeta[variant];
  const Icon = meta.Icon;

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${meta.bg} flex items-center justify-center overflow-hidden ${className}`}
    >
      <ArchitecturalSvg variant={variant} />
      <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent flex items-center gap-2 text-xs text-slate-200">
        <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: meta.accent }} />
        <span className="truncate font-medium">{meta.label}</span>
      </div>
    </div>
  );
};
