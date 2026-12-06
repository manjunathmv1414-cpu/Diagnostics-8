import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Expand,
  MessageSquarePlus,
  Phone,
  X,
} from 'lucide-react';
import { Link } from '../context/RouterContext';
import {
  CENTRE_CONTACT,
  DEPARTMENTS,
  DOCTORS,
  FACILITY_GALLERY,
  HOMEPAGE_FAQS,
  IMAGES,
  PATIENT_CARE_PILLARS,
  PATIENT_EXPERIENCE_STANDARDS,
} from '../data/diagnosticsData';
import { CircularScanMotif, ResilientImage } from './DiagnosticGraphics';

export const HomeSectionsLower: React.FC = () => {
  const [activeDeptIdx, setActiveDeptIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackService, setFeedbackService] = useState('Blood Labs');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackError, setFeedbackError] = useState('');

  const activeDept = DEPARTMENTS[activeDeptIdx];

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackName.trim() || feedbackMessage.trim().length < 12) {
      setFeedbackError('Please enter your name and a brief reflection (at least 12 characters).');
      return;
    }
    setFeedbackError('');
    setFeedbackSubmitted(true);
  };

  return (
    <>
      {/* SECTION 8: DEPARTMENTS & SPECIALITIES — ASYMMETRIC EDITORIAL */}
      <section className="py-16 lg:py-24 bg-[#EEF0F7]/75 border-y border-[#777DA7]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#777DA7] mb-2">Medical Expertise</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
                Departments &amp; Specialities
              </h2>
            </div>
            <Link
              to="/departments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7D1238] hover:text-[#B63154] transition-colors"
            >
              <span>View All Departments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Supporting Department Selector */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-2">
              {DEPARTMENTS.map((dept, idx) => {
                const selected = idx === activeDeptIdx;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setActiveDeptIdx(idx)}
                    className={`w-full text-left px-5 py-4 rounded-2xl transition-all cursor-pointer border ${
                      selected
                        ? 'bg-[#7D1238] text-white border-[#7D1238]'
                        : 'bg-white/85 text-[#1D1519] border-[#777DA7]/15 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-bold text-base">{dept.name}</span>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          selected ? 'text-[#C6ECAE] translate-x-0.5' : 'text-[#777DA7]'
                        }`}
                      />
                    </div>
                    <p
                      className={`text-xs mt-1 ${
                        selected ? 'text-white/80' : 'text-[#5C4E55]'
                      }`}
                    >
                      {dept.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Central Visual + Editorial Department Focus */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-[#777DA7]/20 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-6 relative min-h-[260px]">
                <ResilientImage
                  src={activeDept.image}
                  alt={activeDept.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={activeDept.name}
                />
              </div>

              <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#777DA7]">{activeDept.subtitle}</p>
                  <h3 className="text-2xl font-bold text-[#7D1238] mt-2 leading-tight">
                    {activeDept.name}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-[#4E4148] leading-relaxed">
                    {activeDept.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#7D1238]/10">
                    <p className="text-xs font-semibold text-[#7D1238] mb-3">
                      Diagnostic Support
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#3C2D34]">
                      {activeDept.diagnosticSupport.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#94C9A9] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#7D1238]/10 flex flex-wrap items-center gap-4">
                  <Link
                    to={activeDept.relatedServicePath}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{activeDept.relatedServiceLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/departments"
                    className="text-xs font-semibold text-[#7D1238] hover:text-[#B63154]"
                  >
                    Department overview
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: DOCTOR CONSULTATION — EDITORIAL PORTRAIT LAYOUT */}
      <section className="py-16 lg:py-24 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#777DA7] mb-2">Doctor Consultation</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
                Meet Your Healthcare Professionals
              </h2>
              <p className="mt-3 text-base text-[#5C4E55] max-w-xl leading-relaxed">
                Consult directly with clinical specialists for diagnostic report reviews, preventive planning, and ongoing medical guidance. Exact visiting slots are confirmed at booking.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Asymmetric Portrait Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            {DOCTORS.slice(0, 3).map((doc, idx) => (
              <article
                key={doc.slug}
                className={`group rounded-3xl bg-white border border-[#7D1238]/10 overflow-hidden ${
                  idx === 0
                    ? 'md:col-span-5'
                    : idx === 1
                    ? 'md:col-span-4 md:mt-8'
                    : 'md:col-span-3 md:mt-4'
                }`}
              >
                <div
                  className={`overflow-hidden bg-[#F5F2F3] ${
                    idx === 0 ? 'aspect-[4/4.3]' : 'aspect-[3/3.6]'
                  }`}
                >
                  <ResilientImage
                    src={doc.image}
                    alt={doc.imageAlt}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackLabel={doc.name}
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[#777DA7]">{doc.department}</p>
                  <h3 className="text-xl font-bold text-[#7D1238] mt-1">{doc.name}</h3>
                  <p className="text-xs font-medium text-[#3C2D34] mt-0.5">{doc.credentials}</p>
                  <p className="text-sm text-[#5C4E55] mt-2 leading-relaxed">{doc.specialty}</p>

                  <div className="mt-4 pt-4 border-t border-[#7D1238]/8 flex flex-col gap-3">
                    <p className="text-xs text-[#5C4E55]">{doc.availability}</p>
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/doctors/${doc.slug}`}
                        className="text-xs font-semibold text-[#7D1238] hover:text-[#B63154] inline-flex items-center gap-1"
                      >
                        <span>View Profile</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/book-appointment?service=doctor-consultation&doctor=${doc.slug}`}
                        className="text-xs font-semibold text-[#B63154] hover:text-[#7D1238]"
                      >
                        Request Slot
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: INSIDE OUR DIAGNOSTIC CENTRE — FACILITY EXPERIENCE */}
      <section className="py-16 lg:py-24 bg-[#F5F2F3] border-y border-[#7D1238]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#777DA7] mb-2">Facility Experience</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
                A Closer Look at Our Diagnostic Environment.
              </h2>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7D1238] hover:text-[#B63154]"
            >
              <span>Explore Full Facility Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Varied Proportion Editorial Collage */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
            {FACILITY_GALLERY.slice(0, 7).map((item, idx) => {
              const spanClass =
                idx === 0
                  ? 'lg:col-span-7 aspect-[16/10]'
                  : idx === 1
                  ? 'lg:col-span-5 aspect-[16/10]'
                  : idx === 2 || idx === 3 || idx === 4
                  ? 'lg:col-span-4 aspect-[4/3]'
                  : 'lg:col-span-6 aspect-[16/9]';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative rounded-2xl overflow-hidden bg-white text-left cursor-pointer ${spanClass}`}
                  aria-label={`Inspect ${item.title}`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    fallbackLabel={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#290512]/80 via-[#290512]/15 to-transparent" />
                  <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-[11px] font-medium text-[#C6ECAE]">{item.area}</p>
                    <p className="text-base font-bold leading-snug">{item.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: WHY PATIENTS CHOOSE OUR DIAGNOSTIC CENTRE */}
      <section className="py-16 lg:py-24 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
              <p className="text-xs font-medium text-[#777DA7] mb-2">Clinical Standards</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight leading-tight">
                Designed for Accuracy, Calmness, and Everyday Clarity.
              </h2>
              <p className="mt-4 text-base text-[#5C4E55] leading-relaxed">
                Every workflow—from appointment confirmation and fasting guidance to clinical reporting—is structured to respect your time and provide dependable diagnostic information.
              </p>
              <div className="mt-8 rounded-2xl bg-[#EDF7F1] p-6 border border-[#94C9A9]/40">
                <p className="text-sm font-semibold text-[#7D1238]">
                  Need help selecting the right test?
                </p>
                <p className="text-xs text-[#4E4148] mt-1.5 leading-relaxed">
                  Share your clinician’s prescription with our care desk and we will confirm test availability, preparation steps, and ideal morning slots.
                </p>
                <a
                  href={CENTRE_CONTACT.phoneHref}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#7D1238] hover:text-[#B63154] tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{CENTRE_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#7D1238]/12 border-t border-b border-[#7D1238]/12">
              {PATIENT_CARE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="sm:col-span-2 text-3xl font-bold text-[#B63154]/45 tabular-nums">
                    {pillar.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl font-bold text-[#1D1519]">{pillar.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-[#5C4E55] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: PATIENT EXPERIENCES & VERIFIED FEEDBACK */}
      <section className="py-16 lg:py-24 bg-[#F3FBE9]/60 border-y border-[#94C9A9]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#7D1238] mb-2">Patient Experiences &amp; Feedback</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
                Transparent Patient Care, Verified First-Hand
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setFeedbackOpen(!feedbackOpen);
                setFeedbackSubmitted(false);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#7D1238]/25 bg-white hover:bg-[#7D1238] hover:text-white text-[#7D1238] text-sm font-semibold transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Share Your Visit Experience</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Featured Experience Statement */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#94C9A9]/45 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#777DA7]">
                  {PATIENT_EXPERIENCE_STANDARDS.featuredNote.context}
                </p>
                <blockquote
                  className="mt-5 text-xl sm:text-2xl text-[#1D1519] leading-relaxed"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  “{PATIENT_EXPERIENCE_STANDARDS.featuredNote.quote}”
                </blockquote>
              </div>
              <div className="mt-8 pt-5 border-t border-[#7D1238]/10">
                <p className="text-sm font-semibold text-[#7D1238]">
                  {PATIENT_EXPERIENCE_STANDARDS.featuredNote.attribution}
                </p>
                <p className="text-xs text-[#5C4E55] mt-1">
                  {PATIENT_EXPERIENCE_STANDARDS.featuredNote.details}
                </p>
              </div>
            </div>

            {/* Supporting Experience Panels */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {PATIENT_EXPERIENCE_STANDARDS.highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex-1 rounded-2xl bg-white/90 border border-[#7D1238]/10 p-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#7D1238]">{item.title}</h3>
                    <span className="text-xs font-medium text-[#777DA7] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#5C4E55] leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Patient Feedback Submission Panel */}
          {feedbackOpen && (
            <div className="mt-6 rounded-3xl bg-white border border-[#7D1238]/15 p-6 sm:p-8">
              {feedbackSubmitted ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-bold text-[#7D1238]">
                      Thank you for sharing your feedback, {feedbackName}.
                    </p>
                    <p className="text-sm text-[#5C4E55] mt-1">
                      Our patient relations team reviews every genuine visit reflection before publication.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFeedbackOpen(false);
                      setFeedbackName('');
                      setFeedbackMessage('');
                      setFeedbackSubmitted(false);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#7D1238] text-white text-xs font-semibold cursor-pointer self-start"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-[#7D1238]">Submit Verified Patient Feedback</h3>
                    <button
                      type="button"
                      onClick={() => setFeedbackOpen(false)}
                      aria-label="Close feedback form"
                      className="text-[#5C4E55] hover:text-[#7D1238] cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fb-name" className="block text-xs font-medium text-[#3C2D34] mb-1">
                        Your First Name or Display Name
                      </label>
                      <input
                        id="fb-name"
                        type="text"
                        value={feedbackName}
                        onChange={(e) => setFeedbackName(e.target.value)}
                        placeholder="e.g., Priya M."
                        className="w-full h-11 px-3.5 rounded-lg border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fb-service" className="block text-xs font-medium text-[#3C2D34] mb-1">
                        Diagnostic Service Visited
                      </label>
                      <select
                        id="fb-service"
                        value={feedbackService}
                        onChange={(e) => setFeedbackService(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-lg border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                      >
                        <option>Blood Labs</option>
                        <option>Ultrasound</option>
                        <option>X-Ray</option>
                        <option>ECG / TMT</option>
                        <option>Health Package</option>
                        <option>Doctor Consultation</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="fb-msg" className="block text-xs font-medium text-[#3C2D34] mb-1">
                      Your Visit Reflection
                    </label>
                    <textarea
                      id="fb-msg"
                      rows={3}
                      value={feedbackMessage}
                      onChange={(e) => setFeedbackMessage(e.target.value)}
                      placeholder="Tell us about your appointment booking, preparation clarity, or centre visit..."
                      className="w-full p-3.5 rounded-lg border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                  </div>
                  {feedbackError && (
                    <p className="text-xs font-medium text-[#B63154]" role="alert">
                      {feedbackError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit Feedback
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 13: FREQUENTLY ASKED QUESTIONS — TWO COLUMN */}
      <section className="py-16 lg:py-24 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#777DA7] mb-2">Patient Guidance</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5C4E55] leading-relaxed">
                Straightforward answers on scheduling, fasting preparation, ultrasound readiness, and report delivery.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#B63154] hover:text-[#7D1238]"
                >
                  <span>Have a specific question? Contact our centre</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#777DA7] hover:text-[#7D1238]"
                >
                  <span>Read patient preparation guides</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#7D1238]/12 border-t border-b border-[#7D1238]/12">
              {HOMEPAGE_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-semibold text-[#1D1519] group-hover:text-[#7D1238] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#B63154] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm sm:text-base text-[#5C4E55] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: FINAL APPOINTMENT CONVERSION SECTION */}
      <section className="py-16 lg:py-24 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-[32px] bg-[#7D1238] text-white overflow-hidden relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <CircularScanMotif
              className="hidden lg:block absolute -left-16 -bottom-16 w-72 h-72 pointer-events-none opacity-60"
              tone="dark"
            />

            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 relative z-10 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#C6ECAE] mb-3">Begin Your Visit</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-[1.12] tracking-tight">
                Your Health Deserves Clarity. Start With the Right Diagnostic Care.
              </h2>
              <p className="mt-4 text-base text-white/80 leading-relaxed max-w-xl">
                Explore our diagnostic services, enquire about health packages, or schedule your next appointment with our patient care team.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#94C9A9] hover:bg-[#C6ECAE] text-[#290512] text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Contact Our Centre</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px]">
              <ResilientImage
                src={IMAGES.reception}
                alt="Serene modern reception lounge at Serenity Diagnostics"
                className="w-full h-full object-cover"
                fallbackLabel="Serenity Diagnostics Reception"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#7D1238] via-[#7D1238]/20 to-transparent hidden lg:block" />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Facility Collage */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#1D0A11]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={FACILITY_GALLERY[lightboxIdx].title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#FCFBF9] rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#1D1519]">
              <ResilientImage
                src={FACILITY_GALLERY[lightboxIdx].image}
                alt={FACILITY_GALLERY[lightboxIdx].imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={FACILITY_GALLERY[lightboxIdx].title}
              />
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#777DA7]">
                  {FACILITY_GALLERY[lightboxIdx].area}
                </p>
                <h3 className="text-xl font-bold text-[#7D1238]">
                  {FACILITY_GALLERY[lightboxIdx].title}
                </h3>
                <p className="text-sm text-[#5C4E55] mt-1">
                  {FACILITY_GALLERY[lightboxIdx].caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + FACILITY_GALLERY.length) % FACILITY_GALLERY.length
                    )
                  }
                  className="px-3.5 py-2 rounded-lg border border-[#7D1238]/20 text-xs font-semibold text-[#7D1238] hover:bg-[#7D1238]/5 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % FACILITY_GALLERY.length)}
                  className="px-3.5 py-2 rounded-lg bg-[#7D1238] text-xs font-semibold text-white hover:bg-[#4A0A21] cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
