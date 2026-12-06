import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { DEPARTMENTS, DOCTORS } from '../data/diagnosticsData';
import { ResilientImage } from '../components/DiagnosticGraphics';

export const DepartmentsPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#EEF0F7] border-b border-[#777DA7]/20 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
            <Link to="/" className="hover:text-[#7D1238]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#7D1238]">Departments</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7D1238] max-w-3xl leading-tight tracking-tight">
            Clinical Departments Built Around Coordinated Diagnostics
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4E4148] max-w-2xl leading-relaxed">
            Each department aligns specialised testing suites, structured reporting standards, and consulting medical expertise so your diagnostic pathway remains seamless.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-22 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {DEPARTMENTS.map((dept, idx) => {
            const deptDoctor = DOCTORS.find(
              (d) =>
                d.department.toLowerCase() === dept.id.toLowerCase() ||
                (dept.id === 'general-medicine' && d.department === 'General Medicine')
            );

            return (
              <article
                key={dept.id}
                className="rounded-3xl bg-white border border-[#7D1238]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div
                  className={`lg:col-span-5 relative min-h-[260px] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <ResilientImage
                    src={dept.image}
                    alt={dept.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={dept.name}
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#777DA7]">
                      0{idx + 1} · {dept.subtitle}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#7D1238] mt-1.5">
                      {dept.name}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-[#4E4148] leading-relaxed">
                      {dept.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[#7D1238]/10">
                      <p className="text-xs font-semibold text-[#7D1238] mb-3">
                        Available Diagnostic Support
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#3C2D34]">
                        {dept.diagnosticSupport.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#94C9A9] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {deptDoctor && (
                      <div className="mt-5 p-4 rounded-xl bg-[#FCFBF9] border border-[#7D1238]/10 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-[#777DA7]">Department Specialist</p>
                          <p className="text-sm font-bold text-[#1D1519]">
                            {deptDoctor.name} · <span className="font-normal text-[#5C4E55]">{deptDoctor.credentials}</span>
                          </p>
                        </div>
                        <Link
                          to={`/doctors/${deptDoctor.slug}`}
                          className="text-xs font-semibold text-[#7D1238] hover:text-[#B63154] whitespace-nowrap"
                        >
                          View Profile
                        </Link>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#7D1238]/10 flex flex-wrap items-center gap-4">
                    <Link
                      to={dept.relatedServicePath}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>{dept.relatedServiceLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/book-appointment"
                      className="text-sm font-semibold text-[#B63154] hover:text-[#7D1238]"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
