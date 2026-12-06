import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  FileText,
} from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import {
  DIAGNOSTIC_SERVICES,
  HEALTH_PACKAGES,
  IMAGES,
} from '../data/diagnosticsData';
import {
  AnimatedEcgWaveform,
  CircularScanMotif,
  ResilientImage,
  ScanGridLines,
  ServiceVisualIcon,
} from './DiagnosticGraphics';

const JOURNEY_STAGES = [
  {
    step: '01',
    title: 'Choose Your Diagnostic Service',
    short: 'Select Service',
    description:
      'Explore blood pathology, ultrasound, digital X-Ray, ECG, TMT, preventive health packages, or doctor consultations based on your physician’s referral or wellness goals.',
    note: 'Online directory or phone guidance',
  },
  {
    step: '02',
    title: 'Schedule Your Appointment',
    short: 'Book Slot',
    description:
      'Pick a preferred date and time window online or by phone. Our care desk immediately confirms any required fasting or imaging preparation.',
    note: 'Clear pre-test preparation sent upfront',
  },
  {
    step: '03',
    title: 'Visit the Diagnostic Centre',
    short: 'Arrive Calmly',
    description:
      'Check in smoothly at our serene reception lounge with minimal waiting and dedicated guidance to your private collection bay or imaging suite.',
    note: 'Unhurried registration & patient comfort',
  },
  {
    step: '04',
    title: 'Complete the Required Test',
    short: 'Diagnostic Care',
    description:
      'Our clinicians and technologists carry out your blood draw, imaging scan, or cardiac assessment with gentle technique and barcoded precision.',
    note: 'Private bays & modern clinical suites',
  },
  {
    step: '05',
    title: 'Receive Your Report',
    short: 'Clear Report',
    description:
      'Access structured digital reports as soon as clinical verification concludes, collect printed copies if preferred, or book a physician review.',
    note: 'Digital delivery & consultation ready',
  },
];

