import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { CENTRE_CONTACT } from '../data/diagnosticsData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Diagnostic Test Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || message.trim().length < 10) {
      setError('Please complete your name, phone number, and a brief enquiry message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="bg-[#FCFBF9]">
      <section className="bg-[#EEF0F7] border-b border-[#777DA7]/20 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
            <Link to="/" className="hover:text-[#7D1238]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#7D1238]">Contact Us</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7D1238] tracking-tight">
            Connect With Serenity Diagnostics
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4E4148] max-w-2xl leading-relaxed">
            Reach our patient care desk for test preparation advice, health package checklists, ultrasound scheduling, or directions to our diagnostic centre.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Cards & Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-white border border-[#7D1238]/12 p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#7D1238]">Centre Details</h2>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B63154] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#777DA7]">Address</p>
                  <p className="text-sm text-[#1D1519] mt-0.5 leading-relaxed">
                    {CENTRE_CONTACT.address}
                    <br />
                    {CENTRE_CONTACT.cityLine}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#B63154] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#777DA7]">Phone</p>
                  <a
                    href={CENTRE_CONTACT.phoneHref}
                    className="text-sm font-semibold text-[#1D1519] hover:text-[#7D1238] tabular-nums"
                  >
                    {CENTRE_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#B63154] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#777DA7]">Email</p>
                  <a
                    href={`mailto:${CENTRE_CONTACT.email}`}
                    className="text-sm font-medium text-[#1D1519] hover:text-[#7D1238] break-all"
                  >
                    {CENTRE_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#B63154] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#777DA7]">Working Hours</p>
                  <div className="mt-1 space-y-1 text-sm text-[#1D1519]">
                    {CENTRE_CONTACT.hours.map((h) => (
                      <p key={h.days}>
                        <span className="font-medium">{h.days}:</span>{' '}
                        <span className="text-[#5C4E55]">{h.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#7D1238]/10 flex flex-wrap gap-3">
                <a
                  href={CENTRE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-xs font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Centre</span>
                </a>
                <a
                  href={CENTRE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EDF7F1] hover:bg-[#C6ECAE] text-[#290512] text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>

            {/* Interactive Location Map Frame + Google Maps Directions */}
            <div className="rounded-3xl bg-white border border-[#7D1238]/12 overflow-hidden">
              <div className="aspect-[16/10] w-full bg-[#EEF0F7] relative">
                <iframe
                  title="Serenity Diagnostics Centre Location Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.585%2C12.965%2C77.610%2C12.982&layer=mapnik"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <span className="text-xs text-[#5C4E55]">Medical District · Accessible ground-level entry</span>
                <a
                  href={CENTRE_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7D1238] hover:text-[#B63154] whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#7D1238]/12 p-7 sm:p-10">
            {sent ? (
              <div className="py-8 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EDF7F1] text-[#7D1238] flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#7D1238]">Enquiry Sent Successfully</h2>
                <p className="text-sm sm:text-base text-[#4E4148] leading-relaxed">
                  Thank you, <span className="font-semibold text-[#1D1519]">{name}</span>. Our front desk has received your enquiry regarding <span className="font-semibold">{topic}</span> and will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#7D1238] text-white text-sm font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="text-2xl font-bold text-[#7D1238]">Send an Enquiry</h2>
                <p className="text-sm text-[#5C4E55]">
                  For test bookings with specific dates and time slots, you may also use our{' '}
                  <Link to="/book-appointment" className="text-[#B63154] font-semibold underline">
                    Appointment Booking page
                  </Link>
                  .
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-topic" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Enquiry Subject
                    </label>
                    <select
                      id="c-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none bg-white"
                    >
                      <option>Diagnostic Test Enquiry</option>
                      <option>Health Package Checklist &amp; Tariff</option>
                      <option>Ultrasound / X-Ray Preparation</option>
                      <option>Doctor Consultation Availability</option>
                      <option>Report Assistance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our diagnostic care desk help you?"
                    className="w-full p-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#B63154]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
