import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { SectionHeading } from '../common/SectionHeading';

interface GalleryCase {
  id: string;
  title: string;
  treatment: string;
  clinician: string;
  timeframe: string;
  beforeImage: string;
  afterImage: string;
  beforeFilter?: string;
  description: string;
}

const cases: GalleryCase[] = [
  {
    id: "case-1",
    title: "Porcelain Veneers & Brightening",
    treatment: "8 Upper Porcelain Veneers",
    clinician: "Dr. Ray Pabla",
    timeframe: "2 Weeks",
    beforeImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    beforeFilter: "sepia(0.4) saturate(0.7) brightness(0.9) contrast(0.95)",
    description: "Correction of enamel discoloration, minor chipping, and irregular tooth spacing.",
  },
  {
    id: "case-2",
    title: "Invisalign & Cosmetic Bonding",
    treatment: "Clear Aligners + Composite Edge Finishing",
    clinician: "Dr. Minhaz Rehman",
    timeframe: "6 Months",
    beforeImage: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&q=80",
    beforeFilter: "grayscale(0.3) sepia(0.35) brightness(0.88)",
    description: "Anterior alignment with tooth whitening and composite bonding.",
  },
  {
    id: "case-3",
    title: "Enlighten B1 Whitening",
    treatment: "Guaranteed B1 Shade Transformation",
    clinician: "Dr. Khurram Aziz",
    timeframe: "14 Days",
    beforeImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    beforeFilter: "sepia(0.55) saturate(1.1) brightness(0.85)",
    description: "Eliminated deep coffee and lifestyle staining to achieve Vita B1 brightness.",
  },
];

export const GalleryScanline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [sliderPos, setSliderPos] = useState<number>(50); // percentage 0 - 100
  const [activeCase, setActiveCase] = useState<GalleryCase>(cases[0]);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPos(percent);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    isDragging.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    e.preventDefault();
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (err) {}
  };

  return (
    <section ref={containerRef} className="py-16 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Results"
          title={
            <span>
              Real Smile <span className="italic font-serif">Transformations</span>
            </span>
          }
          description="Slide to compare genuine before and after smile outcomes."
          hasSquiggle={true}
        />

        {/* Case selector tabs */}
        <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
          {cases.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveCase(c);
                setSliderPos(50);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-sans transition-all uppercase tracking-wider ${
                activeCase.id === c.id
                  ? 'bg-electric text-white font-medium shadow-sm'
                  : 'bg-paper-200 text-ink-800 hover:border-ink-400 border border-paper-300'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Before & After Interactive Slider Container */}
        <div className="mt-10 max-w-3xl mx-auto">
          <div
            ref={sliderRef}
            className="relative rounded-2xl overflow-hidden border border-paper-300 bg-paper-200 aspect-[16/10] select-none shadow-lg cursor-ew-resize"
            style={{ touchAction: 'none' }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* After Image (Full width background) */}
            <img
              src={activeCase.afterImage}
              alt="Treated radiant smile after"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            />
            <div className="absolute top-3 right-3 bg-paper-100/90 backdrop-blur-sm text-ink-950 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-paper-300 pointer-events-none select-none">
              After Treatment
            </div>

            {/* Before Image (Clipped by slider width) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none select-none"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={activeCase.beforeImage}
                alt="Initial presentation before"
                draggable={false}
                style={{
                  filter: activeCase.beforeFilter || 'none',
                  width: sliderRef.current?.clientWidth || 768,
                  maxWidth: 'none',
                }}
                className="absolute inset-0 h-full object-cover select-none pointer-events-none"
              />
              <div className="absolute top-3 left-3 bg-paper-100/90 backdrop-blur-sm text-ink-950 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-paper-300 pointer-events-none select-none">
                Before
              </div>
            </div>

            {/* Electric Blue Scanline Divider */}
            <div
              className="absolute inset-y-0 w-1 bg-electric pointer-events-none shadow-[0_0_12px_#0038FF]"
              style={{ left: `${sliderPos}%` }}
            >
              {/* Center Handle */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-electric text-white border-2 border-white flex items-center justify-center shadow-md">
                <span className="text-[11px] font-mono select-none">&harr;</span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-ink-600 font-mono">
            <span>&larr; Drag to compare &rarr;</span>
            <span className="text-electric font-semibold">{activeCase.treatment}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
