import React, { useState } from 'react';
import { ArrowRight, Expand, X } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { FACILITY_GALLERY } from '../data/diagnosticsData';
import { ResilientImage } from '../components/DiagnosticGraphics';

const AREAS = ['All', 'Reception', 'Laboratory', 'Imaging', 'Cardiac', 'Consultation'] as const;

export const FacilitiesPage: React.FC = () => {
  const [activeArea, setActiveArea] = useState<(typeof AREAS)[number]>('All');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const items =
    activeArea === 'All'
      ? FACILITY_GALLERY
      : FACILITY_GALLERY.filter((f) => f.area === activeArea);

  return (
    <div>
      <section className="bg-[#FCFBF9] border-b border-[#7D1238]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
            <Link to="/" className="hover:text-[#7D1238]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#7D1238]">Facilities &amp; Gallery</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#777DA7] mb-2">Inside Serenity Diagnostics</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7D1238] leading-tight tracking-tight">
                A Closer Look at Our Diagnostic Environment.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#4E4148] leading-relaxed">
                Explore our sunlit reception lounge, private blood collection bays, clinical pathology lab, ultrasound and digital X-Ray suites, cardiac rooms, and physician consultation spaces.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B63154] hover:bg-[#7D1238] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Schedule a Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter facility rooms">
            {AREAS.map((area) => (
              <button
                key={area}
                type="button"
                role="tab"
                aria-selected={activeArea === area}
                onClick={() => {
                  setActiveArea(area);
                  setSelectedIdx(null);
                }}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeArea === area
                    ? 'bg-[#7D1238] text-white'
                    : 'bg-[#F5F2F3] text-[#3C2D34] hover:bg-[#7D1238]/10'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-22 bg-[#F5F2F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`group rounded-3xl overflow-hidden bg-white border border-[#7D1238]/10 text-left flex flex-col cursor-pointer ${
                photo.aspect === 'wide' && activeArea === 'All' ? 'md:col-span-2' : ''
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF0F7]">
                <ResilientImage
                  src={photo.image}
                  alt={photo.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  fallbackLabel={photo.title}
                />
                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-[#777DA7]">{photo.area}</p>
                <h2 className="text-lg font-bold text-[#7D1238] mt-1">{photo.title}</h2>
                <p className="text-sm text-[#5C4E55] mt-1.5 leading-relaxed">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedIdx !== null && items[selectedIdx] && (
        <div
          className="fixed inset-0 z-50 bg-[#1D0A11]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#FCFBF9] rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <ResilientImage
                src={items[selectedIdx].image}
                alt={items[selectedIdx].imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={items[selectedIdx].title}
              />
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#777DA7]">{items[selectedIdx].area}</p>
                <h3 className="text-xl font-bold text-[#7D1238]">{items[selectedIdx].title}</h3>
                <p className="text-sm text-[#5C4E55] mt-1">{items[selectedIdx].caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedIdx((selectedIdx - 1 + items.length) % items.length)}
                  className="px-4 py-2 rounded-lg border border-[#7D1238]/20 text-xs font-semibold text-[#7D1238] cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((selectedIdx + 1) % items.length)}
                  className="px-4 py-2 rounded-lg bg-[#7D1238] text-xs font-semibold text-white cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
