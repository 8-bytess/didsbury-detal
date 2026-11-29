import React from 'react';
import { PhoneCall, MapPin, Clock } from 'lucide-react';
import { siteConfig } from '../../data/site';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ink-950 text-paper-200 pt-12 sm:pt-16 pb-10 border-t border-ink-800 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-ink-800">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-baseline gap-1">
              <span className="font-heading text-2xl text-white font-semibold tracking-tight">
                Didsbury Dental<span className="text-electric">.</span>
              </span>
            </div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-ink-400">
              Private &amp; 24/7 Emergency Surgery
            </p>
            <p className="text-xs text-ink-300 font-normal leading-relaxed max-w-sm pt-1">
              Comprehensive and compassionate dental care in southern Manchester. 24-hour emergency triage and restorative excellence.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-electric bg-ink-900 border border-ink-800 px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-electric animate-ping" />
                <span>CQC Approved Practice</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs text-ink-300">
              <li><a href="/" className="hover:text-electric transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-electric transition-colors">About Us</a></li>
              <li><a href="/treatments" className="hover:text-electric transition-colors">Treatments</a></li>
              <li><a href="/fees" className="hover:text-electric transition-colors">Treatment Fees</a></li>
              <li><a href="/emergency" className="hover:text-electric transition-colors text-white font-medium">Emergencies 24/7</a></li>
              <li><a href="/gallery" className="hover:text-electric transition-colors">Smile Gallery</a></li>
              <li><a href="/faqs" className="hover:text-electric transition-colors">FAQs</a></li>
              <li><a href="/contact" className="hover:text-electric transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Treatments Links */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Treatments
            </h4>
            <ul className="space-y-1.5 text-xs text-ink-300">
              <li><a href="/treatments/dental-implants" className="hover:text-electric transition-colors">Dental Implants</a></li>
              <li><a href="/treatments/cosmetic" className="hover:text-electric transition-colors">Porcelain Veneers</a></li>
              <li><a href="/treatments/orthodontics" className="hover:text-electric transition-colors">Invisalign® Aligners</a></li>
              <li><a href="/treatments/restorative" className="hover:text-electric transition-colors">Root Canal Therapy</a></li>
              <li><a href="/treatments/hygiene" className="hover:text-electric transition-colors">Airflow® Hygiene Clean</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Contact &amp; Location
            </h4>
            <div className="space-y-2 text-xs text-ink-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                <span>90 Barlow Moor Road, Didsbury M20 2PN</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                <div>
                  <span>Mon – Sun: 08:00 – 23:30</span>
                  <p className="text-electric text-[10px] font-mono">Emergency: 24/7 / 365 Days</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <PhoneCall className="w-4 h-4 text-electric shrink-0" />
                <a href={`tel:${siteConfig.contact.phone}`} className="text-white font-mono text-xs hover:text-electric">
                  0161 445 0005
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-ink-400 gap-3">
          <p>&copy; {new Date().getFullYear()} Didsbury Dental Practice. Regulated by GDC &amp; CQC.</p>
          <div className="flex items-center gap-4">
            <a href="/privacy-policy" className="hover:text-white">Privacy Policy</a>
            <a href="/fees" className="hover:text-white">Fee Guide</a>
            <a href="/contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
