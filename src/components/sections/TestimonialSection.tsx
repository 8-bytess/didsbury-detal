import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { testimonialsData } from '../../data/testimonials';
import { SectionHeading } from '../common/SectionHeading';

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

        {/* Featured Testimonial Card */}
        <div className="mt-14 max-w-4xl mx-auto">
          <div className="p-8 sm:p-12 rounded-3xl bg-paper-100 border border-paper-300 shadow-sm relative">
            <Quote className="w-12 h-12 text-electric/20 absolute top-8 right-8 pointer-events-none" />

            {/* Stars & Tag */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-electric text-electric" />
                ))}
              </div>
              <span className="text-xs font-mono text-electric bg-paper-200 px-3 py-1 rounded-full border border-paper-300">
                {current.treatment}
              </span>
            </div>

            {/* Testimonial Quote */}
            <blockquote className="font-serif text-xl sm:text-2xl text-ink-950 font-normal leading-relaxed italic mb-8">
              &ldquo;{current.comment}&rdquo;
            </blockquote>

            {/* Patient Credentials */}
            <div className="flex items-center justify-between border-t border-paper-200 pt-6">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-sans text-sm font-semibold text-ink-950">
                    {current.name}
                  </h4>
                  {current.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-electric">
                      <CheckCircle className="w-3 h-3" />
                      <span>Verified Patient</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-ink-600 font-sans mt-0.5">
                  {current.location} &bull; {current.date}
                </p>
              </div>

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
        </div>

        {/* Practice Trust Summary Strip */}
        <div className="mt-12 text-center text-xs font-mono text-ink-600 flex items-center justify-center gap-6 flex-wrap">
          <span>Google 4.9/5 Rating</span>
          <span>&bull;</span>
          <span>Care Quality Commission Registered</span>
          <span>&bull;</span>
          <span>British Dental Association Member</span>
        </div>
      </div>
    </section>
  );
};
