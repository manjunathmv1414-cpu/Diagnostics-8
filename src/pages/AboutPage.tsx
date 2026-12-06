import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { IMAGES, PATIENT_CARE_PILLARS } from '../data/diagnosticsData';
import { ResilientImage } from '../components/DiagnosticGraphics';

export const AboutPage: React.FC = () => {
  return (
    <div>
      {/* Editorial Brand Introduction */}
      <section className="bg-[#FCFBF9] py-14 lg:py-22 border-b border-[#7D1238]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
              <Link to="/" className="hover:text-[#7D1238]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#7D1238]">About Us</span>
            </div>
            <p className="text-xs font-medium text-[#777DA7] mb-2">About Serenity Diagnostics</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7D1238] leading-[1.1] tracking-tight">
              Clinical Precision Paired With Calm, Human-Centred Care.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#4E4148] leading-relaxed">
              Serenity Diagnostics was conceived to bridge the gap between clinical rigour and everyday patient experience. By bringing blood pathology, ultrasound, digital radiography, non-invasive cardiac testing, preventive packages, and physician consultations into one serene environment, we help patients move from testing to clarity without friction.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden aspect-[16/10] bg-[#F5F2F3]">
              <ResilientImage
                src={IMAGES.reception}
                alt="Serenity Diagnostics sunlit architectural reception and waiting lounge"
                className="w-full h-full object-cover"
                fallbackLabel="Serenity Diagnostics Centre"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-22 bg-[#4A0A21] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white/8 border border-white/12 p-8 sm:p-10">
            <p className="text-xs font-medium text-[#C6ECAE]">Our Mission</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Dependable Diagnostics, Communicated Clearly.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              To deliver accurate laboratory investigations, modern diagnostic imaging, and attentive cardiac testing in a respectful, unhurried setting where every patient understands how to prepare and what their reports mean.
            </p>
          </div>
          <div className="rounded-3xl bg-white/8 border border-white/12 p-8 sm:p-10">
            <p className="text-xs font-medium text-[#94C9A9]">Our Vision</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Redefining Everyday Preventive &amp; Diagnostic Care.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              To stand as a trusted neighbourhood and referral benchmark for integrated diagnostics—where technological accuracy, calm architectural spaces, and clinical transparency work hand in hand.
            </p>
          </div>
        </div>
      </section>

      {/* Diagnostic Approach & Infrastructure */}
      <section className="py-16 lg:py-22 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] col-span-2">
              <ResilientImage
                src={IMAGES.bloodLab}
                alt="Automated clinical pathology laboratory instrumentation"
                className="w-full h-full object-cover"
                fallbackLabel="Clinical Laboratory"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <ResilientImage
                src={IMAGES.ultrasound}
                alt="Diagnostic ultrasound suite"
                className="w-full h-full object-cover"
                fallbackLabel="Ultrasound Suite"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <ResilientImage
                src={IMAGES.tmt}
                alt="Cardiac treadmill stress testing suite"
                className="w-full h-full object-cover"
                fallbackLabel="Cardiac TMT Suite"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#777DA7] mb-2">Diagnostic Approach &amp; Infrastructure</p>
            <h2 className="text-3xl font-bold text-[#7D1238] leading-tight">
              Disciplined Clinical Workflow From Sample to Report
            </h2>
            <p className="mt-4 text-base text-[#4E4148] leading-relaxed">
              Reliable medical testing depends on careful execution at every link in the chain: patient preparation, sterile specimen collection, calibrated instrumentation, physician oversight, and clear reporting.
            </p>
            <ul className="mt-6 space-y-3.5 text-sm text-[#3C2D34]">
              {PATIENT_CARE_PILLARS.map((pillar) => (
                <li key={pillar.number} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#94C9A9] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-[#1D1519]">{pillar.title}: </span>
                    <span className="text-[#5C4E55]">{pillar.description}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Our Facilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book-appointment"
                className="text-sm font-semibold text-[#B63154] hover:text-[#7D1238]"
              >
                Schedule a Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
