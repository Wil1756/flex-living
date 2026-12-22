import React from 'react';
import './Logo.css';

interface LogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
  linkTo?: string;
  tagline?: boolean;
}

/** Pearl Living brand mark: a cream house, a golden pearl sun and a red band. */
export const LogoMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`brand-logo__mark ${className}`}
    viewBox="0 0 64 64"
    role="img"
    aria-label="Pearl Living"
  >
    <rect width="64" height="64" rx="16" fill="#14110c" />
    <path
      d="M32 11 L54 29 V52 H10 V29 Z"
      fill="none"
      stroke="#fbf6ea"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="33" r="9.5" fill="#fcdc04" />
    <path d="M24.5 31.5 A8 8 0 0 1 37 27.5" fill="none" stroke="#fff7d1" strokeWidth="2" strokeLinecap="round" />
    <path d="M10 54 H54" stroke="#d90000" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
  linkTo,
  tagline = false,
}) => {
  const content = (
    <span className={`brand-logo brand-logo--${variant} ${className}`}>
      <LogoMark />
      {!compact && (
        <span className="brand-logo__text">
          <span className="brand-logo__name">
            Pearl Living<span className="brand-logo__dot">.</span>
          </span>
          {tagline && <span className="brand-logo__tagline">Stays in the Pearl of Africa</span>}
        </span>
      )}
    </span>
  );

  if (linkTo) {
    return (
      <a href={linkTo} className="brand-logo__link" aria-label="Pearl Living home">
        {content}
      </a>
    );
  }

  return content;
};

export default Logo;
