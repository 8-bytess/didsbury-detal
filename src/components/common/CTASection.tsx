import React from 'react';
import { PhoneCall, Calendar } from 'lucide-react';
import { Button } from './Button';
import { siteConfig } from '../../data/site';
import { BlueSquiggle } from './BlueSquiggle';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  title = "Ready for Extraordinary Dental Care?",
  subtitle = "Emergency pain relief or a bespoke smile makeover. Open 7 days a week.",
}) => {
  return (
    <section className="py-14 sm:py-20 bg-paper-200 border-y border-paper-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-paper-100 border border-paper-300 text-ink-800 text-xs font-sans uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-electric animate-ping" />
          <span>Accepting New &amp; Emergency Patients</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl text-ink-950 font-normal leading-tight tracking-tight">
          {title}
        </h2>

        <div className="w-24 sm:w-32 mx-auto my-2 text-electric">
          <BlueSquiggle variant="underline" />
        </div>

        <p className="mt-4 text-sm sm:text-base text-ink-600 font-sans font-light max-w-lg mx-auto leading-relaxed">
          {subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            href="/contact"
            variant="secondary"
            size="md"
            icon={<Calendar className="w-4 h-4" />}
            iconPosition="left"
          >
            Book Visit
          </Button>

          <Button
            href={`tel:${siteConfig.contact.phone}`}
            variant="primary"
            size="md"
            icon={<PhoneCall className="w-4 h-4" />}
            iconPosition="left"
          >
            0161 445 0005 (24/7)
          </Button>
        </div>
      </div>
    </section>
  );
};
