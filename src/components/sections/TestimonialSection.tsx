import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { testimonialsData, allReviewsUrl } from '../../data/testimonials';
import { SectionHeading } from '../common/SectionHeading';

/** Official multi-colour Google "G" logo */
const GoogleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google review">
    <path fill="#FBBC05" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
    <path fill="#EA4335" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#34A853" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
    <path fill="#4285F4" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
  </svg>
);

export const TestimonialSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[activeIndex];

  return (
    <section className="py-20 sm:py-28 bg-paper-200/70 border-y border-paper-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Verified Patient Voices"
          title={
            <span>
              Real Stories of <span className="italic font-serif">Trust &amp; Transformation</span>
            </span>
          }
          description="Read how our 24-hour emergency triage, gentle sedation protocols, and artistic restorations have redefined the dental experience for patients across Manchester."
          hasSquiggle={true}
        />

        {/* Google-style Review Card */}
        <div className="mt-14 max-w-3xl mx-auto">
          <article className="p-6 sm:p-8 rounded-2xl bg-white border border-paper-300 shadow-sm">
            {/* Row 1: name + time (left), Google logo (right) */}
            <header className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-sans text-base font-semibold text-ink-950">
                  {current.name}
                </h4>
                <p className="text-xs text-ink-600 font-sans mt-0.5">
                  {current.timeAgo}
                </p>
              </div>
              <GoogleIcon className="w-6 h-6 shrink-0" />
            </header>

            {/* Row 2: stars */}
            <div
              className="flex items-center gap-0.5 mt-3"
              aria-label={`Rated ${current.rating} out of 5`}
            >
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={
                    i < current.rating
                      ? 'w-4 h-4 fill-[#FBBC04] text-[#FBBC04]'
                      : 'w-4 h-4 fill-paper-300 text-paper-300'
                  }
                />
              ))}
            </div>

            {/* Row 3: review text */}
            <p className="mt-3 font-sans text-sm sm:text-base text-ink-950 leading-relaxed">
              {current.comment}
            </p>
          </article>

          {/* Navigation & link to all reviews */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={allReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-sans font-medium text-electric hover:underline"
            >
              See all reviews on Footfall
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Navigation controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                className="p-2.5 rounded-full border border-paper-300 hover:border-electric hover:text-electric transition-colors bg-paper-200"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-ink-600 px-1">
                {activeIndex + 1} / {testimonialsData.length}
              </span>
              <button
                onClick={nextTestimonial}
                className="p-2.5 rounded-full border border-paper-300 hover:border-electric hover:text-electric transition-colors bg-paper-200"
                aria-label="Next review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Practice Trust Summary Strip */}
        <div className="mt-12 text-center text-xs font-mono text-electric flex items-center justify-center gap-6 flex-wrap">
          <span>&bull; Google 4.9/5 Rating</span>
          <span>&bull; Care Quality Commission Registered</span>
          <span>&bull; British Dental Association Member</span>
        </div>
      </div>
    </section>
  );
};
