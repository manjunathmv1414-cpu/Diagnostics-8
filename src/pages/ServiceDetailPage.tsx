import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Clock, ShieldCheck } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { DIAGNOSTIC_SERVICES } from '../data/diagnosticsData';
import {
  AnimatedEcgWaveform,
  CircularScanMotif,
  ResilientImage,
  ServiceVisualIcon,
} from '../components/DiagnosticGraphics';

interface ServiceDetailPageProps {
  serviceId: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId }) => {
  const service =
    DIAGNOSTIC_SERVICES.find((s) => s.id === serviceId) || DIAGNOSTIC_SERVICES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const isCardiac = service.id === 'ecg' || service.id === 'tmt';
  const isBlood = service.id === 'blood-labs';
  const isUltrasound = service.id === 'ultrasound';

  const heroBg = isCardiac
    ? 'bg-[#290512] text-white'
    : isBlood
    ? 'bg-[#4A0A21] text-white'
    : isUltrasound
    ? 'bg-[#EEF0F7] text-[#1D1519]'
    : 'bg-[#EDF7F1] text-[#1D1519]';

  const isDarkHero = isCardiac || isBlood;

  const otherServices = DIAGNOSTIC_SERVICES.filter(
    (s) => s.id !== service.id && s.path.startsWith('/services/')
  );

  return (
    <div>
      {/* Tailored Service Hero */}
      <section className={`relative overflow-hidden py-14 lg:py-20 ${heroBg}`}>
        {isCardiac && (
          <div className="absolute inset-x-0 bottom-4 pointer-events-none opacity-80">
            <AnimatedEcgWaveform className="w-full h-32" opacity={0.32} />
          </div>
        )}
        {isBlood && (
          <CircularScanMotif
            className="hidden lg:block absolute -right-12 -top-12 w-72 h-72 opacity-50 pointer-events-none"
            tone="dark"
          />
        )}

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-medium mb-5">
            <Link
              to="/"
              className={isDarkHero ? 'text-white/70 hover:text-white' : 'text-[#5C4E55] hover:text-[#7D1238]'}
            >
              Home
            </Link>
            <span aria-hidden="true" className={isDarkHero ? 'text-white/40' : 'text-[#777DA7]'}>/</span>
            <span className={isDarkHero ? 'text-[#C6ECAE]' : 'text-[#7D1238]'}>
              {service.shortTitle}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isDarkHero ? 'bg-white/15 text-[#C6ECAE]' : 'bg-[#7D1238]/10 text-[#7D1238]'
                  }`}
                >
                  <ServiceVisualIcon serviceId={service.id} className="w-5 h-5" />
                </span>
                <span
                  className={`text-xs font-semibold ${
                    isDarkHero ? 'text-[#C6ECAE]' : 'text-[#777DA7]'
                  }`}
                >
                  {service.category} · Service {service.index}
                </span>
              </div>

              <h1
                className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight ${
                  isDarkHero ? 'text-white' : 'text-[#7D1238]'
                }`}
              >
                {service.title}
              </h1>

              <p
                className={`mt-5 text-base sm:text-lg leading-relaxed max-w-xl ${
                  isDarkHero ? 'text-white/80' : 'text-[#4E4148]'
                }`}
              >
                {service.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/book-appointment?service=${service.id}`}
                  className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    isDarkHero
                      ? 'bg-[#94C9A9] hover:bg-[#C6ECAE] text-[#290512]'
                      : 'bg-[#B63154] hover:bg-[#7D1238] text-white'
                  }`}
                >
                  <span>Book {service.shortTitle} Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap ${
                    isDarkHero
                      ? 'border-white/25 text-white hover:bg-white/10'
                      : 'border-[#7D1238]/20 text-[#7D1238] hover:border-[#7D1238]'
                  }`}
                >
                  <span>Enquire With Desk</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-xl shadow-black/10">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={service.title}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Categories / Scope */}
      <section className="py-16 lg:py-22 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#777DA7] mb-2">Diagnostic Scope</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#7D1238]">
              Available {service.shortTitle} Categories
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5C4E55] leading-relaxed">
              Exact test or scan availability is confirmed alongside your physician’s requisition or appointment request.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.testCategories.map((cat, idx) => (
              <div
                key={cat.title}
                className="rounded-2xl bg-white border border-[#7D1238]/10 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#B63154] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1519] mt-1.5">{cat.title}</h3>
                  <p className="text-sm text-[#5C4E55] mt-2 leading-relaxed">{cat.description}</p>
                </div>
                <ul className="mt-5 pt-5 border-t border-[#7D1238]/8 space-y-2 text-sm text-[#3C2D34]">
                  {cat.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#94C9A9] shrink-0 mt-0.5" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Process + Preparation Guidance */}
      <section className="py-16 lg:py-22 bg-[#F5F2F3] border-y border-[#7D1238]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Appointment Steps */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#777DA7] mb-2">Appointment Workflow</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#7D1238] mb-8">
              What to Expect During Your Visit
            </h2>
            <div className="space-y-4">
              {service.appointmentSteps.map((st, idx) => (
                <div
                  key={st.step}
                  className="rounded-2xl bg-white border border-[#7D1238]/10 p-5 flex items-start gap-4"
                >
                  <span className="w-9 h-9 rounded-full bg-[#7D1238] text-[#C6ECAE] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#1D1519]">{st.step}</h3>
                    <p className="text-sm text-[#5C4E55] mt-1 leading-relaxed">{st.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Patient Preparation Checklist */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="rounded-3xl bg-white border border-[#94C9A9]/45 p-7 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#7D1238] mb-4">
                <ShieldCheck className="w-5 h-5 text-[#94C9A9]" />
                <span className="text-xs font-semibold">Patient Preparation Guidance</span>
              </div>
              <h2 className="text-2xl font-bold text-[#7D1238]">
                Before Your {service.shortTitle} Visit
              </h2>
              <ul className="mt-5 space-y-3.5 text-sm text-[#3C2D34]">
                {service.preparationChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EDF7F1] text-[#7D1238] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-[#7D1238]/10 flex items-center gap-2 text-xs text-[#5C4E55]">
                <Clock className="w-4 h-4 text-[#777DA7] shrink-0" />
                <span>Our front desk reconfirms exact test-specific preparation when your slot is scheduled.</span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-white">
              <ResilientImage
                src={service.secondaryImage}
                alt={`${service.shortTitle} patient environment at Serenity Diagnostics`}
                className="w-full h-full object-cover"
                fallbackLabel={service.shortTitle}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="py-16 lg:py-22 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#777DA7] mb-2">Common Questions</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#7D1238]">
              {service.shortTitle} FAQs
            </h2>
            <p className="mt-3 text-sm text-[#5C4E55] leading-relaxed">
              Need clarification on a physician’s requisition or preparation timing? Speak directly with our diagnostic coordinators.
            </p>
            <Link
              to={`/book-appointment?service=${service.id}`}
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors"
            >
              <span>Schedule {service.shortTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#7D1238]/12 border-t border-b border-[#7D1238]/12">
            {service.faqs.map((faq, idx) => (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-base font-semibold text-[#1D1519]">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B63154] shrink-0 transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="pb-5 pr-8 text-sm text-[#5C4E55] leading-relaxed">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Diagnostic Modalities */}
      <section className="py-14 bg-[#F5F2F3] border-t border-[#7D1238]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h3 className="text-lg font-bold text-[#7D1238] mb-5">Explore Other Diagnostic Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={other.path}
                className="group p-5 rounded-2xl bg-white border border-[#7D1238]/10 hover:border-[#B63154]/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#777DA7]">{other.category}</span>
                  <ArrowRight className="w-4 h-4 text-[#B63154] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-base font-bold text-[#1D1519] group-hover:text-[#7D1238] mt-2">
                  {other.shortTitle}
                </p>
                <p className="text-xs text-[#5C4E55] mt-1 line-clamp-2">{other.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
