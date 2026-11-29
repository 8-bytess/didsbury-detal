import React from 'react';
import { BlueSquiggle } from './BlueSquiggle';

export interface SectionHeadingProps {
  badge?: string;
  title: string | React.ReactNode;
  highlightWord?: string;
  italicWord?: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  hasSquiggle?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  description,
  align = 'center',
  hasSquiggle = false,
  className = '',
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <div className={`flex flex-col max-w-3xl ${alignmentClasses[align]} ${className}`}>
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-3.5 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wider font-medium font-sans">
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
          <span>{badge}</span>
        </div>
      )}

      <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl text-ink-950 font-semibold tracking-tight leading-[1.1] relative">
        {title}
        {hasSquiggle && (
          <span className="block mt-1 w-20 sm:w-28 mx-auto text-electric">
            <BlueSquiggle variant="underline" />
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-3.5 text-xs sm:text-sm text-ink-600 font-sans leading-relaxed max-w-xl font-normal">
          {description}
        </p>
      )}
    </div>
  );
};
