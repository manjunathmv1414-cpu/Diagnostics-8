import React, { useState, useEffect } from 'react';
import { Calendar, Check, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import {
  CENTRE_CONTACT,
  DIAGNOSTIC_SERVICES,
  DOCTORS,
  HEALTH_PACKAGES,
} from '../data/diagnosticsData';

const TIME_SLOTS = [
  '07:00 AM – 08:30 AM (Fasting Priority)',
  '08:30 AM – 10:30 AM',
  '10:30 AM – 12:30 PM',
  '01:00 PM – 03:30 PM',
  '03:30 PM – 06:00 PM',
  '06:00 PM – 07:30 PM',
];

export const AppointmentPage: React.FC = () => {
  const { searchParams } = useRouter();
  const initialService = searchParams.get('service') || 'blood-labs';
  const initialPackage = searchParams.get('package') || '';
  const initialDoctor = searchParams.get('doctor') || '';

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(
    DIAGNOSTIC_SERVICES.some((s) => s.id === initialService) ? initialService : 'blood-labs'
  );
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialPackage) {
      const pkg = HEALTH_PACKAGES.find((p) => p.id === initialPackage);
      if (pkg) {
        setServiceId('health-packages');
        setMessage((prev) => prev || `Enquiring / booking for: ${pkg.name}`);
      }
    }
    if (initialDoctor) {
      const doc = DOCTORS.find((d) => d.slug === initialDoctor);
      if (doc) {
        setServiceId('doctor-consultation');
        setMessage((prev) => prev || `Preferred physician: ${doc.name} (${doc.department})`);
      }
    }
  }, [initialPackage, initialDoctor]);

  const selectedService =
    DIAGNOSTIC_SERVICES.find((s) => s.id === serviceId) || DIAGNOSTIC_SERVICES[0];

  const validate = () => {
    const next: Record<string, string> = {};
    if (patientName.trim().length < 2) {
      next.patientName = 'Please enter the patient’s full name.';
    }
    if (!/^[+\d\s()-]{7,18}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone number so our desk can confirm your slot.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address for appointment & report updates.';
    }
    if (!preferredDate) {
      next.preferredDate = 'Please choose a preferred appointment date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = `SD-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(code);
  };

  return (
    <div className="bg-[#FCFBF9]">
      <section className="bg-[#4A0A21] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-white/70 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#C6ECAE]">Book an Appointment</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Schedule Your Diagnostic Visit
          </h1>
          <p className="mt-3 text-base text-white/80 max-w-2xl leading-relaxed">
            Request your preferred diagnostic service, date, and time window below. Our appointment desk confirms exact slot availability and any fasting or scan preparation instructions.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Form or Confirmation State */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#7D1238]/12 p-7 sm:p-10">
            {bookingRef ? (
              <div className="space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-[#EDF7F1] text-[#7D1238] flex items-center justify-center">
                  <Check className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#777DA7]">
                    Appointment Request Reference · <span className="tabular-nums text-[#7D1238]">{bookingRef}</span>
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#7D1238] mt-1.5">
                    Your Appointment Request Has Been Received
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#4E4148] leading-relaxed">
                    Thank you, <span className="font-semibold text-[#1D1519]">{patientName}</span>. Our care desk will reach out shortly at <span className="font-semibold tabular-nums">{phone}</span> to confirm your slot and share test-specific preparation guidance.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FCFBF9] border border-[#7D1238]/10 p-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C4E55]">Selected Service</span>
                    <span className="font-semibold text-[#1D1519] text-right">{selectedService.title}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C4E55]">Preferred Date</span>
                    <span className="font-semibold text-[#1D1519] tabular-nums">{preferredDate}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C4E55]">Preferred Time</span>
                    <span className="font-semibold text-[#1D1519] text-right">{preferredTime}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C4E55]">Email</span>
                    <span className="font-semibold text-[#1D1519]">{email}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setBookingRef(null);
                      setPatientName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-5 py-3 rounded-xl bg-[#7D1238] hover:bg-[#4A0A21] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Book Another Appointment
                  </button>
                  <Link
                    to="/"
                    className="text-sm font-semibold text-[#B63154] hover:text-[#7D1238]"
                  >
                    Return to Homepage
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-[#7D1238]">Patient &amp; Appointment Details</h2>
                  <p className="text-xs text-[#5C4E55] mt-1">
                    Fields marked with * are required so we can confirm your appointment cleanly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="appt-name" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Patient Name *
                    </label>
                    <input
                      id="appt-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full name of patient"
                      aria-invalid={Boolean(errors.patientName)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                    {errors.patientName && (
                      <p className="text-xs text-[#B63154] mt-1" role="alert">{errors.patientName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="appt-phone" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="appt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#B63154] mt-1" role="alert">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="appt-email" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="appt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="patient@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#B63154] mt-1" role="alert">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="appt-service" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Select Diagnostic Service *
                    </label>
                    <select
                      id="appt-service"
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none bg-white"
                    >
                      {DIAGNOSTIC_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="appt-date" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      id="appt-date"
                      type="date"
                      value={preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none tabular-nums"
                    />
                    {errors.preferredDate && (
                      <p className="text-xs text-[#B63154] mt-1" role="alert">{errors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="appt-time" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                      Preferred Time Window *
                    </label>
                    <select
                      id="appt-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none bg-white"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="appt-msg" className="block text-xs font-semibold text-[#3C2D34] mb-1.5">
                    Additional Message / Prescribed Tests (Optional)
                  </label>
                  <textarea
                    id="appt-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="List any specific blood tests, ultrasound region, physician referral notes, or senior mobility assistance needed..."
                    className="w-full p-3.5 rounded-xl border border-[#7D1238]/20 text-sm focus:border-[#B63154] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Submit Appointment Request</span>
                </button>
              </form>
            )}
          </div>

          {/* Contextual Preparation & Centre Information Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#EDF7F1] border border-[#94C9A9]/45 p-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7D1238] mb-2">
                <ShieldCheck className="w-4 h-4 text-[#7D1238]" />
                <span>Preparation Reminder · {selectedService.shortTitle}</span>
              </div>
              <h3 className="text-lg font-bold text-[#1D1519]">
                Helpful Tips Before You Arrive
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#3C2D34]">
                {selectedService.preparationChecklist.slice(0, 3).map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#7D1238] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-[#7D1238]/12 p-7 space-y-4">
              <h3 className="text-lg font-bold text-[#7D1238]">Need Immediate Assistance?</h3>
              <div className="space-y-3 text-sm text-[#4E4148]">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B63154] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#777DA7]">Direct Appointment Desk</p>
                    <a
                      href={CENTRE_CONTACT.phoneHref}
                      className="font-semibold text-[#1D1519] hover:text-[#7D1238] tabular-nums"
                    >
                      {CENTRE_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B63154] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#777DA7]">Centre Working Hours</p>
                    {CENTRE_CONTACT.hours.map((h) => (
                      <p key={h.days} className="text-xs text-[#3C2D34] mt-0.5">
                        <span className="font-medium">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B63154] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#777DA7]">Location</p>
                    <p className="text-xs text-[#3C2D34] mt-0.5">
                      {CENTRE_CONTACT.address}, {CENTRE_CONTACT.cityLine}
                    </p>
                  </div>
                </div>
              </div>
              <a
                href={CENTRE_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 rounded-xl border border-[#7D1238]/20 text-center text-xs font-semibold text-[#7D1238] hover:bg-[#7D1238]/5 transition-colors"
              >
                Message Care Desk on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
