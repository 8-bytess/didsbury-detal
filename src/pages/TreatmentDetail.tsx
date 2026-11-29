import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { getTreatmentBySlug, treatmentsData } from '../data/treatments';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/common/CTASection';
import { siteConfig } from '../data/site';
import { CheckCircle2, Calendar, PhoneCall, ArrowRight } from 'lucide-react';

interface TreatmentDetailProps {
  slug?: string;
}

export const TreatmentDetail: React.FC<TreatmentDetailProps> = ({ slug = 'dental-implants' }) => {
  const treatment = getTreatmentBySlug(slug);

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Treatments', href: '/treatments' },
            { label: treatment.name },
          ]}
        />

        {/* Treatment Header */}
        <div className="py-8 sm:py-12 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span className="capitalize">{treatment.category} Department</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl text-ink-950 font-semibold tracking-tight leading-[1.08]">
            {treatment.name}
          </h1>

          <div className="w-20 my-2.5 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-3 text-base sm:text-lg text-ink-600 font-sans font-light leading-relaxed">
            {treatment.tagline}
          </p>

          <div className="mt-6 flex items-center gap-6 text-xs font-mono text-ink-700 pt-3 border-t border-paper-300">
            <div>
              <span className="text-ink-400 block text-[10px] uppercase">Duration</span>
              <span className="font-medium">{treatment.duration}</span>
            </div>
            <div className="h-6 w-px bg-paper-300" />
            <div>
              <span className="text-ink-400 block text-[10px] uppercase">Financing</span>
              <span className="font-medium">0% Payment Plans Available</span>
            </div>
            <div className="h-6 w-px bg-paper-300" />
            <div>
              <span className="text-ink-400 block text-[10px] uppercase">Price Guide</span>
              <a href="/fees" className="text-electric hover:underline font-semibold">
                View in Fee Schedule &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Main Content & Side Action Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start my-6">
          {/* Left Details */}
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-2xl overflow-hidden border border-paper-300 aspect-[16/9] bg-paper-200 shadow-sm">
              <img
                src={treatment.featuredImage}
                alt={treatment.name}
                draggable={false}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Concise Clinical Summary */}
            <div className="space-y-3 text-ink-800 font-sans text-sm sm:text-base font-light leading-relaxed">
              <h2 className="font-heading text-2xl text-ink-950 font-medium">
                Clinical Overview
              </h2>
              {treatment.fullOverview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Candidacy indications */}
            <div className="p-6 rounded-2xl bg-paper-200 border border-paper-300 space-y-3">
              <h3 className="font-heading text-xl text-ink-950 font-medium">
                Who Is This Treatment For?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {treatment.suitableFor.slice(0, 4).map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-ink-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical Steps */}
            <div className="space-y-4 pt-2">
              <h3 className="font-heading text-xl sm:text-2xl text-ink-950 font-medium">
                The Clinical Journey
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {treatment.clinicalSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-paper-100 border border-paper-300 space-y-1"
                  >
                    <h4 className="font-heading text-base text-ink-950 font-medium">
                      {step.title}
                    </h4>
                    <p className="text-xs text-ink-600 font-sans font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Card */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="p-6 rounded-2xl bg-paper-100 border border-paper-300 shadow-sm space-y-5">
              <div>
                <h3 className="font-heading text-xl text-ink-950 font-medium">
                  Consult Our Surgeons
                </h3>
                <p className="text-xs text-ink-600 font-light mt-1">
                  Private consultations available 7 days a week.
                </p>
              </div>

              <div className="space-y-2 text-xs text-ink-800">
                <div className="flex items-center justify-between py-1 border-b border-paper-200">
                  <span className="text-ink-600 font-light">Location</span>
                  <span>Didsbury M20 2PN</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-paper-200">
                  <span className="text-ink-600 font-light">Parking</span>
                  <span>Free On-Site</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-paper-200">
                  <span className="text-ink-600 font-light">Transparent Pricing</span>
                  <a href="/fees" className="text-electric hover:underline font-mono">
                    View Fees Table
                  </a>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <Button
                  href="/contact"
                  variant="primary"
                  size="sm"
                  className="w-full"
                  icon={<Calendar className="w-3.5 h-3.5" />}
                >
                  Book Consultation
                </Button>
                <Button
                  href={`tel:${siteConfig.contact.phone}`}
                  variant="outline"
                  size="sm"
                  className="w-full"
                  icon={<PhoneCall className="w-3.5 h-3.5" />}
                >
                  0161 445 0005
                </Button>
              </div>
            </div>

            {/* Other Treatments Quick Links */}
            <div className="p-5 rounded-2xl bg-paper-200 border border-paper-300">
              <h4 className="text-xs font-mono uppercase tracking-wider text-ink-800 font-medium mb-2.5">
                Related Treatments
              </h4>
              <div className="space-y-1.5 text-xs">
                {treatmentsData
                  .filter((t) => t.id !== treatment.id)
                  .slice(0, 5)
                  .map((other) => (
                    <a
                      key={other.id}
                      href={`/treatments/${other.slug}`}
                      className="flex items-center justify-between text-ink-800 hover:text-electric transition-colors py-1 border-b border-paper-300/60 last:border-0"
                    >
                      <span className="font-heading">{other.shortTitle || other.name}</span>
                      <ArrowRight className="w-3 h-3 text-ink-400" />
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
};
