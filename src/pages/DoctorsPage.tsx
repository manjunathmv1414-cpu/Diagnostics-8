import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Globe } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { DOCTORS } from '../data/diagnosticsData';
import { ResilientImage } from '../components/DiagnosticGraphics';

export const DoctorsPage: React.FC<{ slug?: string }> = ({ slug }) => {
  const [deptFilter, setDeptFilter] = useState('All');

  if (slug) {
    const doctor = DOCTORS.find((d) => d.slug === slug);
    if (!doctor) {
      return (
        <section className="py-20 max-w-3xl mx-auto px-5 text-center">
          <h1 className="text-3xl font-bold text-[#7D1238]">Doctor Profile Not Found</h1>
          <p className="mt-3 text-[#5C4E55]">
            Please explore our complete doctor consultation directory to view available specialists.
          </p>
          <Link
            to="/doctors"
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7D1238] text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Doctors Directory</span>
          </Link>
        </section>
      );
    }

    return (
      <div className="bg-[#FCFBF9]">
        <section className="py-12 lg:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#777DA7] hover:text-[#7D1238] mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Consulting Doctors</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden bg-[#F5F2F3] aspect-[3/3.8] border border-[#7D1238]/10">
                  <ResilientImage
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={doctor.name}
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-medium text-[#777DA7]">
                    {doctor.department} · {doctor.consultationType}
                  </p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-[#7D1238] mt-2">
                    {doctor.name}
                  </h1>
                  <p className="text-base font-semibold text-[#3C2D34] mt-1">
                    {doctor.credentials}
                  </p>
                  <p className="text-sm text-[#B63154] font-medium mt-1">{doctor.specialty}</p>
                </div>

                <p className="text-base text-[#4E4148] leading-relaxed">{doctor.bio}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#7D1238]/10">
                  <div className="rounded-2xl bg-white border border-[#7D1238]/10 p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#7D1238] mb-1.5">
                      <Clock className="w-4 h-4 text-[#94C9A9]" />
                      <span>Consultation Availability</span>
                    </div>
                    <p className="text-sm text-[#3C2D34]">{doctor.availability}</p>
                    <p className="text-xs text-[#5C4E55] mt-1">
                      Exact slot confirmed upon booking request.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#7D1238]/10 p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#7D1238] mb-1.5">
                      <Globe className="w-4 h-4 text-[#777DA7]" />
                      <span>Consultation Languages</span>
                    </div>
                    <p className="text-sm text-[#3C2D34]">{doctor.languages.join(' · ')}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#7D1238]/10">
                  <h2 className="text-sm font-bold text-[#7D1238] mb-3">Clinical Focus Areas</h2>
                  <ul className="space-y-2.5 text-sm text-[#3C2D34]">
                    {doctor.clinicalFocus.map((area) => (
                      <li key={area} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#94C9A9] shrink-0 mt-0.5" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/book-appointment?service=doctor-consultation&doctor=${doctor.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Consultation With {doctor.name}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const departmentTabs = ['All', 'Pathology', 'Radiology', 'General Medicine', 'Cardiology'];
  const filteredDoctors =
    deptFilter === 'All'
      ? DOCTORS
      : DOCTORS.filter((d) => d.department === deptFilter);

  return (
    <div>
      <section className="bg-[#F5F2F3] border-b border-[#7D1238]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
            <Link to="/" className="hover:text-[#7D1238]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#7D1238]">Doctor Consultation</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7D1238] max-w-3xl leading-tight tracking-tight">
            Doctor Consultation &amp; Clinical Leadership
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4E4148] max-w-2xl leading-relaxed">
            Connect diagnostic reports with thoughtful physician conversations. Filter by department to explore consultation availability and request an appointment.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter doctors by department">
            {departmentTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={deptFilter === tab}
                onClick={() => setDeptFilter(tab)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  deptFilter === tab
                    ? 'bg-[#7D1238] text-white'
                    : 'bg-white text-[#3C2D34] border border-[#7D1238]/12 hover:border-[#7D1238]/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-22 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.slug}
              className="rounded-3xl bg-white border border-[#7D1238]/10 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
            >
              <div className="sm:col-span-5 relative min-h-[240px] bg-[#F5F2F3]">
                <ResilientImage
                  src={doc.image}
                  alt={doc.imageAlt}
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={doc.name}
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#777DA7]">{doc.department}</p>
                  <h2 className="text-xl font-bold text-[#7D1238] mt-1">{doc.name}</h2>
                  <p className="text-xs font-semibold text-[#3C2D34] mt-0.5">{doc.credentials}</p>
                  <p className="text-sm text-[#5C4E55] mt-2 leading-relaxed">{doc.specialty}</p>
                  <p className="text-xs text-[#5C4E55] mt-3 inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#7D1238]" />
                    <span>{doc.availability}</span>
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#7D1238]/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/doctors/${doc.slug}`}
                    className="text-xs font-semibold text-[#7D1238] hover:text-[#B63154]"
                  >
                    Full Profile
                  </Link>
                  <Link
                    to={`/book-appointment?service=doctor-consultation&doctor=${doc.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B63154] hover:bg-[#7D1238] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
