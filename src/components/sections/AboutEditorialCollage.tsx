import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Heart } from 'lucide-react';
import { BlueSquiggle } from '../common/BlueSquiggle';
import { Button } from '../common/Button';

gsap.registerPlugin(ScrollTrigger);

export const AboutEditorialCollage: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const image1Ref = useRef<HTMLDivElement | null>(null);
  const image2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        tl.fromTo(
          image1Ref.current,
          { y: 30, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out", clearProps: "all" }
        )
        .fromTo(
          image2Ref.current,
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out", clearProps: "all" },
          0.15
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([image1Ref.current, image2Ref.current], {
          autoAlpha: 1,
          y: 0,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Narrative - 70% reduced text */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs font-sans uppercase tracking-wider font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
              <span>About Us</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-ink-950 font-normal leading-[1.08] tracking-tight">
              State-of-the-Art Care in <span className="italic">Southern Manchester</span>
            </h2>

            <div className="w-20 text-electric">
              <BlueSquiggle variant="underline" />
            </div>

            <p className="text-base text-ink-700 font-sans leading-relaxed font-light">
              Situated in leafy Didsbury, our multidisciplinary team delivers world-class dentistry—from 24-hour emergency triage to implants and smile design—in tranquil surroundings.
            </p>

            <blockquote className="p-4 rounded-xl bg-paper-200 border-l-4 border-electric text-ink-950 font-serif text-lg italic">
              &ldquo;Reinventing the dental experience through compassionate excellence.&rdquo;
            </blockquote>

            <div className="pt-2 flex items-center gap-3">
              <Button href="/about" variant="secondary" size="sm">
                About the Team
              </Button>
              <Button href="/contact" variant="outline" size="sm">
                Find Our Surgery
              </Button>
            </div>
          </div>

          {/* Right Magazine-Style Layout */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div
                ref={image1Ref}
                className="col-span-8 rounded-2xl overflow-hidden border border-paper-300 bg-paper-200 shadow-sm aspect-[4/5]"
              >
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
                  alt="Didsbury surgery interior"
                  draggable={false}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div
                ref={image2Ref}
                className="col-span-4 rounded-xl overflow-hidden border border-paper-300 bg-paper-200 shadow-sm aspect-square"
              >
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80"
                  alt="Consultation"
                  draggable={false}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
