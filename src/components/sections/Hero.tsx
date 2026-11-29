import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PhoneCall, Calendar } from 'lucide-react';
import { Button } from '../common/Button';
import { BlueSquiggle } from '../common/BlueSquiggle';
import { siteConfig } from '../../data/site';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLHeadingElement | null>(null);
  const line2Ref = useRef<HTMLHeadingElement | null>(null);
  const subtextRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        tl.fromTo(
          line1Ref.current,
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, clearProps: "all" }
        )
        .fromTo(
          line2Ref.current,
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, clearProps: "all" },
          "-=0.3"
        )
        .fromTo(
          subtextRef.current,
          { y: 15, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, clearProps: "all" },
          "-=0.3"
        )
        .fromTo(
          ctaRef.current,
          { y: 15, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, clearProps: "all" },
          "-=0.3"
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([line1Ref.current, line2Ref.current, subtextRef.current, ctaRef.current], {
          autoAlpha: 1,
          x: 0,
          y: 0,
          clearProps: "all",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative pt-12 sm:pt-20 pb-14 sm:pb-18 border-b border-paper-300 bg-paper-100"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full bg-paper-200 border border-paper-300 text-ink-950 text-xs font-sans uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-ping" />
          <span className="font-notch text-electric font-semibold">24/7 Emergency Care</span>
          <span className="text-ink-400">&bull;</span>
          <span className="text-ink-600 font-light">Manchester M20</span>
        </div>

        {/* Headline */}
        <div className="space-y-1">
          <h1
            ref={line1Ref}
            className="font-heading text-4xl sm:text-6xl lg:text-7xl text-ink-950 font-semibold tracking-tight leading-[1.05]"
          >
            Dental Artistry.
          </h1>

          <div className="relative inline-block mt-1">
            <h2
              ref={line2Ref}
              className="font-heading text-3xl sm:text-5xl lg:text-6xl text-ink-950 font-normal tracking-tight"
            >
              24/7 Care in <span className="font-notch text-electric font-bold">Didsbury</span>
            </h2>
            <div className="w-24 sm:w-32 mx-auto mt-1 text-electric">
              <BlueSquiggle variant="underline" />
            </div>
          </div>
        </div>

        {/* Short subtext */}
        <p
          ref={subtextRef}
          className="mt-5 text-sm sm:text-base text-ink-600 font-sans font-normal max-w-lg mx-auto leading-relaxed"
        >
          Modern private dentistry and round-the-clock emergency triage at 90 Barlow Moor Road.
        </p>

        {/* Action Buttons */}
        <div
          ref={ctaRef}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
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
            href={`tel:${siteConfig.contact.emergencyPhone}`}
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
