import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { siteConfig } from '../data/site';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Privacy Policy & Clinical Data Protection' }]} />

        <div className="py-8 sm:py-12">
          <h1 className="font-serif text-3xl sm:text-5xl text-ink-950 font-normal tracking-tight">
            Privacy Policy &amp; Data Governance
          </h1>

          <div className="w-24 my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-4 text-xs font-mono text-ink-600">
            Last Updated: January 2026 &bull; Didsbury Dental Practice Data Compliance
          </p>
        </div>

        <div className="space-y-6 text-sm text-ink-800 font-sans font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-ink-950 font-medium">1. Introduction</h2>
            <p>
              Didsbury Dental Practice (90 Barlow Moor Road, Manchester M20 2PN) is committed to protecting the privacy, confidentiality, and security of our patients&rsquo; personal and sensitive medical records. As a healthcare provider registered with the Care Quality Commission (CQC) and the Information Commissioner&rsquo;s Office (ICO), we adhere to the UK General Data Protection Regulation (UK GDPR) and Data Protection Act 2018.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-ink-950 font-medium">2. Information We Collect</h2>
            <p>
              To provide safe and effective dental care, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-ink-700">
              <li>Personal identification data: Name, date of birth, postal address, email, telephone number.</li>
              <li>Medical &amp; dental histories: Current medications, systemic health conditions, allergies, dental radiographs, optical scans, and clinical photographs.</li>
              <li>Billing &amp; appointment details: Payment transaction histories, payment plan records, and clinical appointment logs.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-ink-950 font-medium">3. How We Use Clinical Data</h2>
            <p>
              Your data is utilized solely for:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-ink-700">
              <li>Delivering bespoke dental treatment and emergency triage.</li>
              <li>Communicating appointment confirmations, recall notices, and post-operative follow-up care.</li>
              <li>Liaising with specialist dental laboratories and referring specialists with your explicit consent.</li>
              <li>Fulfilling legal and clinical audit obligations mandated by the General Dental Council (GDC).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-ink-950 font-medium">4. Contacting Our Data Protection Officer</h2>
            <p>
              If you have any questions or wish to request copies of your dental records under a Subject Access Request, please write to our Practice Manager at:
            </p>
            <div className="p-4 rounded-xl bg-paper-200 text-xs font-mono text-ink-950">
              Didsbury Dental Practice, 90 Barlow Moor Road, Manchester M20 2PN
              <br />
              Email: {siteConfig.contact.email} &bull; Tel: {siteConfig.contact.phoneFormatted}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
