import React, { useState } from 'react';
import { ArrowRight, Check, Clock, ShieldCheck } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { HEALTH_PACKAGES } from '../data/diagnosticsData';
import { ResilientImage } from '../components/DiagnosticGraphics';

const CATEGORIES = ['All', 'Individual', 'Comprehensive', 'Women', 'Senior', 'Family'] as const;

export const HealthPackagesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedPkgName, setSelectedPkgName] = useState(HEALTH_PACKAGES[0].name);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visiblePackages =
    selectedCategory === 'All'
      ? HEALTH_PACKAGES
      : HEALTH_PACKAGES.filter((p) => p.category === selectedCategory);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7) {
      setError('Please enter your name and a valid contact phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Editorial Header */}
      <section className="bg-[#F3FBE9] border-b border-[#94C9A9]/40 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
            <Link to="/" className="hover:text-[#7D1238]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#7D1238]">Health Packages</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#7D1238] mb-2">Preventive Care Collection</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7D1238] leading-tight tracking-tight">
                Make Preventive Health a Priority.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#4E4148] leading-relaxed max-w-2xl">
                Structured preventive health check-ups designed for adults, women, seniors, and families. Every enquiry includes a confirmed test checklist, fasting preparation guidance, and transparent package tariff before booking.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <a
                href="#package-enquiry"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Request Package Details</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Interactive Category Filter Controls */}
          <div className="mt-10 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter health packages">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#7D1238] text-white'
                      : 'bg-white text-[#3C2D34] border border-[#7D1238]/12 hover:border-[#7D1238]/40'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : `${cat} Care`}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages Showcase */}
      <section className="py-16 lg:py-22 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          {visiblePackages.map((pkg, idx) => (
            <article
              key={pkg.id}
              className={`rounded-3xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch ${
                pkg.surfaceTone === 'lime'
                  ? 'bg-[#F3FBE9]/80 border-[#94C9A9]/45'
                  : pkg.surfaceTone === 'mint'
                  ? 'bg-[#EDF7F1]/80 border-[#94C9A9]/45'
                  : pkg.surfaceTone === 'lavender'
                  ? 'bg-[#EEF0F7]/80 border-[#777DA7]/25'
                  : 'bg-white border-[#7D1238]/12'
              }`}
            >
              <div
                className={`lg:col-span-5 relative min-h-[240px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <ResilientImage
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={pkg.name}
                />
              </div>

              <div
                className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#777DA7]">
                    <span>{pkg.category} Care</span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.subtitle}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#7D1238] mt-2">
                    {pkg.name}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#4E4148] leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {pkg.focusAreas.map((area) => (
                      <div key={area} className="flex items-start gap-2.5 text-sm text-[#2D2126]">
                        <Check className="w-4 h-4 text-[#7D1238] shrink-0 mt-0.5" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#7D1238]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 text-xs text-[#5C4E55]">
                    <p className="inline-flex items-center gap-1.5 font-medium text-[#3C2D34]">
                      <Clock className="w-3.5 h-3.5 text-[#7D1238]" />
                      <span>{pkg.preparationNote}</span>
                    </p>
                    <p>{pkg.pricingNote}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href="#package-enquiry"
                      onClick={() => setSelectedPkgName(pkg.name)}
                      className="px-4 py-2.5 rounded-xl border border-[#7D1238]/25 text-xs font-semibold text-[#7D1238] hover:bg-[#7D1238]/5 transition-colors whitespace-nowrap"
                    >
                      Enquire
                    </a>
                    <Link
                      to={`/book-appointment?service=health-packages&package=${pkg.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Book Check-up</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Package Enquiry Form */}
      <section id="package-enquiry" className="py-16 lg:py-22 bg-[#4A0A21] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#C6ECAE] mb-2">Package Guidance</p>
            <h2 className="text-3xl font-bold text-white leading-tight">
              Request Confirmed Test Inclusions &amp; Current Tariff
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              Tell us which health check-up category you are considering—or share the age group and goals for your household—and our care team will share the full confirmed test breakdown.
            </p>
            <div className="mt-6 space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#94C9A9] shrink-0 mt-1" />
                <span>Clear fasting and medication preparation checklist included.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#94C9A9] shrink-0 mt-1" />
                <span>Coordinated morning appointments for individuals and families.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FCFBF9] text-[#1D1519] rounded-3xl p-7 sm:p-9">
            {submitted ? (
              <div className="py-6 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EDF7F1] text-[#7D1238] flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#7D1238]">
                  Package Enquiry Received
                </h3>
                <p className="text-sm sm:text-base text-[#4E4148] leading-relaxed">
                  Thank you, <span className="font-semibold text-[#1D1519]">{name}</span>. Our preventive care coordinator will contact you at <span className="font-semibold tabular-nums">{phone}</span> with confirmed inclusions and tariff details for <span className="font-semibold text-[#7D1238]">{selectedPkgName}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#7D1238] text-white text-sm font-semibold cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-[#7D1238]">Health Package Enquiry Form</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pkg-name" className="block text-xs font-medium text-[#3C2D34] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="pkg-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="pkg-phone" className="block text-xs font-medium text-[#3C2D34] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="pkg-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pkg-email" className="block text-xs font-medium text-[#3C2D34] mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      id="pkg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="pkg-select" className="block text-xs font-medium text-[#3C2D34] mb-1.5">
                      Package Category
                    </label>
                    <select
                      id="pkg-select"
                      value={selectedPkgName}
                      onChange={(e) => setSelectedPkgName(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    >
                      {HEALTH_PACKAGES.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="pkg-notes" className="block text-xs font-medium text-[#3C2D34] mb-1.5">
                    Questions or Number of Family Members
                  </label>
                  <textarea
                    id="pkg-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred timing or any specific tests you would like confirmed..."
                    className="w-full p-3.5 rounded-lg border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#B63154]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Send Package Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
