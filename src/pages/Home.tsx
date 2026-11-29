import React from 'react';
import { Hero } from '../components/sections/Hero';
import { AboutEditorialCollage } from '../components/sections/AboutEditorialCollage';
import { ToothAnatomyAnimation } from '../components/sections/ToothAnatomyAnimation';
import { TreatmentGrid } from '../components/sections/TreatmentGrid';
import { GalleryScanline } from '../components/sections/GalleryScanline';
import { TestimonialSection } from '../components/sections/TestimonialSection';
import { ContactSection } from '../components/sections/ContactSection';
import { CTASection } from '../components/common/CTASection';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { Clock, Sparkles, HeartHandshake, ShieldCheck } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* 1. Minimal Editorial Hero */}
      <Hero />

      {/* 2. Key Pillars Strip - Clean & Concise */}
      <section className="py-8 bg-paper-200 border-b border-paper-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 p-3 bg-paper-100 rounded-xl border border-paper-300">
              <Clock className="w-5 h-5 text-electric shrink-0" />
              <div>
                <h4 className="text-xs font-serif font-semibold text-ink-950">24/7 Urgent Care</h4>
                <p className="text-[11px] text-ink-600 font-light">Same-day appointments</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-paper-100 rounded-xl border border-paper-300">
              <Sparkles className="w-5 h-5 text-electric shrink-0" />
              <div>
                <h4 className="text-xs font-serif font-semibold text-ink-950">Smile Design</h4>
                <p className="text-[11px] text-ink-600 font-light">Veneers, bonding &amp; whitening</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-paper-100 rounded-xl border border-paper-300">
              <HeartHandshake className="w-5 h-5 text-electric shrink-0" />
              <div>
                <h4 className="text-xs font-serif font-semibold text-ink-950">Nervous Patients</h4>
                <p className="text-[11px] text-ink-600 font-light">Gentle sedation available</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-paper-100 rounded-xl border border-paper-300">
              <ShieldCheck className="w-5 h-5 text-electric shrink-0" />
              <div>
                <h4 className="text-xs font-serif font-semibold text-ink-950">Transparent Fees</h4>
                <p className="text-[11px] text-ink-600 font-light">0% finance available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Section with Staggered Magazine Layout */}
      <AboutEditorialCollage />

      {/* 4. Interactive Tooth Anatomy Section */}
      <section className="py-14 sm:py-20 bg-paper-200/50 border-y border-paper-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-mono uppercase tracking-wider text-electric font-semibold block">
              Biomimetic Science
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink-950 font-normal mt-1">
              Anatomy of a <span className="italic">Healthy Smile</span>
            </h2>
            <div className="w-20 mx-auto my-2 text-electric">
              <BlueSquiggle variant="underline" />
            </div>
            <p className="text-xs sm:text-sm text-ink-600 font-light">
              Click any anatomical layer to see how our treatments preserve natural tooth structure.
            </p>
          </div>

          <ToothAnatomyAnimation />
        </div>
      </section>

      {/* 5. Treatments Portfolio Showcase (No prices) */}
      <TreatmentGrid limit={6} />

      {/* 6. Smile Gallery with Working Slider & Real Smile Photos */}
      <GalleryScanline />

      {/* 7. Patient Reviews */}
      <TestimonialSection />

      {/* 8. Appointment & Emergency Contact Section */}
      <ContactSection />

      {/* 9. Closing Action Banner */}
      <CTASection />
    </div>
  );
};
