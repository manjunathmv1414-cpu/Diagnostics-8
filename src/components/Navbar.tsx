import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { BrandEmblem, ServiceVisualIcon } from './DiagnosticGraphics';
import { CENTRE_CONTACT, DIAGNOSTIC_SERVICES } from '../data/diagnosticsData';

export const Navbar: React.FC = () => {
  const { pathname } = useRouter();
  const [openMenu, setOpenMenu] = useState<'services' | 'resources' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isServiceActive = pathname.startsWith('/services/');
  const isResourceActive =
    pathname === '/about' ||
    pathname === '/facilities' ||
    pathname.startsWith('/blog') ||
    pathname === '/contact';

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-[#FCFBF9]/95 backdrop-blur-md border-b border-[#7D1238]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#7D1238] font-bold text-lg tracking-tight whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <BrandEmblem className="w-7 h-7 shrink-0" />
          <span>Serenity Diagnostics</span>
        </Link>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3C2D34]" aria-label="Primary navigation">
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              aria-expanded={openMenu === 'services'}
              className={`inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isServiceActive || openMenu === 'services'
                  ? 'text-[#7D1238] font-semibold'
                  : 'hover:text-[#7D1238]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'services' ? 'rotate-180 text-[#B63154]' : ''
                }`}
              />
            </button>
          </div>

          <Link
            to="/health-packages"
            className={`py-2 transition-colors whitespace-nowrap shrink-0 ${
              pathname === '/health-packages'
                ? 'text-[#7D1238] font-semibold'
                : 'hover:text-[#7D1238]'
            }`}
          >
            Packages
          </Link>

          <Link
            to="/departments"
            className={`py-2 transition-colors whitespace-nowrap shrink-0 ${
              pathname === '/departments'
                ? 'text-[#7D1238] font-semibold'
                : 'hover:text-[#7D1238]'
            }`}
          >
            Departments
          </Link>

          <Link
            to="/doctors"
            className={`py-2 transition-colors whitespace-nowrap shrink-0 ${
              pathname.startsWith('/doctors')
                ? 'text-[#7D1238] font-semibold'
                : 'hover:text-[#7D1238]'
            }`}
          >
            Doctors
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              aria-expanded={openMenu === 'resources'}
              className={`inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isResourceActive || openMenu === 'resources'
                  ? 'text-[#7D1238] font-semibold'
                  : 'hover:text-[#7D1238]'
              }`}
            >
              <span>Centre</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'resources' ? 'rotate-180 text-[#B63154]' : ''
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/book-appointment"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Book a Test
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#7D1238]/15 text-[#7D1238] hover:bg-[#7D1238]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Structured Mega Dropdown for Diagnostic Services */}
      {openMenu === 'services' && (
        <div className="hidden lg:block absolute inset-x-0 top-full bg-[#FCFBF9] border-b border-[#7D1238]/12 shadow-xl shadow-[#7D1238]/5">
          <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8">
            <div className="col-span-4 pr-6 border-r border-[#7D1238]/10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#777DA7] mb-2">Diagnostic Capabilities</p>
                <h3 className="text-xl font-bold text-[#7D1238] mb-3">
                  Seven specialised services under one roof.
                </h3>
                <p className="text-sm text-[#5C4E55] leading-relaxed">
                  From automated clinical blood pathology to high-resolution ultrasound, digital radiography, and supervised cardiac stress assessments.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#7D1238]/10">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#B63154] hover:text-[#7D1238] transition-colors"
                >
                  <span>Schedule a multi-service visit</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="col-span-8 grid grid-cols-2 gap-x-6 gap-y-3">
              {DIAGNOSTIC_SERVICES.map((service) => (
                <Link
                  key={service.id}
                  to={service.path}
                  className="group flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#F5F2F3] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#7D1238]/6 text-[#7D1238] group-hover:bg-[#7D1238] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <ServiceVisualIcon serviceId={service.id} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#1D1519] group-hover:text-[#7D1238] transition-colors">
                        {service.shortTitle}
                      </span>
                      <span className="text-xs text-[#777DA7]">{service.category}</span>
                    </div>
                    <p className="text-xs text-[#5C4E55] mt-0.5 line-clamp-2 leading-relaxed">
                      {service.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Structured Dropdown for Centre & Resources */}
      {openMenu === 'resources' && (
        <div className="hidden lg:block absolute inset-x-0 top-full bg-[#FCFBF9] border-b border-[#7D1238]/12 shadow-xl shadow-[#7D1238]/5">
          <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-4 gap-6">
            <Link to="/about" className="p-4 rounded-xl hover:bg-[#F5F2F3] transition-colors group">
              <p className="text-sm font-semibold text-[#1D1519] group-hover:text-[#7D1238]">About Us</p>
              <p className="text-xs text-[#5C4E55] mt-1 leading-relaxed">
                Our clinical mission, quality approach, and patient care philosophy.
              </p>
            </Link>
            <Link to="/facilities" className="p-4 rounded-xl hover:bg-[#F5F2F3] transition-colors group">
              <p className="text-sm font-semibold text-[#1D1519] group-hover:text-[#7D1238]">Facilities &amp; Gallery</p>
              <p className="text-xs text-[#5C4E55] mt-1 leading-relaxed">
                Step inside our laboratory, ultrasound, digital X-Ray, and cardiac suites.
              </p>
            </Link>
            <Link to="/blog" className="p-4 rounded-xl hover:bg-[#F5F2F3] transition-colors group">
              <p className="text-sm font-semibold text-[#1D1519] group-hover:text-[#7D1238]">Health Resources</p>
              <p className="text-xs text-[#5C4E55] mt-1 leading-relaxed">
                Diagnostic test guides, fasting preparation tips, and preventive articles.
              </p>
            </Link>
            <Link to="/contact" className="p-4 rounded-xl hover:bg-[#F5F2F3] transition-colors group">
              <p className="text-sm font-semibold text-[#1D1519] group-hover:text-[#7D1238]">Contact &amp; Location</p>
              <p className="text-xs text-[#5C4E55] mt-1 leading-relaxed">
                Address, working hours, directions, and direct patient enquiry desk.
              </p>
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#7D1238]/10 bg-[#FCFBF9] max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-5 py-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#777DA7] mb-3">Diagnostic Services</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DIAGNOSTIC_SERVICES.map((service) => (
                  <Link
                    key={service.id}
                    to={service.path}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#F5F2F3] text-sm font-medium text-[#1D1519]"
                  >
                    <ServiceVisualIcon serviceId={service.id} className="w-4 h-4 text-[#7D1238]" />
                    <span>{service.shortTitle}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-[#7D1238]/10 pt-5 grid grid-cols-2 gap-3 text-sm font-medium text-[#3C2D34]">
              <Link to="/departments" className="py-2 hover:text-[#7D1238]">Departments</Link>
              <Link to="/doctors" className="py-2 hover:text-[#7D1238]">Doctors</Link>
              <Link to="/about" className="py-2 hover:text-[#7D1238]">About Us</Link>
              <Link to="/facilities" className="py-2 hover:text-[#7D1238]">Facilities</Link>
              <Link to="/blog" className="py-2 hover:text-[#7D1238]">Health Resources</Link>
              <Link to="/contact" className="py-2 hover:text-[#7D1238]">Contact Us</Link>
            </div>

            <div className="border-t border-[#7D1238]/10 pt-5 flex flex-col gap-3">
              <Link
                to="/book-appointment"
                className="w-full py-3 rounded-lg bg-[#B63154] text-white text-center text-sm font-semibold"
              >
                Book an Appointment
              </Link>
              <a
                href={CENTRE_CONTACT.phoneHref}
                className="w-full py-3 rounded-lg border border-[#7D1238]/20 text-[#7D1238] text-center text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>{CENTRE_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
