import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Shield, Activity, Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface LayerInfo {
  id: string;
  name: string;
  latin: string;
  description: string;
  relatedTreatment: string;
  treatmentLink: string;
  icon: React.ReactNode;
}

const anatomyLayers: LayerInfo[] = [
  {
    id: "enamel",
    name: "Enamel Shield",
    latin: "Substantia Adamantina",
    description: "The hardest biological tissue in the human body. Our cosmetic porcelain veneers and Airflow treatments protect and preserve natural mineral enamel.",
    relatedTreatment: "Porcelain Veneers & Airflow Cleaning",
    treatmentLink: "/treatments/cosmetic",
    icon: <Shield className="w-4 h-4 text-electric" />,
  },
  {
    id: "dentin",
    name: "Dentin Structure",
    latin: "Substantia Eburnea",
    description: "Contains millions of microscopic fluid-filled tubules. We use biomimetic composite white fillings to seal dentinal sensitivity and prevent decay spread.",
    relatedTreatment: "Composite White Fillings & Inlays",
    treatmentLink: "/treatments/restorative",
    icon: <Layers className="w-4 h-4 text-electric" />,
  },
  {
    id: "pulp",
    name: "Pulp & Nerve Cavity",
    latin: "Pulpa Dentis",
    description: "The vital core harboring blood vessels and nerve fibers. In severe infection, microscopic root canal therapy eradicates bacteria while saving the natural root.",
    relatedTreatment: "Microscopic Root Canal Therapy",
    treatmentLink: "/treatments/restorative",
    icon: <Activity className="w-4 h-4 text-electric" />,
  },
  {
    id: "implant",
    name: "Root & Bone Bedrock",
    latin: "Periodontium & Os Alveolare",
    description: "Anchors the tooth into the jawbone. When a root is missing or unsalvageable, precision titanium dental implants fuse seamlessly to restore lifelong function.",
    relatedTreatment: "Dental Implants & All-on-4®",
    treatmentLink: "/treatments/dental-implants",
    icon: <Sparkles className="w-4 h-4 text-electric" />,
  },
];

