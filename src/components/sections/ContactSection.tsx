import React, { useState } from 'react';
import { PhoneCall, Mail, MapPin, Clock, Calendar, CheckCircle, Send, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteConfig } from '../../data/site';
import { treatmentsData } from '../../data/treatments';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';

interface ContactSectionProps {
  initialEmergency?: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialEmergency = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: 'general',
    isEmergency: initialEmergency,
    preferredTime: 'morning',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#0038FF', '#151515', '#FAF8F5'],
        });
      } catch (err) {
        // ignore
      }
    }, 600);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Direct Access & Triage"
          title={
            <span>
              Arrange a Consultation or <span className="italic font-serif">Urgent Visit</span>
            </span>
          }
          description="Speak with our clinical reception team, request a routine appointment, or access immediate out-of-hours emergency care."
          hasSquiggle={true}
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info & Location Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Urgent Phone Banner */}
            <div className="p-6 rounded-2xl bg-electric text-white shadow-lg space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/90">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                <span>24/7 Emergency Telephone</span>
              </div>
              <h3 className="font-serif text-3xl font-medium tracking-tight">
                0161 445 0005
              </h3>
              <p className="text-xs text-white/80 font-light leading-relaxed">
                Emergency triage line operating day and night, 365 days a year. Call immediately for severe toothache, swelling, trauma, or bleeding.
              </p>
              <div className="pt-2">
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-ink-950 text-xs font-sans font-medium uppercase tracking-wider hover:bg-paper-100 transition-colors shadow-sm"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-electric" />
                  <span>Call Clinician Now</span>
                </a>
              </div>
            </div>

            {/* Practice Details Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-paper-100 border border-paper-300 space-y-5">
              <div className="space-y-4 text-xs font-sans text-ink-800">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-electric shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base text-ink-950 font-normal">
                      Didsbury Dental Practice
                    </h4>
                    <p className="text-ink-600 mt-0.5">
                      90 Barlow Moor Road, Didsbury, Manchester M20 2PN
                    </p>
                    <p className="text-[11px] text-ink-400 mt-1 font-mono">
                      Dedicated free patient parking directly on-site.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-paper-200">
                  <Clock className="w-5 h-5 text-electric shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base text-ink-950 font-normal">
                      Surgery Opening Times
                    </h4>
                    <p className="text-ink-600 mt-0.5">
                      Monday to Sunday: 08:00 to 23:30
                    </p>
                    <p className="text-electric text-[11px] font-mono mt-0.5 font-medium">
                      Out-of-Hours Emergency Clinic: After 6:00 PM Every Evening
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-paper-200">
                  <Mail className="w-5 h-5 text-electric shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base text-ink-950 font-normal">
                      Email Enquiries
                    </h4>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-ink-600 hover:text-electric transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Preview */}
            <div className="rounded-2xl overflow-hidden border border-paper-300 aspect-[16/9] relative bg-paper-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9510.582634158287!2d-2.242224!3d53.421163!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bb265b39471d1%3A0x8cea46c710e8423f!2sDidsbury%20Dental%20Practice!5e0!3m2!1sen!2sus!4v1795967473021!5m2!1sen!2sus"
                loading="lazy"
                title="Didsbury Dental Practice Location Map"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"></iframe>
            </div>
          </div>

          {/* Right Appointment Request Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 rounded-3xl bg-paper-100 border border-paper-300 shadow-sm relative">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-electric-light text-electric flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl text-ink-950 font-medium">
                  Appointment Request Received
                </h3>
                <p className="text-sm text-ink-600 max-w-md mx-auto font-light leading-relaxed">
                  Thank you, <span className="font-medium text-ink-950">{formData.name}</span>. Our clinical reception team will telephone you at <span className="font-mono text-ink-950">{formData.phone}</span> shortly to confirm your booking and clinical requirements.
                </p>
                {formData.isEmergency && (
                  <div className="p-4 rounded-xl bg-electric-light border border-electric/30 text-xs text-electric-dark font-medium max-w-md mx-auto">
                    ⚠️ Since you marked this as an urgent emergency, you may also call us immediately on <span className="font-mono font-bold">0161 445 0005</span> for instant triage.
                  </div>
                )}
                <div className="pt-4">
                  <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                    Submit Another Request
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-ink-950 font-normal">
                    Request an Appointment
                  </h3>
                  <p className="text-xs text-ink-600 mt-1 font-light">
                    Complete the form below and our team will contact you to confirm a convenient slot.
                  </p>
                </div>

                {/* Emergency Flag Checkbox */}
                <div className="p-4 rounded-xl bg-paper-200 border border-paper-300 flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="isEmergency"
                    checked={formData.isEmergency}
                    onChange={(e) => setFormData({ ...formData, isEmergency: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded border-paper-300 text-electric focus:ring-electric"
                  />
                  <label htmlFor="isEmergency" className="text-xs text-ink-950 font-medium cursor-pointer">
                    <span className="text-electric font-semibold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>This is an urgent dental emergency</span>
                    </span>
                    <span className="block text-[11px] text-ink-600 font-light mt-0.5">
                      Check this box if you have acute pain, bleeding, or facial swelling for prioritized same-day triage.
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ink-800 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full px-4 py-3 rounded-xl bg-paper-50 border border-paper-300 text-sm text-ink-950 focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ink-800 mb-1.5">
                      Telephone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 07123 456789"
                      className="w-full px-4 py-3 rounded-xl bg-paper-50 border border-paper-300 text-sm text-ink-950 focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ink-800 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="eleanor@example.co.uk"
                      className="w-full px-4 py-3 rounded-xl bg-paper-50 border border-paper-300 text-sm text-ink-950 focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ink-800 mb-1.5">
                      Treatment of Interest
                    </label>
                    <select
                      value={formData.treatment}
                      onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-paper-50 border border-paper-300 text-sm text-ink-950 focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition-colors"
                    >
                      <option value="emergency">Emergency Dental Triage</option>
                      <option value="exam">New Patient Examination (£65)</option>
                      <option value="implants">Dental Implants &amp; All-on-4</option>
                      <option value="invisalign">Invisalign &amp; Teeth Straightening</option>
                      <option value="whitening">Enlighten® / ZOOM! Whitening</option>
                      <option value="veneers">Porcelain Veneers</option>
                      <option value="hygiene">Airflow® Dental Hygiene</option>
                      <option value="root-canal">Root Canal Therapy</option>
                      <option value="sedation">Sedation for Nervous Patients</option>
                      <option value="general">General Checkup / Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-ink-800 mb-1.5">
                    Preferred Time of Day
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'morning', label: 'Morning (8am - 12pm)' },
                      { id: 'afternoon', label: 'Afternoon (12pm - 5pm)' },
                      { id: 'evening', label: 'Evening (5pm - 11pm)' },
                    ].map((time) => (
                      <button
                        type="button"
                        key={time.id}
                        onClick={() => setFormData({ ...formData, preferredTime: time.id })}
                        className={`p-2.5 rounded-lg border text-xs font-sans text-center transition-colors ${formData.preferredTime === time.id
                          ? 'bg-ink-950 text-white font-medium border-ink-950'
                          : 'bg-paper-50 border-paper-300 text-ink-800 hover:border-ink-400'
                          }`}
                      >
                        {time.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-ink-800 mb-1.5">
                    Notes or Specific Symptoms
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Tell us about any specific tooth discomfort, cosmetic goals, or if you feel nervous..."
                    className="w-full px-4 py-3 rounded-xl bg-paper-50 border border-paper-300 text-sm text-ink-950 focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={submitting}
                    icon={<Send className="w-4 h-4" />}
                  >
                    {submitting ? 'Submitting Request...' : 'Send Booking Request'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
