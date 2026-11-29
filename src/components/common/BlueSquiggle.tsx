import React from 'react';

interface BlueSquiggleProps {
  className?: string;
  variant?: 'underline' | 'loop' | 'wave' | 'circle';
}

export const BlueSquiggle: React.FC<BlueSquiggleProps> = ({
  className = "w-full h-3 text-electric",
  variant = 'underline',
}) => {
  if (variant === 'wave') {
    return (
      <svg
        className={className}
        viewBox="0 0 120 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M2 7C14 2 24 11 36 6C48 1 58 10 70 5C82 1 92 10 104 5C110 3 116 6 118 7"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 'circle') {
    return (
      <svg
        className={className}
        viewBox="0 0 100 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 20C8 10 35 4 60 5C85 6 95 18 90 28C84 38 45 38 20 34C6 31 4 23 18 16"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Default hand-drawn expressive underline (as in Extrazerant)
  return (
    <svg
      className={className}
      viewBox="0 0 140 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M2 11C25 5 65 3 138 6C105 10 40 12 18 12"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
