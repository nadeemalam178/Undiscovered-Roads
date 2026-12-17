import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT } from '../data/siteData';
import { MithilaBorder, MithilaCornerAccent, MithilaLotusMark } from './MithilaArt';

const ROUTE_OPTIONS = [
  'Pinddaan at Gaya Ji (Vishnupad & Phalgu Seva)',
  'Custom Route — Built via Configurator',
  'Nalanda, Rajgir, Bodh Gaya, Barabar & Vaishali (4 Days)',
  'Valmiki Tiger Reserve & Rohtas Fort (5 Days)',
  'Varanasi & Ayodhya Sacred Circuit (4 Days)',
  'Bhubaneswar, Puri, Konark & Chilika (5 Days)',
  'Kolkata, Digha & Mandarmani Escape (4 Days)',
  'Darjeeling, North & South Sikkim (7 Days)',
  'Kathmandu, Pokhara & Muktinath Overland (7 Days)',
];

const WINDOWS = ['Jan – Mar 2027', 'Apr – Jun 2027', 'Jul – Sep 2027', 'Pitru Paksha / Oct – Dec 2027', 'Flexible'];

const SEGMENTS_OPTS = [
  'Gaya Ji Pinddaan & Family Seva',
  'Heritage & Spiritual Travellers',
  'Family / Couple Outbound Holiday',
  'School / University / Corporate Group',
];

const INQUIRY_API_ENABLED = import.meta.env.VITE_INQUIRY_API_ENABLED === 'true';

