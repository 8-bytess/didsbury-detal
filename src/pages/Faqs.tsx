import React, { useState } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SectionHeading } from '../components/common/SectionHeading';
import { faqsData, FAQItem } from '../data/faqs';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { CTASection } from '../components/common/CTASection';
import { ChevronDown, HelpCircle, PhoneCall, Mail } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Button } from '../components/common/Button';

export const Faqs: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'registration', label: 'Registration & NHS' },
    { id: 'pricing', label: 'Pricing & Finance' },
    { id: 'emergency', label: 'Emergency 24/7' },
    { id: 'phobia', label: 'Nervous Patients' },
    { id: 'treatments', label: 'Treatments' },
  ];

  const filteredFaqs = faqsData.filter((faq) => {
    if (selectedCategory === 'all') return true;
    return faq.category === selectedCategory;
  });

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Frequently Asked Questions' }]} />

        {/* Hero Header */}
        <div className="py-12 sm:py-16 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide-editorial font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>Patient Guidance &amp; Insights</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-ink-950 font-normal tracking-tight leading-[1.05]">
            Private Dental Care <span className="italic">Questions &amp; Answers</span>
          </h1>

          <div className="w-32 mx-auto my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-6 text-lg sm:text-xl text-ink-600 font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about our private care standards, emergency protocols, fees, finance, and compassionate phobia care.
          </p>
        </div>

        {/* Category Pills */}
        <div className="my-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-sans whitespace-nowrap transition-all uppercase tracking-wider ${
                selectedCategory === cat.id
                  ? 'bg-ink-950 text-white font-medium shadow-sm'
                  : 'bg-paper-200 text-ink-800 hover:bg-paper-300 border border-paper-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="max-w-4xl mx-auto space-y-4 my-12">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-paper-100 border border-paper-300 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-paper-200/50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl sm:text-2xl text-ink-950 font-normal">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border border-paper-300 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-electric text-white border-electric' : 'text-ink-600'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-paper-200/80 animate-in fade-in-50 duration-200">
                    <p className="text-sm sm:text-base text-ink-700 font-sans leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Need more help card */}
        <div className="max-w-3xl mx-auto my-16 p-8 rounded-3xl bg-paper-200 border border-paper-300 text-center space-y-4">
          <HelpCircle className="w-10 h-10 text-electric mx-auto" />
          <h3 className="font-serif text-2xl sm:text-3xl text-ink-950 font-normal">
            Have a Specific Clinical Question?
          </h3>
          <p className="text-sm text-ink-600 font-light max-w-md mx-auto">
            Our friendly dental reception team and clinical nurses are happy to provide personal guidance over the phone or by email.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              href={`tel:${siteConfig.contact.phone}`}
              variant="primary"
              size="sm"
              icon={<PhoneCall className="w-4 h-4" />}
            >
              Call Us: 0161 445 0005
            </Button>
            <Button
              href={`mailto:${siteConfig.contact.email}`}
              variant="outline"
              size="sm"
              icon={<Mail className="w-4 h-4" />}
            >
              Send an Email
            </Button>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
};
