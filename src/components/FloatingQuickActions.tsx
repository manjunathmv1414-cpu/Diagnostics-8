import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { CENTRE_CONTACT } from '../data/diagnosticsData';

export const FloatingQuickActions: React.FC = () => {
  const { pathname } = useRouter();

  if (pathname === '/book-appointment') {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <a
        href={CENTRE_CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="h-11 px-3.5 rounded-xl bg-[#EDF7F1] hover:bg-[#C6ECAE] text-[#290512] border border-[#94C9A9]/60 shadow-lg shadow-black/10 inline-flex items-center gap-2 text-xs font-semibold transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#7D1238]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <Link
        to="/book-appointment"
        className="h-11 px-4 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white shadow-lg shadow-[#7D1238]/25 inline-flex items-center gap-2 text-xs font-semibold transition-colors whitespace-nowrap"
      >
        <Calendar className="w-4 h-4 text-[#C6ECAE]" />
        <span>Book a Test</span>
      </Link>
    </div>
  );
};