export const ToothAnatomyAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeLayer, setActiveLayer] = useState<LayerInfo>(anatomyLayers[0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const paths = svgRef.current?.querySelectorAll<SVGPathElement>('.draw-path');
      if (!paths || paths.length === 0) return;

      paths.forEach((path) => {
        const length = path.getTotalLength ? path.getTotalLength() : 300;
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(paths, { strokeDashoffset: 0 });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="my-16 p-6 sm:p-10 rounded-2xl bg-paper-100 border border-paper-300 shadow-sm relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Interactive SVG Drawing */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-4 bg-paper-200/60 rounded-xl border border-paper-300/80">
          <div className="text-center mb-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-ink-600 block">
              Architectural Micro-Section
            </span>
            <span className="font-serif text-lg text-ink-950 font-medium">
              Human Tooth Micro-Anatomy
            </span>
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 400 480"
            className="w-full max-w-[320px] h-auto drop-shadow-sm select-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Gumline reference */}
            <path
              className="draw-path"
              d="M 20 200 C 90 220, 140 180, 200 200 C 260 220, 310 180, 380 200"
              stroke="#D6CFC0"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <text x="30" y="190" fill="#8A867E" fontSize="10" fontFamily="monospace">
              GINGIVAL MARGIN
            </text>

            {/* Outer Enamel Contour */}
            <path
              className="draw-path cursor-pointer"
              onClick={() => setActiveLayer(anatomyLayers[0])}
              d="M 120 200 C 100 130, 110 50, 160 30 C 180 22, 220 22, 240 30 C 290 50, 300 130, 280 200 C 275 250, 290 380, 260 440 C 245 470, 230 450, 220 380 C 215 340, 205 280, 200 280 C 195 280, 185 340, 180 380 C 170 450, 155 470, 140 440 C 110 380, 125 250, 120 200 Z"
              stroke={activeLayer.id === 'enamel' ? '#0038FF' : '#151515'}
              strokeWidth={activeLayer.id === 'enamel' ? '3.5' : '2.2'}
              fill={activeLayer.id === 'enamel' ? 'rgba(0, 56, 255, 0.05)' : 'none'}
              strokeLinejoin="round"
            />

            {/* Dentin Layer */}
            <path
              className="draw-path cursor-pointer"
              onClick={() => setActiveLayer(anatomyLayers[1])}
              d="M 140 190 C 125 140, 130 75, 170 60 C 185 54, 215 54, 230 60 C 270 75, 275 140, 260 190 C 255 240, 265 350, 245 400 C 235 420, 225 410, 218 360 C 212 320, 205 260, 200 260 C 195 260, 188 320, 182 360 C 175 410, 165 420, 155 400 C 135 350, 145 240, 140 190 Z"
              stroke={activeLayer.id === 'dentin' ? '#0038FF' : '#5A5852'}
              strokeWidth={activeLayer.id === 'dentin' ? '3' : '1.8'}
              fill={activeLayer.id === 'dentin' ? 'rgba(0, 56, 255, 0.06)' : 'none'}
            />

            {/* Pulp Chamber & Root Canals */}
            <path
              className="draw-path cursor-pointer"
              onClick={() => setActiveLayer(anatomyLayers[2])}
              d="M 180 140 C 170 120, 180 95, 200 95 C 220 95, 230 120, 220 140 C 218 170, 230 250, 235 370 C 235 390, 228 390, 225 360 C 220 310, 210 240, 200 240 C 190 240, 180 310, 175 360 C 172 390, 165 390, 165 370 C 170 250, 182 170, 180 140 Z"
              stroke={activeLayer.id === 'pulp' ? '#0038FF' : '#0038FF'}
              strokeWidth={activeLayer.id === 'pulp' ? '3' : '1.8'}
              fill={activeLayer.id === 'pulp' ? 'rgba(0, 56, 255, 0.15)' : 'rgba(0, 56, 255, 0.05)'}
            />

            {/* Bone Trabeculae indication */}
            <path
              className="draw-path cursor-pointer"
              onClick={() => setActiveLayer(anatomyLayers[3])}
              d="M 60 270 Q 110 320, 110 440 M 340 270 Q 290 320, 290 440"
              stroke={activeLayer.id === 'implant' ? '#0038FF' : '#8A867E'}
              strokeWidth={activeLayer.id === 'implant' ? '2.5' : '1.5'}
              strokeDasharray="6 4"
            />

            {/* Pointer Callouts */}
            <circle cx="200" cy="45" r="4" fill="#0038FF" />
            <circle cx="200" cy="115" r="4" fill="#0038FF" />
            <circle cx="230" cy="360" r="4" fill="#0038FF" />
          </svg>

          <p className="text-[11px] text-ink-600 font-mono mt-3 text-center">
            Click any anatomical layer above to view related restorative treatments.
          </p>
        </div>

        {/* Right Detail Card */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-electric uppercase tracking-widest">
              {activeLayer.icon}
              <span>{activeLayer.latin}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-ink-950 font-normal">
              {activeLayer.name}
            </h3>
            <p className="text-sm sm:text-base text-ink-600 font-sans leading-relaxed font-light">
              {activeLayer.description}
            </p>
          </div>

          {/* Interactive layer selector tabs */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            {anatomyLayers.map((layer) => (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer)}
                className={`p-3 text-left rounded-lg border text-xs font-sans transition-all duration-200 ${
                  activeLayer.id === layer.id
                    ? 'bg-paper-200 border-electric text-ink-950 font-medium shadow-sm'
                    : 'bg-paper-100 border-paper-300 text-ink-800 hover:border-ink-400'
                }`}
              >
                <div className="flex items-center gap-1.5 font-medium">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      activeLayer.id === layer.id ? 'bg-electric' : 'bg-ink-300'
                    }`}
                  />
                  <span>{layer.name}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Associated treatment banner */}
          <div className="p-4 rounded-xl bg-electric-light/60 border border-electric/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-electric-dark font-medium block">
                Practice Solution
              </span>
              <span className="text-sm font-serif font-medium text-ink-950">
                {activeLayer.relatedTreatment}
              </span>
            </div>
            <a
              href={activeLayer.treatmentLink}
              className="text-xs font-sans font-medium text-electric hover:text-electric-dark underline underline-offset-4 flex items-center gap-1 shrink-0"
            >
              <span>Explore Procedure</span>
              <span>&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
