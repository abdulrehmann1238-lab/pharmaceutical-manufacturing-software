import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true, className = '' }) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#315F55" />
        <path
          d="M20 8L30.3923 14V26L20 32L9.6077 26V14L20 8Z"
          stroke="#DDE9E2"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M20 13.5L25.6292 16.75V23.25L20 26.5L14.3708 23.25V16.75L20 13.5Z"
          fill="#54796E"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="20" r="2.25" fill="#FFFFFF" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-semibold tracking-tight text-[#23473F] ${textSizes[size]}`}>
            Pharma<span className="text-[#315F55] font-normal">Core</span>
          </span>
        </div>
      )}
    </div>
  );
};
