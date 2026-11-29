import React, { useState } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SectionHeading } from '../components/common/SectionHeading';
import { feesData, feeCategories } from '../data/fees';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { CTASection } from '../components/common/CTASection';
import { Button } from '../components/common/Button';
import { Calculator, Search } from 'lucide-react';

export const TreatmentFees: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [financeAmount, setFinanceAmount] = useState<number>(2500);
  const [financeTerm, setFinanceTerm] = useState<number>(12); // months

  const filteredFees = feesData.filter((item) => {
    const matchesCat = selectedCat === 'all' || item.category === selectedCat;
    const matchesSearch =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const monthlyRepayment = (financeAmount / financeTerm).toFixed(2);

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Treatment Fees & Finance' }]} />

        {/* Hero Header */}
        <div className="py-10 sm:py-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>Price Transparency</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl text-ink-950 font-semibold tracking-tight leading-[1.05]">
            Treatment <span className="font-notch text-electric">Fees &amp; Finance</span>
          </h1>

          <div className="w-28 mx-auto my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-4 text-sm sm:text-base text-ink-600 font-sans font-normal leading-relaxed max-w-xl mx-auto">
            Clear, itemized price schedule with zero surprise costs. All treatment quotes are confirmed in writing with 0% interest-free plans available.
          </p>

          {/* Quick Stats */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
            <div className="p-3.5 rounded-xl bg-paper-100 border border-paper-300">
              <span className="text-[10px] font-mono uppercase text-ink-400 block">New Patient Exam</span>
              <span className="font-heading text-xl text-ink-950 font-semibold">£65</span>
              <p className="text-[11px] text-ink-600 font-light mt-0.5">Includes digital X-rays</p>
            </div>
            <div className="p-3.5 rounded-xl bg-paper-100 border border-paper-300">
              <span className="text-[10px] font-mono uppercase text-ink-400 block">Airflow® Clean</span>
              <span className="font-heading text-xl text-ink-950 font-semibold">From £20</span>
              <p className="text-[11px] text-ink-600 font-light mt-0.5">Warm-water stain lift</p>
            </div>
            <div className="p-3.5 rounded-xl bg-paper-100 border border-paper-300">
              <span className="text-[10px] font-mono uppercase text-ink-400 block">Emergency Visit</span>
              <span className="font-heading text-xl font-notch text-electric font-bold">From £50</span>
              <p className="text-[11px] text-ink-600 font-light mt-0.5">Same-day triage</p>
            </div>
            <div className="p-3.5 rounded-xl bg-paper-100 border border-paper-300">
              <span className="text-[10px] font-mono uppercase text-ink-400 block">0% Finance</span>
              <span className="font-heading text-xl text-ink-950 font-semibold">0% APR</span>
              <p className="text-[11px] text-ink-600 font-light mt-0.5">Spread over 12 months</p>
            </div>
          </div>
        </div>

        {/* Filter & Search */}
        <div className="my-8 space-y-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search treatments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-full bg-paper-100 border border-paper-300 text-xs text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-electric"
              />
            </div>
            <div className="text-[11px] font-mono text-ink-500">
              {filteredFees.length} fee items listed
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
            {feeCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-sans whitespace-nowrap transition-all uppercase tracking-wider ${
                  selectedCat === cat.id
                    ? 'bg-ink-950 text-white font-medium'
                    : 'bg-paper-200 text-ink-800 hover:bg-paper-300 border border-paper-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Fee Rows */}
        <div className="space-y-2.5 mb-14">
          {filteredFees.map((fee) => (
            <div
              key={fee.id}
              className={`p-4 rounded-xl bg-paper-100 border transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                fee.highlight
                  ? 'border-electric/50 bg-paper-50 shadow-sm'
                  : 'border-paper-300 hover:border-ink-400'
              }`}
            >
              <div className="space-y-0.5 max-w-xl">
                <div className="flex items-center gap-2">
                  <h3 className="font-heading text-base text-ink-950 font-medium">
                    {fee.title}
                  </h3>
                  {fee.highlight && (
                    <span className="px-1.5 py-0.2 rounded-full bg-electric-light text-electric text-[9px] font-mono uppercase tracking-wider font-semibold">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-xs text-ink-600 font-sans font-normal leading-relaxed">
                  {fee.description}
                </p>
              </div>

              <div className="flex items-center sm:flex-col items-end gap-0.5 shrink-0 self-end sm:self-center">
                <span className="font-heading text-lg sm:text-xl font-notch text-ink-950 font-semibold whitespace-nowrap">
                  {fee.price}
                </span>
                <a
                  href="/contact"
                  className="text-[10px] font-sans font-medium text-electric hover:underline whitespace-nowrap"
                >
                  Book Slot &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 0% Finance Calculator */}
        <div className="my-12 p-6 sm:p-8 rounded-2xl bg-paper-200 border border-paper-300">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-electric font-semibold">
              <Calculator className="w-4 h-4" />
              <span>0% Finance Calculator</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center bg-paper-100 p-5 rounded-xl border border-paper-300">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span>Treatment Amount:</span>
                    <span className="font-heading font-bold text-ink-950">£{financeAmount}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="10000"
                    step="100"
                    value={financeAmount}
                    onChange={(e) => setFinanceAmount(Number(e.target.value))}
                    className="w-full accent-electric cursor-pointer"
                  />
                </div>

                <div>
                  <span className="text-xs font-mono text-ink-600 block mb-1.5">
                    Term (0% Interest):
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[6, 10, 12].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setFinanceTerm(term)}
                        className={`py-1.5 rounded-lg text-xs font-mono text-center border transition-all ${
                          financeTerm === term
                            ? 'bg-ink-950 text-white font-semibold border-ink-950'
                            : 'bg-paper-50 border-paper-300 text-ink-800'
                        }`}
                      >
                        {term}m
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-paper-200 border border-paper-300 text-center space-y-2">
                <span className="text-[10px] font-mono uppercase text-ink-600 block">
                  Monthly Payment
                </span>
                <div className="font-heading text-3xl font-bold font-notch text-electric">
                  £{monthlyRepayment}
                  <span className="text-[11px] font-sans text-ink-600 block mt-0.5 font-normal">
                    for {financeTerm} months (0% APR)
                  </span>
                </div>
                <div className="pt-1">
                  <Button href="/contact" variant="primary" size="sm" className="w-full text-xs">
                    Apply with Your Visit
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
};
