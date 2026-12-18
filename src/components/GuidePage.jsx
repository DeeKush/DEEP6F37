import React, { memo } from 'react';
import { ExternalLink, ChevronRight, CalendarCheck, UserCheck } from 'lucide-react';
import {
  AUTHOR_NAME,
  AUTHOR_ROLE,
} from '../constants';
import { GUIDE_ROUTES } from '../data/guides';
import FAQ from './sections/FAQ';
import ReferralCard from './ReferralCard';

const GuidePage = memo(({ guide, onCopy, copiedCode, onNavigate }) => {
  const parentGuide = GUIDE_ROUTES.find((item) => item.path === guide.parentPath);
  const date = guide.lastReviewed;
  const reviewedLabel = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
  const relatedGuides = (guide.relatedPaths || [])
    .map((path) => GUIDE_ROUTES.find((g) => g.path === path))
    .filter(Boolean);

  return (
    <article className="bg-bg-primary">
      {/* Header & Answer-First Section */}
      <section className="py-6 md:py-16 border-b border-border-color bg-bg-primary">
        <div className="max-w-[960px] mx-auto w-[calc(100%-40px)] space-y-4 sm:space-y-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-text-secondary">
            <a
              href="/"
              onClick={(e) => onNavigate(e, '/')}
              className="hover:text-scaler-blue font-medium"
            >
              Home
            </a>
            <ChevronRight size={13} />
            {parentGuide && <>
              <a href={parentGuide.path} onClick={(e) => onNavigate(e, parentGuide.path)} className="hover:underline">{parentGuide.shortTitle}</a>
              <ChevronRight aria-hidden="true" size={13} />
            </>}
            <span className="text-text-primary font-semibold" aria-current="page">{guide.shortTitle}</span>
          </nav>

          <div>
            <h1 className="font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold text-text-primary tracking-tight leading-[1.12]">
              {guide.h1}
            </h1>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-text-secondary border-y border-border-color py-3">
            <span className="inline-flex items-center gap-1.5">
              <UserCheck size={14} className="text-scaler-blue" />
              Written by {AUTHOR_NAME} ({AUTHOR_ROLE})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck size={14} className="text-scaler-blue" />
              Last reviewed <time dateTime={date}>{reviewedLabel}</time>
            </span>
          </div>

          {guide.showReferral && (
            <ReferralCard programme={guide.programme} copiedCode={copiedCode} onCopy={onCopy} location="referral_guide" />
          )}
          {/* Answer-First AEO Card */}
          <div className="rounded-xl border border-scaler-blue/20 bg-[#F0F5FF]/70 p-5 space-y-2">
            <h2 className="font-heading text-sm sm:text-base font-bold text-text-primary">
              {guide.answerFirst.question}
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              {guide.answerFirst.answer}
            </p>
          </div>

          {/* Key Facts Strip */}
          {guide.highlights?.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {guide.highlights.map((item) => (
                <div
                  key={item.label}
                  className="bg-bg-secondary border border-border-color rounded-xl p-3.5"
                >
                  <span className="block text-[0.65rem] font-bold uppercase tracking-wider text-text-secondary">
                    {item.label}
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-text-primary mt-1">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-10 md:py-14 border-b border-border-color bg-bg-secondary/50">
        <div className="max-w-[960px] mx-auto w-[calc(100%-40px)] space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-text-primary">
                {section.heading}
              </h2>

              {section.paragraphs?.map((para, idx) => (
                <p key={idx} className="text-sm text-text-secondary leading-relaxed max-w-[78ch]">
                  {para}
                </p>
              ))}

              {section.ordered && (
                <ol className="space-y-3 list-decimal list-inside bg-white border border-border-color rounded-2xl p-5 sm:p-6 shadow-sst">
                  {section.ordered.map((step, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              )}

              {section.bullets && (
                <ul className="space-y-2.5 list-disc list-inside bg-white border border-border-color rounded-2xl p-5 sm:p-6 shadow-sst">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {section.link && (
                <a
                  href={section.link.url}
                  onClick={section.link.url.startsWith('/') ? (e) => onNavigate(e, section.link.url) : undefined}
                  data-cta-location="guide_content"
                  data-programme={section.link.programme || guide.programme}
                  data-preparation-resource={section.link.resource || (guide.path === '/scaler-nset-exam-guide/' ? 'official_nset_guide' : undefined)}
                  data-contact={section.link.contact ? 'true' : undefined}
                  className="inline-block font-semibold text-scaler-blue underline"
                >
                  {section.link.label}
                </a>
              )}

              {section.table && (
                <div className="overflow-x-auto bg-white border border-border-color rounded-2xl shadow-sst" role="region" aria-label={section.heading} tabIndex={0}>
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-bg-secondary border-b border-border-color">
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="p-3.5 font-heading font-bold text-text-primary"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`p-3.5 text-text-secondary align-top ${
                                cIdx === 0 ? 'font-semibold text-text-primary' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {guide.includeFullFaq && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-text-primary">
                All Questions &amp; Answers
              </h2>
              <FAQ standalone onNavigate={onNavigate} />
            </div>
          )}

          {/* Authoritative Sources & Editorial Note */}
          {guide.sources.length > 0 && <div className="bg-white border border-border-color rounded-2xl p-6 space-y-4 shadow-sst">
            <h2 className="font-heading text-base font-bold text-text-primary">
              Official Sources &amp; Editorial Note
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed">
              Use the official sources to confirm current information and terms.
            </p>
            <ul className="flex flex-wrap gap-3 text-xs">
              {guide.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta-location="guide_sources"
                    data-programme={guide.programme}
                    className="inline-flex items-center gap-1 text-scaler-blue font-semibold hover:underline"
                  >
                    {src.label} <ExternalLink size={11} />
                  </a>
                </li>
              ))}
            </ul>
          </div>}

          {/* Related Guides */}
          {relatedGuides.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-heading text-base font-bold text-text-primary">
                Related Student Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedGuides.map((rel) => (
                  <a
                    key={rel.path}
                    href={rel.path}
                    onClick={(e) => onNavigate(e, rel.path)}
                    className="bg-white border border-border-color hover:border-scaler-blue/50 rounded-xl p-4 shadow-sst transition-colors"
                  >
                    <span className="font-heading text-xs font-bold text-text-primary block">
                      {rel.shortTitle} &rarr;
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </article>
  );
});

GuidePage.displayName = 'GuidePage';
export default GuidePage;
