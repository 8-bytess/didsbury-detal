import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SectionHeading } from '../components/common/SectionHeading';
import { ContactSection } from '../components/sections/ContactSection';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { Button } from '../components/common/Button';
import { siteConfig } from '../data/site';
import { PhoneCall, AlertTriangle } from 'lucide-react';

export const Emergency: React.FC = () => {
  const emergencyConditions = [
    {
      title: "Acute Severe Toothache",
      description: "Severe throbbing pain keeping you awake.",
      action: "Immediate deep anaesthetic relief.",
    },
    {
      title: "Facial Swelling & Abscess",
      description: "Visible swelling indicating infection.",
      action: "Urgent antibiotic therapy & drainage.",
    },
    {
      title: "Broken or Chipped Tooth",
      description: "Fractured enamel with sharp edges.",
      action: "Same-day smoothing & composite bonding.",
    },
    {
      title: "Knocked-Out Adult Tooth",
      description: "Avulsed tooth from accident or sports.",
      action: "Store in milk; immediate reimplantation.",
    },
    {
      title: "Lost Crown or Filling",
      description: "Exposed sensitive dentin or nerve.",
      action: "Emergency re-cementing & sedative dressing.",
    },
    {
      title: "Post-Extraction Bleeding",
      description: "Persistent bleeding resisting firm pressure.",
      action: "Urgent surgical hemostasis & sterile sutures.",
    },
  ];

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: '24-Hour Emergency Dentist' }]} />

        {/* High-Urgency Hero */}
        <div className="py-10 sm:py-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 rounded-full bg-electric text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span>24/7 Clinic Open Now</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-ink-950 font-normal tracking-tight leading-[1.05]">
            24-Hour Emergency Dentist <span className="italic">Manchester</span>
          </h1>

          <div className="w-28 mx-auto my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-4 text-base sm:text-lg text-ink-600 font-sans font-light leading-relaxed">
            Immediate private emergency appointments day, evening, and weekends. No prior registration required.
          </p>

          {/* Immediate Action Banner */}
          <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-electric text-white shadow-xl max-w-xl mx-auto text-center space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-white/80 block">
              Emergency Helpline
            </span>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="font-serif text-3xl sm:text-4xl font-bold tracking-tight hover:underline block"
            >
              0161 445 0005
            </a>
            <p className="text-xs text-white/80 font-light">
              Guaranteed same-day triage. Walk-ins &amp; calls welcome 24 hours a day.
            </p>
            <div className="pt-2">
              <Button
                href={`tel:${siteConfig.contact.phone}`}
                variant="secondary"
                size="md"
                icon={<PhoneCall className="w-4 h-4" />}
                iconPosition="left"
              >
                Call Clinician Now
              </Button>
            </div>
          </div>
        </div>

        {/* 3-Step Rapid Care */}
        <div className="my-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="p-6 rounded-2xl bg-paper-100 border border-paper-300 space-y-2">
            <span className="text-electric font-serif text-2xl font-bold block">1. Call</span>
            <p className="text-xs text-ink-600 font-light">
              Dial 0161 445 0005 to speak with our clinical triage coordinator.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-paper-100 border border-paper-300 space-y-2">
            <span className="text-ink-950 font-serif text-2xl font-bold block">2. Book</span>
            <p className="text-xs text-ink-600 font-light">
              Receive an immediate same-day slot at 90 Barlow Moor Road.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-paper-100 border border-paper-300 space-y-2">
            <span className="text-ink-950 font-serif text-2xl font-bold block">3. Relief</span>
            <p className="text-xs text-ink-600 font-light">
              Instant profound pain relief &amp; stabilization by our surgeons.
            </p>
          </div>
        </div>

        {/* Conditions Treated */}
        <div className="my-12 pt-6 border-t border-paper-300">
          <h2 className="font-serif text-2xl text-ink-950 font-normal text-center mb-8">
            Emergencies We Treat
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {emergencyConditions.map((cond, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-paper-100 border border-paper-300 space-y-2"
              >
                <div className="flex items-center gap-1.5 text-electric text-[11px] font-mono font-semibold uppercase">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{cond.title}</span>
                </div>
                <p className="text-xs text-ink-600 font-light leading-relaxed">
                  {cond.description}
                </p>
                <div className="pt-1 text-[11px] text-ink-950 font-medium font-mono">
                  &bull; {cond.action}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Form */}
        <ContactSection initialEmergency={true} />
      </div>
    </div>
  );
};
