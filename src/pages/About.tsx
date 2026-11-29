import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SectionHeading } from '../components/common/SectionHeading';
import { teamData } from '../data/team';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { CTASection } from '../components/common/CTASection';
import { Sparkles, Heart, Shield, Clock } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'About Us' }]} />

        {/* Hero Header */}
        <div className="py-10 sm:py-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>Our Philosophy</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl text-ink-950 font-semibold tracking-tight leading-[1.05]">
            Dentistry in <span className="font-notch text-electric">Southern Manchester</span>
          </h1>

          <div className="w-24 mx-auto my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-4 text-sm sm:text-base text-ink-600 font-sans font-normal max-w-xl mx-auto leading-relaxed">
            Situated in leafy Didsbury at 90 Barlow Moor Road. Combining hospital-grade precision with the serenity of a boutique sanctuary.
          </p>
        </div>

        {/* Narrative & Photo */}
        <div className="my-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4 text-ink-800 font-sans text-sm font-normal leading-relaxed">
            <h2 className="font-heading text-2xl sm:text-3xl text-ink-950 font-medium">
              State-of-the-Art Facilities
            </h2>
            <p>
              Didsbury Dental is regarded as one of Manchester&rsquo;s premier dental facilities. Our experienced team offers 24-hour emergency care, dental implants, teeth whitening, orthodontics, and restorative surgery under one roof.
            </p>
            <p>
              Equipped with modern 3D scanners, intraoral cameras, and dental lasers, we deliver patient comfort like no other clinic.
            </p>
            <blockquote className="p-4 rounded-xl bg-paper-200 border-l-4 border-electric text-ink-950 font-heading text-sm font-medium">
              &ldquo;Reinventing the dental experience whilst offering the best clinical service possible.&rdquo;
            </blockquote>
            <p className="text-xs text-ink-600">
              Languages spoken: English, German, French, Polish, Hindi, Urdu, &amp; Punjabi.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-paper-300 aspect-[4/3] bg-paper-200 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80"
                alt="Didsbury surgery interior"
                draggable={false}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4 Pillars */}
        <div className="my-12 pt-8 border-t border-paper-300">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-paper-100 border border-paper-300 space-y-2">
              <Sparkles className="w-5 h-5 text-electric" />
              <h3 className="font-heading text-base text-ink-950 font-medium">Modern Technology</h3>
              <p className="text-xs text-ink-600 font-normal leading-relaxed">
                3D imaging, digital impressions, and precision dental lasers.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-paper-100 border border-paper-300 space-y-2">
              <Clock className="w-5 h-5 text-electric" />
              <h3 className="font-heading text-base text-ink-950 font-medium">Fast &amp; Effective</h3>
              <p className="text-xs text-ink-600 font-normal leading-relaxed">
                24/7 urgent care and guaranteed same-day emergency appointments.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-paper-100 border border-paper-300 space-y-2">
              <Shield className="w-5 h-5 text-electric" />
              <h3 className="font-heading text-base text-ink-950 font-medium">Transparent Fees</h3>
              <p className="text-xs text-ink-600 font-normal leading-relaxed">
                Competitive pricing, clear quotes in writing, and 0% payment plans.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-paper-100 border border-paper-300 space-y-2">
              <Heart className="w-5 h-5 text-electric" />
              <h3 className="font-heading text-base text-ink-950 font-medium">Gentle Care</h3>
              <p className="text-xs text-ink-600 font-normal leading-relaxed">
                Empathetic team and IV conscious sedation for nervous patients.
              </p>
            </div>
          </div>
        </div>

        {/* Team bios with rock-solid image loading */}
        <div className="my-12 pt-8 border-t border-paper-300">
          <SectionHeading
            badge="Leadership"
            title={
              <span>
                Our <span className="font-notch text-electric">Surgeons</span>
              </span>
            }
            description="Experienced dental practitioners committed to clinical excellence."
            hasSquiggle={true}
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamData.map((member) => (
              <article
                key={member.id}
                className="p-6 rounded-2xl bg-paper-100 border border-paper-300 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-4 pb-4 border-b border-paper-200">
                    <img
                      src={member.image}
                      alt={member.name}
                      draggable={false}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-16 h-16 rounded-xl object-cover border border-paper-300 shrink-0 bg-paper-200"
                    />
                    <div>
                      <h3 className="font-heading text-lg text-ink-950 font-medium">{member.name}</h3>
                      <p className="text-[11px] font-notch text-electric font-semibold">{member.role}</p>
                      <p className="text-[11px] text-ink-600">{member.credentials}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-ink-700 font-sans leading-relaxed font-normal">
                    {member.bio}
                  </p>
                </div>
                <div className="pt-2 border-t border-paper-200">
                  <blockquote className="font-sans text-xs italic text-ink-600">
                    &ldquo;{member.quote}&rdquo;
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
};
