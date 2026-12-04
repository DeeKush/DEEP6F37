import React, { memo } from 'react';
import { Copy, Check, ExternalLink, ChevronRight, CalendarCheck, UserCheck } from 'lucide-react';
import {
  REFERRAL_CODE,
  APPLY_URL,
  LAST_VERIFIED,
  AUTHOR_NAME,
  AUTHOR_ROLE,
} from '../constants';
import { GUIDE_ROUTES } from '../data/guides';
import { trackEvent } from '../utils/analytics';
import FAQ from './sections/FAQ';

const GuidePage = memo(({ guide, onCopy, hasCopied, onNavigate }) => {
  const relatedGuides = (guide.relatedPaths || [])
    .map((path) => GUIDE_ROUTES.find((g) => g.path === path))
    .filter(Boolean);

  return (
    <article className="bg-bg-primary">
      {/* Header & Answer-First Section */}
      <section className="py-10 md:py-16 border-b border-border-color bg-bg-primary">
        <div className="max-w-[960px] mx-auto w-[calc(100%-40px)] space-y-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-text-secondary">
            <a
              href="/"
              onClick={(e) => onNavigate(e, '/')}
              className="hover:text-scaler-blue font-medium"
            >
              Home
            </a>
            <ChevronRight size={13} />
            <span className="text-text-primary font-semibold">{guide.shortTitle}</span>
          </nav>

          <div>
            <span className="text-xs font-bold tracking-widest text-scaler-blue uppercase block mb-2">
              {guide.eyebrow}
            </span>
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
              Last Reviewed: {LAST_VERIFIED}
            </span>
          </div>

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

          {/* Compact Referral Conversion Strip */}
          <div className="bg-bg-secondary border border-border-color rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="text-[0.65rem] font-bold uppercase tracking-wider text-text-secondary block">
                NSET Referral Code
              </span>
              <span className="font-code text-xl sm:text-2xl font-extrabold text-text-primary tracking-widest">
                {REFERRAL_CODE}
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onCopy(`guide_${guide.path}`)}
                aria-label={`Copy referral code ${REFERRAL_CODE}`}
                className="flex-1 sm:flex-initial h-10 px-4 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {hasCopied ? <Check size={13} /> : <Copy size={13} />}
                {hasCopied ? 'Code Copied!' : 'Copy Referral Code'}
              </button>
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('click_registration', {
                    placement: `guide_${guide.path}`,
                    destination: APPLY_URL,
                  })
                }
                className="flex-1 sm:flex-initial h-10 px-4 rounded-lg bg-white border border-border-color hover:bg-bg-primary text-text-primary text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                Official Registration <ExternalLink size={12} />
              </a>
            </div>
          </div>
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

              {section.table && (
                <div className="overflow-x-auto bg-white border border-border-color rounded-2xl shadow-sst">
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
              <FAQ standalone />
            </div>
          )}

          {/* Authoritative Sources & Editorial Note */}
          <div className="bg-white border border-border-color rounded-2xl p-6 space-y-4 shadow-sst">
            <h2 className="font-heading text-base font-bold text-text-primary">
              Official Sources &amp; Editorial Note
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed">
              This page is written independently by {AUTHOR_NAME} ({AUTHOR_ROLE}). Admission rules, NSET format, fees, and referral terms can change—verify current policies directly via Scaler’s official pages:
            </p>
            <ul className="flex flex-wrap gap-3 text-xs">
              {guide.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('external_link_click', { url: src.url })}
                    className="inline-flex items-center gap-1 text-scaler-blue font-semibold hover:underline"
                  >
                    {src.label} <ExternalLink size={11} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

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
                    <span className="text-[0.65rem] font-bold uppercase tracking-wider text-scaler-blue block mb-1">
                      {rel.eyebrow}
                    </span>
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
