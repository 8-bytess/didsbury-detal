import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SectionHeading } from '../components/common/SectionHeading';
import { GalleryScanline } from '../components/sections/GalleryScanline';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { CTASection } from '../components/common/CTASection';

export const Gallery: React.FC = () => {
  const caseStudies = [
    {
      title: "Porcelain Veneers & Alignment",
      category: "Porcelain Veneers",
      clinician: "Dr. Ray Pabla",
      duration: "3 Weeks",
      details: "Corrected chipped incisal edges, shade discoloration, and midline gap with 8 hand-layered porcelain veneers.",
      before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
      after: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
      beforeFilter: "sepia(0.4) saturate(0.7) brightness(0.9)",
    },
    {
      title: "Adult Orthodontic Straightening",
      category: "Invisalign",
      clinician: "Dr. Minhaz Rehman",
      duration: "6 Months",
      details: "Crowded anterior teeth aligned with clear aligners, finished with gentle composite edge bonding.",
      before: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80",
      after: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80",
      beforeFilter: "grayscale(0.3) sepia(0.35) brightness(0.88)",
    },
    {
      title: "Enlighten Guaranteed B1 Whitening",
      category: "Cosmetic Whitening",
      clinician: "Dr. Khurram Aziz",
      duration: "14 Days",
      details: "Lifted 16 shades of deep stains to achieve Vita B1 brightness with zero tooth sensitivity.",
      before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
      after: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
      beforeFilter: "sepia(0.55) saturate(1.1) brightness(0.85)",
    },
  ];

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Smile Gallery' }]} />

        {/* Hero Header */}
        <div className="py-10 sm:py-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>Smile Outcomes</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-ink-950 font-normal tracking-tight leading-[1.05]">
            Clinical Results &amp; <span className="italic">Transformations</span>
          </h1>

          <div className="w-24 mx-auto my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-4 text-base sm:text-lg text-ink-600 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Every smile transformation is bespoke, engineered to balance natural aesthetics with biological tooth longevity.
          </p>
        </div>

        {/* Blue Scanline Interactive Viewer */}
        <GalleryScanline />

        {/* Curated Case Study Cards */}
        <div className="my-12 pt-8 border-t border-paper-300">
          <SectionHeading
            badge="Case Studies"
            title={
              <span>
                Verified <span className="italic font-serif">Patient Cases</span>
              </span>
            }
            description="Examine treatment strategies and timelines."
            hasSquiggle={true}
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-paper-100 border border-paper-300 space-y-4"
              >
                <div className="grid grid-cols-2 gap-2 aspect-[16/10] rounded-xl overflow-hidden bg-paper-200">
                  <div className="relative h-full">
                    <img
                      src={cs.before}
                      alt="Before"
                      draggable={false}
                      style={{ filter: cs.beforeFilter || 'none' }}
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />
                    <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-ink-950/80 text-white text-[9px] font-mono">
                      Before
                    </span>
                  </div>
                  <div className="relative h-full">
                    <img
                      src={cs.after}
                      alt="After"
                      draggable={false}
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />
                    <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-full bg-electric text-white text-[9px] font-mono">
                      After
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-ink-600 mb-1">
                    <span className="text-electric font-semibold">{cs.category}</span>
                    <span>{cs.duration}</span>
                  </div>
                  <h3 className="font-serif text-lg text-ink-950 font-normal">
                    {cs.title}
                  </h3>
                  <p className="text-xs text-ink-600 font-light mt-1.5 leading-relaxed">
                    {cs.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
};
