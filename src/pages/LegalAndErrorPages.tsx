import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { CENTRE_CONTACT } from '../data/diagnosticsData';
import { CircularScanMotif } from '../components/DiagnosticGraphics';

export const PrivacyPolicyPage: React.FC = () => (
  <article className="bg-[#FCFBF9] py-14 lg:py-20">
    <div className="max-w-4xl mx-auto px-5 sm:px-8">
      <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
        <Link to="/" className="hover:text-[#7D1238]">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#7D1238]">Privacy Policy</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[#777DA7]">Effective Date: October 2026 · {CENTRE_CONTACT.brandName}</p>

      <div className="mt-10 space-y-8 text-sm sm:text-base text-[#3C2D34] leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-[#7D1238] mb-2">1. Information We Collect</h2>
          <p>
            When you submit an appointment request, health package enquiry, or contact message through our website, we collect only the details you voluntarily provide—such as patient name, phone number, email address, preferred diagnostic service, and scheduling notes.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-[#7D1238] mb-2">2. How Patient Information Is Used</h2>
          <p>
            Contact and appointment details are used strictly to confirm diagnostic slots, provide pre-test preparation instructions, coordinate doctor consultations, and assist with diagnostic report delivery. We do not sell or trade personal or clinical contact data to third parties.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-[#7D1238] mb-2">3. Confidentiality of Diagnostic Records</h2>
          <p>
            All laboratory, ultrasound, X-Ray, ECG, and TMT records are handled under strict clinical confidentiality standards. Digital reports are transmitted exclusively to the verified contact details registered at patient check-in.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-[#7D1238] mb-2">4. Contact Regarding Data Requests</h2>
          <p>
            To update your contact records or raise a privacy enquiry, contact our centre administration at{' '}
            <a href={`mailto:${CENTRE_CONTACT.email}`} className="text-[#B63154] font-semibold underline">
              {CENTRE_CONTACT.email}
            </a>{' '}
            or call <span className="tabular-nums font-medium">{CENTRE_CONTACT.phoneDisplay}</span>.
          </p>
        </section>
      </div>
    </div>
  </article>
);

export const TermsPage: React.FC = () => (
  <article className="bg-[#FCFBF9] py-14 lg:py-20">
    <div className="max-w-4xl mx-auto px-5 sm:px-8">
      <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
        <Link to="/" className="hover:text-[#7D1238]">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#7D1238]">Terms &amp; Conditions</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#7D1238] tracking-tight">
        Terms &amp; Conditions
      </h1>
      <p className="mt-2 text-xs text-[#777DA7]">Last Updated: October 2026 · {CENTRE_CONTACT.brandName}</p>

      <div className="mt-10 space-y-8 text-sm sm:text-base text-[#3C2D34] leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-[#7D1238] mb-2">1. Appointment Scheduling &amp; Confirmation</h2>
          <p>
            Online appointment requests indicate your preferred date, time window, and diagnostic modality. Final slot confirmation—particularly for Ultrasound, TMT, Health Packages, and Doctor Consultations—is provided by our care desk via phone or email along with applicable preparation guidance.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-[#7D1238] mb-2">2. Clinical Referrals &amp; Statutory Compliance</h2>
          <p>
            Certain diagnostic procedures, including obstetric ultrasound, X-Ray imaging, and treadmill cardiac stress tests, require a valid physician requisition and compliance with statutory medical regulations and pre-test safety screening.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-[#7D1238] mb-2">3. Educational Website Content</h2>
          <p>
            Health awareness guides, preparation checklists, and service overviews on this website are provided for patient convenience and education. They do not substitute for personalised clinical examination or medical advice from a qualified physician.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-[#7D1238] mb-2">4. Rescheduling &amp; Cancellations</h2>
          <p>
            If you need to adjust a fasting morning slot, ultrasound booking, or consultation time, please notify our reception desk ahead of your visit so we can reallocate your appointment smoothly.
          </p>
        </section>
      </div>
    </div>
  </article>
);

export const NotFoundPage: React.FC = () => (
  <section className="bg-[#FCFBF9] py-20 lg:py-28 relative overflow-hidden">
    <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center relative z-10">
      <div className="flex justify-center mb-6">
        <CircularScanMotif className="w-32 h-32" tone="light" />
      </div>
      <p className="text-xs font-semibold text-[#777DA7] tabular-nums">Error 404</p>
      <h1 className="text-3xl sm:text-5xl font-bold text-[#7D1238] mt-2 tracking-tight">
        This Diagnostic Page Could Not Be Found
      </h1>
      <p className="mt-4 text-base text-[#5C4E55] leading-relaxed max-w-xl mx-auto">
        The link you followed may have moved or been mistyped. Use the direct links below to reach our diagnostic services or schedule an appointment.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors"
        >
          <span>Return to Homepage</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/book-appointment"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#7D1238]/20 text-[#7D1238] hover:border-[#7D1238] text-sm font-semibold transition-colors"
        >
          <span>Book a Test</span>
        </Link>
      </div>
    </div>
  </section>
);
