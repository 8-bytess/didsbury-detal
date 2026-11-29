import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ContactSection } from '../components/sections/ContactSection';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { siteConfig } from '../data/site';
import { MapPin, Bus, Car, Train, Clock, PhoneCall } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Contact Practice' }]} />

        {/* Hero Header */}
        <div className="py-12 sm:py-16 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide-editorial font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>Connect with Our Practice</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-ink-950 font-normal tracking-tight leading-[1.05]">
            Visit Us in Leafy <span className="italic">Didsbury</span>
          </h1>

          <div className="w-32 mx-auto my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-6 text-lg sm:text-xl text-ink-600 font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Located at 90 Barlow Moor Road, Manchester M20 2PN. We welcome private patients and 24/7 emergencies from across Greater Manchester and Cheshire.
          </p>
        </div>

        {/* Embedded Complete Contact Section */}
        <ContactSection />

        {/* Transportation & Parking Guidance */}
        <div className="my-16 pt-12 border-t border-paper-300">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl text-ink-950 font-normal text-center mb-10">
              Travel, Parking &amp; Accessibility
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-paper-100 border border-paper-300 space-y-2.5">
                <div className="flex items-center gap-2 text-electric text-xs font-mono font-semibold uppercase">
                  <Car className="w-4 h-4" />
                  <span>By Car &amp; Parking</span>
                </div>
                <h3 className="font-serif text-lg text-ink-950 font-medium">
                  Free Dedicated Parking
                </h3>
                <p className="text-xs text-ink-600 font-light leading-relaxed">
                  Conveniently situated on Barlow Moor Road, easily accessible from the M60 (Junction 5). We offer private, free on-site patient parking right outside our surgery entrance.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-paper-100 border border-paper-300 space-y-2.5">
                <div className="flex items-center gap-2 text-electric text-xs font-mono font-semibold uppercase">
                  <Train className="w-4 h-4" />
                  <span>By Metrolink Tram</span>
                </div>
                <h3 className="font-serif text-lg text-ink-950 font-medium">
                  Didsbury Village Tram Stop
                </h3>
                <p className="text-xs text-ink-600 font-light leading-relaxed">
                  Only an 8-minute stroll from the Didsbury Village Metrolink station on the East Didsbury line, connecting directly to Manchester Piccadilly, Victoria, and the city centre.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-paper-100 border border-paper-300 space-y-2.5">
                <div className="flex items-center gap-2 text-electric text-xs font-mono font-semibold uppercase">
                  <Bus className="w-4 h-4" />
                  <span>By Bus Transit</span>
                </div>
                <h3 className="font-serif text-lg text-ink-950 font-medium">
                  Barlow Moor Road Stops
                </h3>
                <p className="text-xs text-ink-600 font-light leading-relaxed">
                  Serviced continuously by bus routes 23, 23A, 42, 43, and 142 from Central Manchester, Stockport, and Manchester Airport with bus stops directly adjacent to the clinic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
