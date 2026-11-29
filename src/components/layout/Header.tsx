import React, { useState } from 'react';
import { PhoneCall, Menu, ArrowUpRight } from 'lucide-react';
import { Navigation } from './Navigation';
import { MobileNavigation } from './MobileNavigation';
import { siteConfig } from '../../data/site';
import { Button } from '../common/Button';

interface HeaderProps {
  currentPath?: string;
}

export const Header: React.FC<HeaderProps> = ({ currentPath = '/' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* 
        Unified Rock-Solid Header: 
        Both top strip & nav bar are inside one sticky container.
        Eliminates header jumping, height reflows, and stretching when scrolling to top.
      */}
      <header className="sticky top-0 z-40 bg-paper-100/98 backdrop-blur-md border-b border-paper-300/80 shadow-xs">
        {/* Top Clinical Strip */}
        <div className="bg-ink-950 text-paper-200 text-[11px] font-sans py-1.5 px-4 sm:px-8 border-b border-ink-800">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-white font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-electric animate-ping" />
                <span className="font-notch uppercase tracking-wider text-[10px] text-electric">
                  24/7 Emergency Clinic
                </span>
              </span>
              <span className="hidden md:inline text-ink-600">|</span>
              <span className="hidden md:inline text-ink-400 font-light">
                90 Barlow Moor Road, Didsbury M20 2PN
              </span>
            </div>

            <div className="flex items-center gap-4 text-[11px]">
              <span className="hidden sm:inline text-ink-400">Open 8:00 – 23:30 Daily</span>
              <a
                href={`tel:${siteConfig.contact.emergencyPhone}`}
                className="inline-flex items-center gap-1.5 text-white hover:text-electric transition-colors font-medium font-mono"
              >
                <PhoneCall className="w-3 h-3 text-electric" />
                <span>0161 445 0005</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Header Bar */}
        <div className="py-3 sm:py-3.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
            {/* Logo */}
            <a href="/" className="group flex flex-col focus:outline-none shrink-0 pr-4">
              <span className="font-heading text-xl sm:text-2xl text-ink-950 font-semibold tracking-tight whitespace-nowrap group-hover:text-electric transition-colors">
                Didsbury Dental<span className="font-notch text-electric">.</span>
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-ink-500 -mt-1 group-hover:text-ink-950 transition-colors">
                Manchester M20
              </span>
            </a>

            {/* Desktop Navigation */}
            <Navigation currentPath={currentPath} />

            {/* Right Action CTA */}
            <div className="hidden sm:flex items-center gap-3 shrink-0 pl-4">
              <Button
                href="/contact"
                variant="primary"
                size="sm"
                icon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                Book Consultation
              </Button>
            </div>

            {/* Mobile hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="p-1.5 rounded-full bg-paper-200 text-electric hover:bg-paper-300 transition-colors"
                aria-label="Call emergency helpline"
              >
                <PhoneCall className="w-4 h-4" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-1.5 rounded-lg text-ink-950 hover:bg-paper-200 transition-colors"
                aria-label="Open mobile menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out mobile drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPath={currentPath}
      />
    </>
  );
};
