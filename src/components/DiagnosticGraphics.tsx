import React, { useState } from 'react';

export const BrandEmblem: React.FC<{ className?: string; inverted?: boolean }> = ({
  className = 'w-7 h-7',
  inverted = false,
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="18"
      cy="18"
      r="16"
      stroke={inverted ? '#C6ECAE' : '#7D1238'}
      strokeWidth="1.75"
    />
    <circle
      cx="18"
      cy="18"
      r="9.5"
      stroke={inverted ? '#94C9A9' : '#777DA7'}
      strokeWidth="1.25"
      strokeDasharray="3 3"
    />
    <path
      d="M11 18.5H14.5L16.5 13.5L19.5 23L21.5 17.5H25"
      stroke={inverted ? '#FFFFFF' : '#B63154'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CircularScanMotif: React.FC<{ className?: string; tone?: 'light' | 'dark' }> = ({
  className = 'w-64 h-64',
  tone = 'light',
}) => {
  const outerStroke = tone === 'dark' ? 'rgba(198,236,174,0.22)' : 'rgba(125,18,56,0.16)';
  const midStroke = tone === 'dark' ? 'rgba(148,201,169,0.28)' : 'rgba(119,125,167,0.24)';
  const accentStroke = tone === 'dark' ? '#C6ECAE' : '#B63154';

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="140" cy="140" r="132" stroke={outerStroke} strokeWidth="1" strokeDasharray="4 6" />
      <g className="animate-scan-slow origin-center" style={{ transformOrigin: '140px 140px' }}>
        <circle cx="140" cy="140" r="108" stroke={midStroke} strokeWidth="1.2" strokeDasharray="48 16 8 16" />
        <path d="M140 16V30M140 250V264M16 140H30M250 140H264" stroke={accentStroke} strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <circle cx="140" cy="140" r="76" stroke={outerStroke} strokeWidth="1" />
      <circle cx="140" cy="140" r="44" stroke={midStroke} strokeWidth="1" strokeDasharray="2 4" />
      <path d="M104 140H122L130 122L141 158L150 134L157 140H176" stroke={accentStroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const AnimatedEcgWaveform: React.FC<{ className?: string; opacity?: number }> = ({
  className = 'w-full h-32',
  opacity = 0.28,
}) => (
  <svg
    viewBox="0 0 1200 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M0 78 H140 L158 78 L168 62 L180 78 L194 78 L206 104 L224 22 L240 116 L252 78 L272 78 L286 66 L300 78 H460 L478 78 L488 62 L500 78 L514 78 L526 104 L544 22 L560 116 L572 78 L592 78 L606 66 L620 78 H780 L798 78 L808 62 L820 78 L834 78 L846 104 L864 22 L880 116 L892 78 L912 78 L926 66 L940 78 H1200"
      stroke="rgba(148, 201, 169, 0.14)"
      strokeWidth="1.5"
    />
    <path
      d="M0 78 H140 L158 78 L168 62 L180 78 L194 78 L206 104 L224 22 L240 116 L252 78 L272 78 L286 66 L300 78 H460 L478 78 L488 62 L500 78 L514 78 L526 104 L544 22 L560 116 L572 78 L592 78 L606 66 L620 78 H780 L798 78 L808 62 L820 78 L834 78 L846 104 L864 22 L880 116 L892 78 L912 78 L926 66 L940 78 H1200"
      stroke="#94C9A9"
      strokeOpacity={opacity}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="animate-ecg-trace"
    />
  </svg>
);

export const ScanGridLines: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M0 40H240M0 80H240M0 120H240M0 160H240M0 200H240M40 0V240M80 0V240M120 0V240M160 0V240M200 0V240"
      stroke="currentColor"
      strokeOpacity="0.09"
      strokeWidth="1"
    />
    <circle cx="120" cy="120" r="56" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 4" />
    <circle cx="120" cy="120" r="4" fill="currentColor" fillOpacity="0.35" />
  </svg>
);

export const ServiceVisualIcon: React.FC<{ serviceId: string; className?: string }> = ({
  serviceId,
  className = 'w-6 h-6',
}) => {
  switch (serviceId) {
    case 'blood-labs':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M10 4H18M12 4V11.2L7.2 19.6C6.4 21 7.4 23 9.1 23H18.9C20.6 23 21.6 21 20.8 19.6L16 11.2V4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 16.5H18.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="13.5" cy="19.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'ultrasound':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 6C17.8 6 21 9.2 21 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M14 10C15.7 10 17 11.3 17 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="6" y="15" width="9" height="7" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10.5 22V24.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'x-ray':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M14 8V20M9.5 11.5H18.5M10 15.5H18M11 19H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'ecg':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M3.5 14.5H8L10.5 9L13.5 20L16.5 11.5L18.5 14.5H24.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tmt':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M5 20L19 16.5L23 20.5H5V20Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M19 16.5L21 7.5H17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 12H9.5L11 8.5L13 14.5L14.5 12H16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'health-packages':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 4.5L21.5 7.5V13.8C21.5 18.6 18.3 22.3 14 23.8C9.7 22.3 6.5 18.6 6.5 13.8V7.5L14 4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M14 10.5V17.5M10.5 14H17.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="9.5" r="4" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6.5 22.5C7.6 18.3 10.5 16.2 14 16.2C17.5 16.2 20.4 18.3 21.5 22.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'Serenity Diagnostics',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F3EDF0] text-[#7D1238] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandEmblem className="w-10 h-10 mb-3 opacity-80" />
        <span className="text-sm font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