export default function PlanSection({ prefillData, onToast }) {
  const [fullName, setFullName] = useState('');
  const [contactVal, setContactVal] = useState('');
  const [routeSelect, setRouteSelect] = useState(ROUTE_OPTIONS[0]);
  const [travelMonth, setTravelMonth] = useState(WINDOWS[0]);
  const [groupSize, setGroupSize] = useState(2);
  const [travelStyle, setTravelStyle] = useState(SEGMENTS_OPTS[0]);
  const [tripNotes, setTripNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);
  const [fallbackDraft, setFallbackDraft] = useState(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState('');

  useEffect(() => {
    if (!prefillData) return;
    if (prefillData.route) {
      const match = ROUTE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(prefillData.route.toLowerCase())
      );
      setRouteSelect(match || ROUTE_OPTIONS[1]);
    }
    if (prefillData.segment) {
      const segMatch = SEGMENTS_OPTS.find((s) =>
        s.toLowerCase().includes(prefillData.segment.toLowerCase())
      );
      if (segMatch) setTravelStyle(segMatch);
    }
    if (prefillData.groupSize) setGroupSize(Math.min(50, Math.max(1, Number(prefillData.groupSize) || 1)));
    if (prefillData.notes) setTripNotes(prefillData.notes);
    setSubmitted(null);
  }, [prefillData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const contact = contactVal.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const phoneDigits = contact.replace(/\D/g, '');
    const looksLikePhone = phoneDigits.length >= 7 && phoneDigits.length <= 15;
    if (!fullName.trim() || !contact) {
      setError('Please enter your name and an email address or phone number.');
      return;
    }
    if (!looksLikeEmail && !looksLikePhone) {
      setError('Enter a valid email address or phone number.');
      return;
    }
    if (!Number.isInteger(groupSize) || groupSize < 1 || groupSize > 50) {
      setError('Travelers must be between 1 and 50.');
      return;
    }
    if (INQUIRY_API_ENABLED && !privacyConsent) {
      setError('Please agree to let the route desk use these details to respond to your inquiry.');
      return;
    }

    setError('');
    const waSummary = `Hi Undiscovered Roads! Name: ${fullName.trim()} | Contact: ${contactVal.trim()} | Route: ${routeSelect} | Window: ${travelMonth} | Travelers: ${groupSize} | Segment: ${travelStyle}${
      tripNotes.trim() ? ' | Notes: ' + tripNotes.trim() : ''
    }`;
    const emailSubject = `Trip inquiry: ${routeSelect}`;
    const draft = {
      waHref: `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(waSummary)}`,
      emailHref: `mailto:${CONTACT.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(waSummary)}`,
    };

    if (!INQUIRY_API_ENABLED) {
      setSubmitted({
        ...draft,
        delivery: 'draft',
        name: fullName.trim(),
        route: routeSelect,
        size: groupSize,
        month: travelMonth,
      });
      onToast('Inquiry draft prepared');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          contactVal,
          routeSelect,
          travelMonth,
          groupSize,
          travelStyle,
          tripNotes,
          companyWebsite,
          consent: privacyConsent,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Inquiry delivery failed.');

      setSubmitted({
        delivery: 'sent',
        name: fullName.trim(),
        route: routeSelect,
        size: groupSize,
        month: travelMonth,
        notificationSent: result.notificationSent,
        confirmationSent: result.confirmationSent,
      });
      setFallbackDraft(null);
      onToast('Inquiry recorded');
    } catch (submitError) {
      setFallbackDraft(draft);
      setError(`${submitError.message} The site could not confirm receipt. Contact the route desk before retrying, or continue with WhatsApp or email below.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setContactVal('');
    setRouteSelect(ROUTE_OPTIONS[0]);
    setTravelMonth(WINDOWS[0]);
    setGroupSize(2);
    setTravelStyle(SEGMENTS_OPTS[0]);
    setTripNotes('');
    setError('');
    setSubmitted(null);
    setFallbackDraft(null);
    setPrivacyConsent(false);
    setCompanyWebsite('');
  };

  return (
    <section id="plan" className="relative bg-paper-100">
      <MithilaBorder variant="light" compact />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500">
              <MithilaLotusMark variant="light" />
              <span>Start Planning</span>
            </div>
            <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl tracking-tight text-charcoal-950 leading-[1.03]">
              Talk directly to our <span className="italic">Patna</span> desk.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-charcoal-600 font-light leading-relaxed">
              Whether you are arranging a Gaya Ji family visit, exploring Barabar and Nalanda, or heading out to Sikkim, Odisha, or Muktinath, share your needs and ask the Patna desk for a written itinerary and itemized quote.
            </p>

            <div className="mt-8 relative p-6 sm:p-7 bg-charcoal-950 text-paper-100 mithila-frame-dark">
              <MithilaCornerAccent position="tl" variant="dark" />
              <MithilaCornerAccent position="tr" variant="dark" />
              <MithilaCornerAccent position="bl" variant="dark" />
              <MithilaCornerAccent position="br" variant="dark" />

              <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
                Direct Route Desk · {CONTACT.city}
              </p>
              <p className="mt-1.5 font-serif text-2xl text-paper-50">{CONTACT.deskLead}</p>

              <div className="mt-5 space-y-2.5 text-sm text-charcoal-200">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-charcoal-400 shrink-0" />
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs">
                    <a href={CONTACT.phones[0].href} className="hover:text-paper-50 transition-colors">
                      {CONTACT.phones[0].label}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-charcoal-400 shrink-0" />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="hover:text-paper-50 transition-colors break-all text-xs font-mono"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-paper-100/12">
                <a
                  href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
                    "Hi Undiscovered Roads, I'd like to plan a journey."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-paper-100 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative bg-white p-6 sm:p-10 mithila-frame shadow-sm">
              <MithilaCornerAccent position="tl" variant="light" />
              <MithilaCornerAccent position="tr" variant="light" />

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block font-mono text-[10px] font-medium uppercase tracking-editorial text-charcoal-500 mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 border border-charcoal-200 bg-paper-50 text-sm text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal-950 transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contactVal"
                          className="block font-mono text-[10px] font-medium uppercase tracking-editorial text-charcoal-500 mb-2"
                        >
                          Email or Phone *
                        </label>
                        <input
                          id="contactVal"
                          type="text"
                          required
                          value={contactVal}
                          onChange={(e) => setContactVal(e.target.value)}
                          placeholder="you@example.com or +91..."
                          className="w-full px-4 py-3 border border-charcoal-200 bg-paper-50 text-sm text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal-950 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="routeSelect"
                          className="block font-mono text-[10px] font-medium uppercase tracking-editorial text-charcoal-500 mb-2"
                        >
                          Choose a Trip or Seva
                        </label>
                        <select
                          id="routeSelect"
                          value={routeSelect}
                          onChange={(e) => setRouteSelect(e.target.value)}
                          className="w-full px-4 py-3 border border-charcoal-200 bg-paper-50 text-sm text-charcoal-950 focus:outline-none focus:border-charcoal-950 transition-colors"
                        >
                          {ROUTE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="travelMonth"
                          className="block font-mono text-[10px] font-medium uppercase tracking-editorial text-charcoal-500 mb-2"
                        >
                          When do you want to go?
                        </label>
                        <select
                          id="travelMonth"
                          value={travelMonth}
                          onChange={(e) => setTravelMonth(e.target.value)}
                          className="w-full px-4 py-3 border border-charcoal-200 bg-paper-50 text-sm text-charcoal-950 focus:outline-none focus:border-charcoal-950 transition-colors"
                        >
                          {WINDOWS.map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="groupSize"
                          className="block font-mono text-[10px] font-medium uppercase tracking-editorial text-charcoal-500 mb-2"
                        >
                          Travelers
                        </label>
                        <input
                          id="groupSize"
                          type="number"
                          min={1}
                          max={50}
                          value={groupSize}
                          onChange={(e) => setGroupSize(e.target.value === '' ? '' : Number(e.target.value))}
                          className="w-full px-4 py-3 border border-charcoal-200 bg-paper-50 text-sm text-charcoal-950 tabular-nums focus:outline-none focus:border-charcoal-950 transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="travelStyle"
                          className="block font-mono text-[10px] font-medium uppercase tracking-editorial text-charcoal-500 mb-2"
                        >
                          Who's travelling?
                        </label>
                        <select
                          id="travelStyle"
                          value={travelStyle}
                          onChange={(e) => setTravelStyle(e.target.value)}
                          className="w-full px-4 py-3 border border-charcoal-200 bg-paper-50 text-sm text-charcoal-950 focus:outline-none focus:border-charcoal-950 transition-colors"
                        >
                          {SEGMENTS_OPTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="tripNotes"
                        className="block font-mono text-[10px] font-medium uppercase tracking-editorial text-charcoal-500 mb-2"
                      >
                        Notes, Ritual Preferences or Custom Stops
                      </label>
                      <textarea
                        id="tripNotes"
                        rows={3}
                        value={tripNotes}
                        onChange={(e) => setTripNotes(e.target.value)}
                        placeholder="Share preferred dates, Gaya Ji Pinddaan family requirements, elder assistance, or specific stops..."
                        className="w-full px-4 py-3 border border-charcoal-200 bg-paper-50 text-sm text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal-950 resize-none transition-colors"
                      />
                    </div>

                    {INQUIRY_API_ENABLED && (
                      <label className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                        Company website
                        <input
                          type="text"
                          name="companyWebsite"
                          autoComplete="off"
                          tabIndex={-1}
                          value={companyWebsite}
                          onChange={(event) => setCompanyWebsite(event.target.value)}
                        />
                      </label>
                    )}

                    {error && (
                      <div id="inquiry-error" role="alert" className="space-y-2 text-xs font-medium text-red-700">
                        <p>{error}</p>
                        {fallbackDraft && (
                          <div className="flex flex-wrap gap-3">
                            <a href={fallbackDraft.waHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Continue with WhatsApp</a>
                            <a href={fallbackDraft.emailHref} className="underline underline-offset-2">Continue with Email</a>
                          </div>
                        )}
                      </div>
                    )}

                    {INQUIRY_API_ENABLED ? (
                      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal-600">
                        <input
                          type="checkbox"
                          checked={privacyConsent}
                          onChange={(event) => setPrivacyConsent(event.target.checked)}
                          className="mt-0.5 accent-charcoal-950"
                        />
                        <span>
                          I agree that these details may be stored in Supabase and used by the route desk to respond.
                          Email notifications are handled by Resend. Please do not include sensitive personal information.
                        </span>
                      </label>
                    ) : (
                      <p className="text-xs text-charcoal-500 leading-relaxed">
                        This prepares a message; it is not sent or saved by this website. Choose WhatsApp or email
                        after preparing it and press Send in that app to contact our desk. No booking or payment is made here.
                      </p>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-full bg-charcoal-950 text-paper-50 text-sm font-semibold hover:bg-charcoal-800 transition-colors flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? 'Sending Inquiry…' : INQUIRY_API_ENABLED ? 'Send My Inquiry' : 'Prepare My Inquiry'}
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    aria-live="polite"
                    className="text-center py-8"
                  >
                    <div className="w-12 h-12 rounded-full bg-charcoal-950 text-paper-50 flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="mt-4 font-serif text-3xl text-charcoal-950">
                      Your Inquiry Is Ready
                    </h3>
                    <p className="mt-2.5 text-sm text-charcoal-600 max-w-md mx-auto leading-relaxed">
                      {submitted.delivery === 'sent' ? (
                        <>
                          Thank you, {submitted.name}. Your inquiry for “{submitted.route}” ({submitted.size} traveler
                          {submitted.size > 1 ? 's' : ''}, {submitted.month}) has been recorded.
                          {submitted.notificationSent
                            ? ' The Patna Route Desk has been notified.'
                            : ' The inquiry is recorded, but the desk email alert could not be sent; please contact the desk directly if you need a prompt response.'}
                          {submitted.confirmationSent ? ' A confirmation was sent to your email.' : ''} This is not a booking confirmation.
                        </>
                      ) : (
                        <>
                          Thank you, {submitted.name}. Your request for “{submitted.route}” ({submitted.size} traveler
                          {submitted.size > 1 ? 's' : ''}, {submitted.month}) is ready. Choose where to send it; the
                          inquiry only reaches our Patna Route Desk after you press Send in the selected app. This is
                          not a booking confirmation.
                        </>
                      )}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      {submitted.delivery === 'draft' && (
                        <>
                          <a
                            href={submitted.waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-5 py-2.5 rounded-full bg-charcoal-950 text-paper-50 text-xs font-semibold hover:bg-charcoal-800 transition-colors inline-flex items-center gap-1.5"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Continue with WhatsApp
                          </a>
                          <a
                            href={submitted.emailHref}
                            className="px-5 py-2.5 rounded-full border border-charcoal-300 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors inline-flex items-center gap-1.5"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            Continue with Email
                          </a>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-2.5 rounded-full border border-charcoal-300 text-xs font-semibold text-charcoal-950 hover:bg-paper-200 transition-colors"
                      >
                        New Inquiry
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
