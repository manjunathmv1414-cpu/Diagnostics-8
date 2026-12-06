import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { BLOG_ARTICLES } from '../data/diagnosticsData';
import { ResilientImage } from '../components/DiagnosticGraphics';

const BLOG_CATEGORIES = ['All', 'Preparation Guide', 'Diagnostic Guides', 'Cardiac Care', 'Preventive Health'] as const;

export const BlogPage: React.FC<{ slug?: string }> = ({ slug }) => {
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('All');

  // Individual Blog Article Page
  if (slug) {
    const article = BLOG_ARTICLES.find((a) => a.slug === slug);
    if (!article) {
      return (
        <section className="py-20 max-w-3xl mx-auto px-5 text-center">
          <h1 className="text-3xl font-bold text-[#7D1238]">Article Not Found</h1>
          <p className="mt-3 text-[#5C4E55]">
            Explore our health resources hub for diagnostic preparation guides and preventive care articles.
          </p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7D1238] text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Health Articles</span>
          </Link>
        </section>
      );
    }

    const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

    return (
      <article className="bg-[#FCFBF9]">
        <header className="bg-[#F5F2F3] border-b border-[#7D1238]/10 py-12 lg:py-18">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#777DA7] hover:text-[#7D1238] mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Health Resources &amp; Guides</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#777DA7]">
              <span className="text-[#7D1238] font-semibold">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7D1238] mt-3 leading-tight tracking-tight">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#4E4148] leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>

            <div className="mt-6 pt-5 border-t border-[#7D1238]/10 text-xs text-[#5C4E55]">
              Reviewed by <span className="font-semibold text-[#1D1519]">{article.author}</span> · {article.authorRole}
            </div>
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 lg:py-14">
          <div className="rounded-3xl overflow-hidden aspect-[16/9] mb-12 bg-[#EEF0F7]">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-full object-cover"
              fallbackLabel={article.title}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-6">
              <div className="rounded-2xl bg-white border border-[#7D1238]/12 p-6">
                <p className="text-xs font-bold text-[#7D1238] mb-3">Table of Contents</p>
                <nav aria-label="Article sections" className="space-y-2.5">
                  {article.sections.map((sec, i) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block text-sm text-[#4E4148] hover:text-[#7D1238] transition-colors leading-snug"
                    >
                      <span className="text-xs text-[#777DA7] mr-2 tabular-nums">0{i + 1}.</span>
                      {sec.heading}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl bg-[#7D1238] text-white p-6">
                <p className="text-xs font-medium text-[#C6ECAE]">Ready to Schedule?</p>
                <h2 className="text-lg font-bold mt-1">Book Your Diagnostic Visit</h2>
                <p className="text-xs text-white/80 mt-2 leading-relaxed">
                  Our care desk shares exact fasting and test preparation instructions when confirming your slot.
                </p>
                <Link
                  to="/book-appointment"
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#94C9A9] hover:bg-[#C6ECAE] text-[#290512] text-xs font-bold transition-colors"
                >
                  <span>Book a Test</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* Readable Prose Content */}
            <div className="lg:col-span-8 space-y-10">
              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-24">
                  <h2 className="text-2xl font-bold text-[#7D1238] mb-3">{sec.heading}</h2>
                  <div className="space-y-4 text-base text-[#3C2D34] leading-[1.75]">
                    {sec.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {sec.keyPoints && (
                    <ul className="mt-5 rounded-2xl bg-[#EDF7F1]/75 border border-[#94C9A9]/45 p-6 space-y-3 text-sm text-[#2D2126]">
                      {sec.keyPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#7D1238] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <p className="pt-6 border-t border-[#7D1238]/10 text-xs text-[#5C4E55]">
                Medical education note: This guide is intended for general patient preparation and awareness and does not replace personalised medical advice from your treating clinician.
              </p>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <section className="py-14 bg-[#F5F2F3] border-t border-[#7D1238]/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <h2 className="text-xl font-bold text-[#7D1238] mb-6">Related Health Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="group rounded-2xl bg-white border border-[#7D1238]/10 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#EEF0F7]">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackLabel={item.title}
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#777DA7]">
                        {item.category} · {item.readTime}
                      </p>
                      <h3 className="text-base font-bold text-[#1D1519] group-hover:text-[#7D1238] mt-1.5 leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#B63154]">
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    );
  }

  // Blog Hub Listing Page
  const visible =
    category === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === category);

  const [featured, ...rest] = visible;

  return (
    <div>
      <section className="bg-[#FCFBF9] border-b border-[#7D1238]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C4E55] mb-4">
            <Link to="/" className="hover:text-[#7D1238]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#7D1238]">Health Resources</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7D1238] max-w-3xl leading-tight tracking-tight">
            Health Education &amp; Diagnostic Preparation Guides
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4E4148] max-w-2xl leading-relaxed">
            Clear, physician-reviewed patient guides covering blood test preparation, ultrasound vs. X-Ray imaging, cardiac ECG/TMT readiness, and preventive care.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter health articles">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#7D1238] text-white'
                    : 'bg-[#F5F2F3] text-[#3C2D34] hover:bg-[#7D1238]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-22 bg-[#F5F2F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          {featured && (
            <Link
              to={`/blog/${featured.slug}`}
              className="group rounded-3xl bg-white border border-[#7D1238]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-6 relative min-h-[260px] overflow-hidden">
                <ResilientImage
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel={featured.title}
                />
              </div>
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-[#777DA7]">
                    <span className="text-[#7D1238] font-semibold">{featured.category}</span> · {featured.date} · {featured.readTime}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#7D1238] mt-2 leading-tight group-hover:text-[#B63154] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#5C4E55] leading-relaxed">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#7D1238]/10 flex items-center justify-between text-sm">
                  <span className="text-xs text-[#5C4E55]">By {featured.author}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#B63154]">
                    Read Guide <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {rest.map((article) => (
                <Link
                  key={article.slug}
                  to={`/blog/${article.slug}`}
                  className="group rounded-3xl bg-white border border-[#7D1238]/10 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#EEF0F7]">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackLabel={article.title}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#777DA7]">
                        {article.category} · {article.readTime}
                      </p>
                      <h3 className="text-lg font-bold text-[#7D1238] group-hover:text-[#B63154] mt-1.5 leading-snug transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#5C4E55] mt-2 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B63154]">
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
