import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { BrandEmblem } from './DiagnosticGraphics';
import { CENTRE_CONTACT, DIAGNOSTIC_SERVICES } from '../data/diagnosticsData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#290512] text-[#F5EDF0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 pr-0 lg:pr-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white font-bold text-xl tracking-tight mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <BrandEmblem className="w-8 h-8" inverted />
              <span>Serenity Diagnostics</span>
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              A contemporary diagnostic laboratory and medical imaging centre combining clinical precision, modern testing suites, and attentive patient communication.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={CENTRE_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact via WhatsApp"
                className="px-3.5 py-2 rounded-lg border border-white/15 text-xs font-medium text-white/90 hover:bg-white/10 transition-colors"
              >
                WhatsApp Desk
              </a>
              <a
                href={CENTRE_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open centre directions on Google Maps"
                className="px-3.5 py-2 rounded-lg border border-white/15 text-xs font-medium text-white/90 hover:bg-white/10 transition-colors inline-flex items-center gap-1.5"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#94C9A9]" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#C6ECAE] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/departments" className="hover:text-white transition-colors">Departments</Link></li>
              <li><Link to="/doctors" className="hover:text-white transition-colors">Doctors</Link></li>
              <li><Link to="/health-packages" className="hover:text-white transition-colors">Health Packages</Link></li>
              <li><Link to="/facilities" className="hover:text-white transition-colors">Facilities &amp; Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Health Resources</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Diagnostic Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#C6ECAE] mb-4">Diagnostic Services</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {DIAGNOSTIC_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to={service.path} className="hover:text-white transition-colors">
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/book-appointment" className="text-[#94C9A9] hover:text-[#C6ECAE] font-medium transition-colors">
                  Book an Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#C6ECAE] mb-4">Centre Contact</h3>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#94C9A9] mt-0.5 shrink-0" />
                <span>
                  {CENTRE_CONTACT.address}
                  <br />
                  {CENTRE_CONTACT.cityLine}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#94C9A9] shrink-0" />
                <a href={CENTRE_CONTACT.phoneHref} className="hover:text-white transition-colors tabular-nums">
                  {CENTRE_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#94C9A9] shrink-0" />
                <a href={`mailto:${CENTRE_CONTACT.email}`} className="hover:text-white transition-colors break-all">
                  {CENTRE_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#94C9A9] mt-0.5 shrink-0" />
                <div className="space-y-1">
                  {CENTRE_CONTACT.hours.map((item) => (
                    <div key={item.days} className="text-xs text-white/75">
                      <span className="text-white/95 font-medium">{item.days}:</span> {item.time}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {CENTRE_CONTACT.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/book-appointment" className="hover:text-white transition-colors">
              Appointment Requests
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