export const HomeSectionsUpper: React.FC = () => {
  const { navigate } = useRouter();
  const [quickService, setQuickService] = useState('blood-labs');
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeService = DIAGNOSTIC_SERVICES[activeServiceIdx];

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/book-appointment?service=${encodeURIComponent(quickService)}`);
  };

  return (
    <>
      {/* SECTION 1: IMMERSIVE DIAGNOSTIC HERO */}
      <section className="relative overflow-hidden bg-[#FCFBF9] pt-8 pb-16 lg:pt-14 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Side: Editorial Typography & Conversion */}
            <div className="lg:col-span-6 relative z-10">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#777DA7] mb-5">
                <span>Laboratory Testing</span>
                <span aria-hidden="true">·</span>
                <span>Diagnostic Imaging</span>
                <span aria-hidden="true">·</span>
                <span>Cardiac &amp; Preventive Screening</span>
              </div>

              <h1
                className="text-[clamp(2.35rem,4.4vw,3.9rem)] font-bold text-[#7D1238] leading-[1.06] tracking-[-0.025em] max-w-xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Better Diagnostics. Clearer Health Decisions.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#4E4148] leading-relaxed max-w-lg">
                Clarity begins with better diagnostics. From structured clinical blood pathology and radiation-free ultrasound to digital X-Ray, ECG, TMT, and physician consultations—every test is built around clinical accuracy and patient calm.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book a Test</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#service-explorer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#7D1238]/20 hover:border-[#7D1238] text-[#7D1238] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Services</span>
                </a>
              </div>

              {/* Prominent Inline Appointment Enquiry Interaction */}
              <form
                onSubmit={handleQuickBook}
                className="mt-10 p-4 sm:p-5 rounded-2xl bg-white border border-[#7D1238]/12 shadow-sm max-w-xl"
                aria-label="Quick diagnostic appointment launcher"
              >
                <div className="flex flex-col sm:flex-row sm:items-end gap-3.5">
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="hero-service-select"
                      className="block text-xs font-medium text-[#5C4E55] mb-1.5"
                    >
                      Quick appointment enquiry
                    </label>
                    <select
                      id="hero-service-select"
                      value={quickService}
                      onChange={(e) => setQuickService(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#FCFBF9] border border-[#7D1238]/15 text-sm font-medium text-[#1D1519] focus:border-[#B63154] focus:outline-none"
                    >
                      {DIAGNOSTIC_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-lg bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#C6ECAE]" />
                    <span>Continue Booking</span>
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5C4E55]">
                  <span>Morning fasting slots from 7:00 AM</span>
                  <span aria-hidden="true">·</span>
                  <span>Digital &amp; printed clinical reports</span>
                </div>
              </form>
            </div>

            {/* Right Side: Layered Photographic Composition & Diagnostic UI Motif */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                {/* Circular Diagnostic Scan Graphic behind composition */}
                <CircularScanMotif
                  className="hidden sm:block absolute -top-10 -right-8 w-56 h-56 pointer-events-none opacity-80"
                  tone="light"
                />

                <div className="grid grid-cols-12 gap-4 items-stretch relative z-10">
                  {/* Tall Primary Portrait Frame */}
                  <div className="col-span-7 relative rounded-[28px] overflow-hidden bg-[#F5F2F3] aspect-[3/4] shadow-lg shadow-[#7D1238]/8">
                    <ResilientImage
                      src={IMAGES.heroLab}
                      alt="Clinical laboratory specialist analysing diagnostic blood samples in sunlit modern lab"
                      className="w-full h-full object-cover object-top"
                      fallbackLabel="Clinical Pathology Specialist"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#290512]/80 via-[#290512]/35 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-xs text-[#C6ECAE] font-medium">Clinical Pathology</p>
                      <p className="text-sm font-semibold mt-0.5 leading-snug">
                        Structured specimen analysis &amp; verification
                      </p>
                    </div>
                  </div>

                  {/* Right Stacked Geometric Frames */}
                  <div className="col-span-5 flex flex-col gap-4">
                    <div className="rounded-[24px] overflow-hidden bg-[#EEF0F7] aspect-[4/3] relative">
                      <ResilientImage
                        src={IMAGES.ultrasound}
                        alt="Modern diagnostic ultrasound imaging suite with warm architectural light"
                        className="w-full h-full object-cover"
                        fallbackLabel="Ultrasound Imaging Suite"
                      />
                    </div>

                    {/* Clinical Report-Inspired Diagnostic Interface Card */}
                    <div className="flex-1 rounded-[24px] bg-[#7D1238] text-white p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#C6ECAE]">
                        <span className="font-medium">Diagnostic Clarity</span>
                        <FileText className="w-4 h-4 shrink-0" />
                      </div>

                      <div className="my-3 space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/80">Pathology</span>
                          <span className="text-[#C6ECAE] font-medium">Blood Labs</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                          <div className="h-full w-4/5 rounded-full bg-[#94C9A9]" />
                        </div>
                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="text-white/80">Imaging</span>
                          <span className="text-[#C6ECAE] font-medium">USG · X-Ray</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                          <div className="h-full w-3/4 rounded-full bg-[#C6ECAE]" />
                        </div>
                      </div>

                      <div className="pt-2 border-t border-white/15 text-[11px] text-white/80 leading-snug">
                        Cardiac ECG &amp; TMT · Preventive Check-ups · Physician Review
                      </div>
                    </div>
                  </div>
                </div>

                {/* Overlapping Horizontal Lab Preview Strip */}
                <div className="mt-4 rounded-2xl bg-[#EDF7F1] border border-[#94C9A9]/40 p-4 flex items-center gap-4">
                  <div className="w-20 h-14 rounded-xl overflow-hidden shrink-0 bg-white">
                    <ResilientImage
                      src={IMAGES.bloodLab}
                      alt="Automated clinical blood testing laboratory"
                      className="w-full h-full object-cover"
                      fallbackLabel="Blood Lab"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#7D1238]">Seven Integrated Modalities</p>
                    <p className="text-sm font-semibold text-[#1D1519] truncate">
                      Laboratory, Ultrasound, X-Ray, ECG, TMT &amp; Consultations
                    </p>
                  </div>
                  <Link
                    to="/facilities"
                    className="text-xs font-semibold text-[#7D1238] hover:text-[#B63154] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                  >
                    <span>Tour Centre</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: QUICK DIAGNOSTIC ACCESS — INTERACTIVE SERVICE EXPLORER */}
      <section id="service-explorer" className="py-16 lg:py-24 bg-[#F5F2F3] border-y border-[#7D1238]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-[#777DA7] mb-2">Interactive Service Explorer</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
                Quick Diagnostic Access
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5C4E55] max-w-md leading-relaxed">
              Select any of our seven core diagnostic categories below to preview preparation guidance, facility imagery, and direct appointment paths.
            </p>
          </div>

          {/* Horizontal Scrollable Oversized Service Selector */}
          <div
            className="flex gap-3 overflow-x-auto no-scrollbar pb-4 -mx-5 px-5 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="Diagnostic service categories"
          >
            {DIAGNOSTIC_SERVICES.map((svc, idx) => {
              const isActive = idx === activeServiceIdx;
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceIdx(idx)}
                  className={`group flex items-center gap-3.5 px-5 py-4 rounded-2xl border text-left transition-all duration-200 shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#7D1238] border-[#7D1238] text-white shadow-md shadow-[#7D1238]/15'
                      : 'bg-white border-[#7D1238]/10 text-[#1D1519] hover:border-[#B63154]/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-white/15 text-[#C6ECAE]'
                        : 'bg-[#FCFBF9] text-[#7D1238] group-hover:bg-[#7D1238]/8'
                    }`}
                  >
                    <ServiceVisualIcon serviceId={svc.id} className="w-5 h-5" />
                  </div>
                  <div className="pr-2">
                    <span
                      className={`block text-[11px] font-medium tabular-nums ${
                        isActive ? 'text-[#C6ECAE]' : 'text-[#777DA7]'
                      }`}
                    >
                      {svc.index} · {svc.category}
                    </span>
                    <span className="block text-base sm:text-lg font-bold tracking-tight whitespace-nowrap mt-0.5">
                      {svc.shortTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Service Spotlight Panel */}
          <div className="mt-6 bg-white rounded-3xl border border-[#7D1238]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[420px]">
              <ResilientImage
                src={activeService.image}
                alt={activeService.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={activeService.title}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#290512]/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-xs font-medium text-[#C6ECAE]">{activeService.category}</p>
                  <p className="text-lg font-bold">{activeService.title}</p>
                </div>
                <span className="text-4xl font-bold text-white/30 tabular-nums leading-none">
                  {activeService.index}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#777DA7]">
                  <span>Service {activeService.index} of 07</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeService.category}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#7D1238] mt-3 leading-tight">
                  {activeService.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#4E4148] leading-relaxed">
                  {activeService.overview}
                </p>

                <div className="mt-6 pt-6 border-t border-[#7D1238]/10">
                  <p className="text-xs font-semibold text-[#7D1238] mb-3">
                    Key Areas Covered
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeService.testCategories.slice(0, 4).map((cat) => (
                      <div key={cat.title} className="flex items-start gap-2 text-sm text-[#3C2D34]">
                        <Check className="w-4 h-4 text-[#94C9A9] shrink-0 mt-0.5" />
                        <span>{cat.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#7D1238]/10 flex flex-wrap items-center gap-4">
                <Link
                  to={activeService.path}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore {activeService.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={`/book-appointment?service=${activeService.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B63154] hover:text-[#7D1238] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book this service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DIAGNOSTIC JOURNEY — FROM APPOINTMENT TO REPORT */}
      <section className="py-16 lg:py-24 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#777DA7] mb-2">From Appointment to Report</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
                A clear diagnostic pathway designed around patient peace of mind.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Connected Flowing Pathway */}
          <div className="relative">
            {/* Desktop connecting hairline */}
            <div
              className="hidden lg:block absolute top-7 left-8 right-8 h-px bg-gradient-to-r from-[#7D1238]/20 via-[#777DA7]/40 to-[#94C9A9]/60"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {JOURNEY_STAGES.map((item, idx) => {
                const isSelected = idx === activeStageIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`text-left group transition-all duration-200 rounded-2xl p-5 cursor-pointer border ${
                      isSelected
                        ? 'bg-white border-[#7D1238]/25 shadow-md shadow-[#7D1238]/6'
                        : 'bg-transparent border-transparent hover:bg-white/70 hover:border-[#7D1238]/10'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <span
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold tabular-nums transition-colors ${
                          isSelected
                            ? 'bg-[#7D1238] text-[#C6ECAE]'
                            : 'bg-[#EEF0F7] text-[#7D1238] group-hover:bg-[#7D1238]/12'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="text-xs font-medium text-[#777DA7] lg:hidden">
                        Stage {item.step}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#1D1519] group-hover:text-[#7D1238] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#5C4E55] leading-relaxed">
                      {item.description}
                    </p>
                    <p className="mt-4 pt-3 border-t border-[#7D1238]/8 text-xs font-medium text-[#7D1238]">
                      {item.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: BLOOD LABORATORY — DEDICATED DARK BERRY FEATURE */}
      <section className="py-16 lg:py-24 bg-[#4A0A21] text-white relative overflow-hidden">
        <ScanGridLines className="absolute right-0 top-0 w-96 h-96 text-[#C6ECAE] opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Large Lab Photograph Column */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div>
                <p className="text-xs font-medium text-[#C6ECAE] mb-2">Dedicated Clinical Pathology</p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-[1.12] tracking-tight">
                  Precision Blood Laboratory &amp; Calm Sample Collection
                </h2>
              </div>

              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#290512] flex-1">
                <ResilientImage
                  src={IMAGES.bloodLab}
                  alt="Automated blood testing laboratory with specimen analyzers and clinical scientists"
                  className="w-full h-full object-cover"
                  fallbackLabel="Clinical Blood Laboratory"
                />
              </div>
            </div>

            {/* Contrasting Warm-White Clinical Information Panel */}
            <div className="lg:col-span-5 bg-[#FCFBF9] text-[#1D1519] rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="rounded-2xl overflow-hidden aspect-[16/9] mb-6 bg-[#F5F2F3]">
                  <ResilientImage
                    src={IMAGES.phlebotomy}
                    alt="Comfortable seated blood sample collection room"
                    className="w-full h-full object-cover"
                    fallbackLabel="Blood Collection Bay"
                  />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#7D1238]">
                  Thoughtful phlebotomy backed by systematic lab discipline.
                </h3>

                <p className="mt-3 text-sm text-[#5C4E55] leading-relaxed">
                  Whether you are visiting for routine doctor-prescribed panels or an annual preventive check-up, our blood lab pairs comfortable seated collection with barcoded specimen integrity.
                </p>

                <ul className="mt-6 space-y-3.5 text-sm text-[#2D2126]">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EDF7F1] text-[#7D1238] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <span className="font-semibold text-[#1D1519]">Gentle Blood Sample Collection</span>
                      <p className="text-xs text-[#5C4E55] mt-0.5">Private, hygienic phlebotomy bays for adults, women, and senior patients.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EDF7F1] text-[#7D1238] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <span className="font-semibold text-[#1D1519]">Routine &amp; Preventive Investigations</span>
                      <p className="text-xs text-[#5C4E55] mt-0.5">Haematology, glucose, lipid, organ function, thyroid, and preventive screening confirmed on enquiry.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EDF7F1] text-[#7D1238] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <span className="font-semibold text-[#1D1519]">Clear Pre-Test Preparation &amp; Reporting</span>
                      <p className="text-xs text-[#5C4E55] mt-0.5">Upfront fasting guidance and structured digital or printed report access.</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#7D1238]/10 flex flex-wrap items-center gap-3">
                <Link
                  to="/services/blood-labs"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore Blood Lab Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/book-appointment?service=blood-labs"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#7D1238] hover:text-[#B63154] transition-colors whitespace-nowrap"
                >
                  <span>Book Blood Test</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MEDICAL IMAGING STUDIO — ULTRASOUND & X-RAY */}
      <section className="py-16 lg:py-24 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium text-[#777DA7] mb-2">Medical Imaging Studio</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
              Two Distinct Diagnostic Imaging Experiences
            </h2>
            <p className="mt-3 text-base text-[#5C4E55] leading-relaxed">
              Modern sonography and digital radiography suites designed for clarity, gentle patient positioning, and timely radiologist reporting.
            </p>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {/* Ultrasound Alternating Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#EEF0F7]">
                  <ResilientImage
                    src={IMAGES.ultrasound}
                    alt="Warm, private diagnostic ultrasound room with modern imaging system"
                    className="w-full h-full object-cover"
                    fallbackLabel="Ultrasound Imaging"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-5 bg-[#EEF0F7] border border-[#777DA7]/25 rounded-2xl p-4 sm:max-w-[260px]">
                  <p className="text-xs font-semibold text-[#7D1238]">Radiation-Free Sonography</p>
                  <p className="text-xs text-[#4E4148] mt-1 leading-relaxed">
                    Private suite with upfront fasting or hydration guidance provided upon scheduling.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-4">
                <div className="text-xs font-medium text-[#777DA7] mb-2">01 · Non-Invasive Sonography</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#7D1238]">
                  Ultrasound Imaging
                </h3>
                <p className="mt-4 text-base text-[#4E4148] leading-relaxed">
                  High-resolution diagnostic ultrasound uses sound waves to evaluate abdominal, pelvic, thyroid, soft-tissue, and obstetric health without ionising radiation. Every examination is conducted in a serene, unhurried room.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#7D1238]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#7D1238]">Appointment Process</p>
                    <p className="text-sm text-[#5C4E55] mt-1">
                      Share your physician’s requisition to confirm scan type, preparation, and slot availability.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#7D1238]">Patient Readiness</p>
                    <p className="text-sm text-[#5C4E55] mt-1">
                      Clear fasting or full-bladder guidance is communicated before your visit.
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to="/services/ultrasound"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#777DA7] hover:bg-[#5E648E] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Explore Ultrasound Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/book-appointment?service=ultrasound"
                    className="text-sm font-semibold text-[#7D1238] hover:text-[#B63154] transition-colors"
                  >
                    Schedule Ultrasound
                  </Link>
                </div>
              </div>
            </div>

            {/* X-Ray Alternating Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 lg:pr-4">
                <div className="text-xs font-medium text-[#777DA7] mb-2">02 · Digital Radiography</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#7D1238]">
                  Digital X-Ray Suite
                </h3>
                <p className="mt-4 text-base text-[#4E4148] leading-relaxed">
                  Designed for clear, efficient chest, orthopaedic, spine, and plain-film evaluations. Digital image capture enables prompt radiologist review with thoughtful protective protocols and comfortable positioning.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#7D1238]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#7D1238]">Streamlined Capture</p>
                    <p className="text-sm text-[#5C4E55] mt-1">
                      Routine views typically take 10–15 minutes with guided radiographer support.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#7D1238]">Clinical Safety</p>
                    <p className="text-sm text-[#5C4E55] mt-1">
                      Protective protocols and dedicated pre-scan screening for pregnancy safety.
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to="/services/x-ray"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Explore X-Ray Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/book-appointment?service=x-ray"
                    className="text-sm font-semibold text-[#B63154] hover:text-[#7D1238] transition-colors"
                  >
                    Book Digital X-Ray
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 relative">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#EDF7F1]">
                  <ResilientImage
                    src={IMAGES.xray}
                    alt="Modern digital X-Ray radiology room with ceiling-mounted imaging arm"
                    className="w-full h-full object-cover"
                    fallbackLabel="Digital X-Ray Suite"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 bg-[#EDF7F1] border border-[#94C9A9]/50 rounded-2xl p-4 sm:max-w-[260px]">
                  <p className="text-xs font-semibold text-[#7D1238]">Digital Clarity</p>
                  <p className="text-xs text-[#3C2D34] mt-1 leading-relaxed">
                    High-contrast digital chest, joint, and spine imaging reviewed by our radiology team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: HEART & CARDIAC DIAGNOSTICS — ECG & TMT */}
      <section className="py-16 lg:py-24 bg-[#290512] text-white relative overflow-hidden">
        {/* Subtle Animated ECG Waveform Backdrop */}
        <div className="absolute inset-x-0 top-12 opacity-90 pointer-events-none">
          <AnimatedEcgWaveform className="w-full h-36" opacity={0.35} />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium text-[#94C9A9] mb-2">Heart &amp; Cardiac Diagnostics</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Non-Invasive Cardiac Monitoring at Rest and Under Exertion
            </h2>
            <p className="mt-3 text-base text-white/75 leading-relaxed">
              Dedicated cardiac testing suites combining resting 12-lead electrical rhythm recording with supervised treadmill stress evaluation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* ECG Feature Panel */}
            <div className="group rounded-3xl bg-[#3B081B] border border-white/12 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] overflow-hidden relative">
                <ResilientImage
                  src={IMAGES.ecg}
                  alt="Cardiac ECG diagnostic suite with 12-lead electrocardiogram console"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel="Cardiac ECG Suite"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B081B] via-transparent to-transparent" />
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#C6ECAE] mb-2">
                    <span>Resting Electrical Trace</span>
                    <span>Approx. 10 mins</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">ECG (Electrocardiogram)</h3>
                  <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                    Records the heart’s natural electrical activity while you rest comfortably. Quick, painless, and foundational for baseline preventive check-ups, pre-operative clearances, and rhythm assessment.
                  </p>
                </div>
                <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between">
                  <Link
                    to="/services/ecg"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B63154] hover:bg-[#992544] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Explore ECG</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/book-appointment?service=ecg"
                    className="text-xs font-semibold text-[#C6ECAE] hover:text-white transition-colors"
                  >
                    Book ECG Slot
                  </Link>
                </div>
              </div>
            </div>

            {/* TMT Feature Panel */}
            <div className="group rounded-3xl bg-[#3B081B] border border-white/12 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] overflow-hidden relative">
                <ResilientImage
                  src={IMAGES.tmt}
                  alt="Treadmill cardiac stress testing suite with continuous dual-screen monitoring"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel="Cardiac TMT Suite"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B081B] via-transparent to-transparent" />
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#94C9A9] mb-2">
                    <span>Supervised Exercise Assessment</span>
                    <span>By Appointment</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">TMT (Treadmill Stress Test)</h3>
                  <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                    Observes heart rhythm, blood pressure response, and exertional capacity during staged walking on a clinical treadmill under continuous ECG monitoring and medical supervision.
                  </p>
                </div>
                <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between">
                  <Link
                    to="/services/tmt"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#94C9A9] hover:bg-[#C6ECAE] text-[#290512] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Explore TMT</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/book-appointment?service=tmt"
                    className="text-xs font-semibold text-[#C6ECAE] hover:text-white transition-colors"
                  >
                    Enquire for TMT
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: HEALTH PACKAGES — PREVENTIVE CARE EDITORIAL COLLECTION */}
      <section className="py-16 lg:py-24 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#777DA7] mb-2">Preventive Care Collection</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#7D1238] tracking-tight leading-tight">
                Make Preventive Health a Priority.
              </h2>
            </div>
            <Link
              to="/health-packages"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Explore Health Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Magazine-Inspired Asymmetric Editorial Grid (Non-Identical Proportions) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Feature: Full Body Health Check-up (7 cols) */}
            <article className="lg:col-span-7 rounded-3xl bg-[#F3FBE9] border border-[#94C9A9]/45 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 relative min-h-[220px]">
                <ResilientImage
                  src={HEALTH_PACKAGES[0].image}
                  alt={HEALTH_PACKAGES[0].imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={HEALTH_PACKAGES[0].name}
                />
              </div>
              <div className="sm:col-span-7 p-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#7D1238]">{HEALTH_PACKAGES[0].subtitle}</p>
                  <h3 className="text-2xl font-bold text-[#1D1519] mt-1.5">
                    {HEALTH_PACKAGES[0].name}
                  </h3>
                  <p className="mt-3 text-sm text-[#4E4148] leading-relaxed">
                    {HEALTH_PACKAGES[0].description}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-[#2D2126]">
                    {HEALTH_PACKAGES[0].focusAreas.map((area) => (
                      <li key={area} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#7D1238] shrink-0" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-[#7D1238]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#5C4E55]">{HEALTH_PACKAGES[0].pricingNote}</span>
                  <Link
                    to={`/book-appointment?service=health-packages&package=${HEALTH_PACKAGES[0].id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7D1238] hover:text-[#B63154]"
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Secondary Tall Card: Comprehensive Health Check-up (5 cols) */}
            <article className="lg:col-span-5 rounded-3xl bg-[#EDF7F1] border border-[#94C9A9]/45 p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#7D1238]">{HEALTH_PACKAGES[2].subtitle}</p>
                <h3 className="text-2xl font-bold text-[#1D1519] mt-1.5">
                  {HEALTH_PACKAGES[2].name}
                </h3>
                <p className="mt-3 text-sm text-[#4E4148] leading-relaxed">
                  {HEALTH_PACKAGES[2].description}
                </p>
                <div className="mt-5 grid grid-cols-1 gap-2 text-xs text-[#2D2126]">
                  {HEALTH_PACKAGES[2].focusAreas.map((area) => (
                    <div key={area} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#7D1238] shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#7D1238]/10 flex items-center justify-between gap-3">
                <span className="text-xs text-[#5C4E55] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#7D1238]" />
                  <span>Morning fasting visit</span>
                </span>
                <Link
                  to={`/book-appointment?service=health-packages&package=${HEALTH_PACKAGES[2].id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B63154] hover:text-[#7D1238]"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Bottom Editorial Row: 4 Varied Life-Stage Profiles */}
            {[HEALTH_PACKAGES[1], HEALTH_PACKAGES[3], HEALTH_PACKAGES[4], HEALTH_PACKAGES[5]].map(
              (pkg, idx) => (
                <article
                  key={pkg.id}
                  className={`rounded-2xl p-6 border flex flex-col justify-between ${
                    idx === 1
                      ? 'lg:col-span-4 bg-[#EEF0F7] border-[#777DA7]/25'
                      : idx === 2
                      ? 'lg:col-span-4 bg-white border-[#7D1238]/12'
                      : 'lg:col-span-2 bg-[#FCFBF9] border-[#7D1238]/12'
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#777DA7]">{pkg.category} Care</p>
                    <h3 className="text-lg font-bold text-[#7D1238] mt-1 leading-snug">
                      {pkg.name}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#5C4E55] leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#7D1238]/8">
                    <Link
                      to={`/book-appointment?service=health-packages&package=${pkg.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B63154] hover:text-[#7D1238]"
                    >
                      <span>Request checklist</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
};
