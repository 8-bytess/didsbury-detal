import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { treatmentsData, treatmentCategories, Treatment } from '../../data/treatments';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';

interface TreatmentGridProps {
  initialCategory?: string;
  limit?: number;
  showFilters?: boolean;
}

export const TreatmentGrid: React.FC<TreatmentGridProps> = ({
  initialCategory = 'all',
  limit,
  showFilters = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  const filteredTreatments = treatmentsData.filter((treatment) => {
    if (selectedCategory === 'all') return true;
    return treatment.category === selectedCategory;
  });

  const displayedTreatments = limit ? filteredTreatments.slice(0, limit) : filteredTreatments;

  return (
    <section className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Treatments"
          title={
            <span>
              Clinical <span className="italic font-serif">Portfolio</span>
            </span>
          }
          description="Gentle emergency care, smile design, and advanced dental implants under one roof."
          hasSquiggle={true}
        />

        {/* Category Pills */}
        {showFilters && (
          <div className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {treatmentCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sans whitespace-nowrap transition-all uppercase tracking-wider ${
                  selectedCategory === cat.id
                    ? 'bg-ink-950 text-white font-medium'
                    : 'bg-paper-200 text-ink-800 hover:bg-paper-300 border border-paper-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Treatment Cards Grid - Zero prices shown here */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedTreatments.map((treatment) => (
            <article
              key={treatment.id}
              className="group flex flex-col justify-between p-5 rounded-2xl bg-paper-100 border border-paper-300 hover:border-electric transition-all duration-300 hover:shadow-sm"
            >
              <div>
                <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-paper-200 mb-4">
                  <img
                    src={treatment.featuredImage}
                    alt={treatment.name}
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {treatment.emergencyFlag && (
                    <div className="absolute top-2.5 right-2.5 bg-electric text-white px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider rounded-full">
                      24/7 Available
                    </div>
                  )}
                </div>

                <h3 className="font-serif text-xl text-ink-950 font-normal group-hover:text-electric transition-colors mb-2">
                  {treatment.name}
                </h3>

                <p className="text-xs text-ink-600 font-sans font-light leading-relaxed line-clamp-2 mb-4">
                  {treatment.description}
                </p>
              </div>

              <div className="pt-3 border-t border-paper-200 flex items-center justify-between">
                <a
                  href={`/treatments/${treatment.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-medium uppercase tracking-wider text-ink-950 group-hover:text-electric transition-colors"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>

                <a
                  href="/fees"
                  className="text-[11px] font-mono text-ink-500 hover:text-electric transition-colors"
                >
                  View Fees &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>

        {limit && (
          <div className="mt-10 text-center">
            <Button
              href="/treatments"
              variant="outline"
              size="md"
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              View All Treatments
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
