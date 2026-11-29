import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SectionHeading } from '../components/common/SectionHeading';
import { TreatmentGrid } from '../components/sections/TreatmentGrid';
import { ToothAnatomyAnimation } from '../components/sections/ToothAnatomyAnimation';
import { CTASection } from '../components/common/CTASection';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { siteConfig } from '../data/site';

export const Treatments: React.FC = () => {
  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Treatments' }]} />

        {/* Hero Header */}
        <div className="py-10 sm:py-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>Private Dental Practice</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-ink-950 font-normal tracking-tight leading-[1.05]">
            Clinical Excellence Across Every <span className="italic">Specialism</span>
          </h1>

          <div className="w-28 mx-auto my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-4 text-base sm:text-lg text-ink-600 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Emergency pain relief, porcelain veneers, Invisalign clear aligners, and dental implants in leafy Didsbury.
          </p>
        </div>

        {/* Treatment Portfolio Grid with Filters - No prices */}
        <TreatmentGrid showFilters={true} />

        {/* Tooth Anatomy Section */}
        <div className="my-12 pt-8 border-t border-paper-300">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-mono uppercase tracking-wider text-electric font-semibold block">
              Biomimetic Science
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-ink-950 font-normal mt-1">
              Tooth Anatomy &amp; Protective Treatments
            </h2>
          </div>
          <ToothAnatomyAnimation />
        </div>
      </div>

      <CTASection />
    </div>
  );
};
