import React, { memo } from 'react';
import { LAST_VERIFIED, APPLY_URL, ADMISSION_URL, OFFICIAL_FAQ_URL, AUTHOR_NAME } from '../constants';
import { GUIDE_ROUTES } from '../data/guides';
import { trackEvent } from '../utils/analytics';

const Footer = memo(({ onNavigate }) => (
  <footer className="py-12 border-t border-border-color bg-bg-secondary text-xs text-text-secondary">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-5 space-y-3">
        <div className="font-heading font-extrabold text-[1rem] text-text-primary flex items-center gap-2">
          <span className="w-5 h-5 bg-scaler-blue rounded flex items-center justify-center text-[0.6rem] text-white font-black shrink-0">
            S
          </span>
          Scaler NSET Referral Guide
        </div>
        <p className="leading-relaxed max-w-sm text-xs">
          Written by {AUTHOR_NAME}, a first-year student at Scaler School of Technology in Bengaluru, India, to help NSET applicants understand the registration flow and check referral code DEEP6F37.
        </p>
        <p className="text-xs text-text-secondary">
          Last Reviewed: <strong className="text-text-primary font-bold">{LAST_VERIFIED}</strong>
        </p>
      </div>

      <div className="md:col-span-4 space-y-3">
        <p className="font-heading font-bold text-text-primary uppercase tracking-wider text-[0.7rem]">
          Guides &amp; Resources
        </p>
        <nav aria-label="Footer guides" className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <a
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            className="hover:text-scaler-blue transition-colors"
          >
            Home
          </a>
          {GUIDE_ROUTES.map((guide) => (
            <a
              key={guide.path}
              href={guide.path}
              onClick={(e) => onNavigate(e, guide.path)}
              className="hover:text-scaler-blue transition-colors"
            >
              {guide.shortTitle}
            </a>
          ))}
        </nav>
      </div>

      <div className="md:col-span-3 space-y-3">
        <p className="font-heading font-bold text-text-primary uppercase tracking-wider text-[0.7rem]">
          Official Scaler Links
        </p>
        <nav aria-label="Official Scaler links" className="flex flex-col gap-2 text-xs">
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('external_link_click', { url: APPLY_URL })}
            className="hover:text-scaler-blue transition-colors"
          >
            Official SST Website
          </a>
          <a
            href={ADMISSION_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('external_link_click', { url: ADMISSION_URL })}
            className="hover:text-scaler-blue transition-colors"
          >
            SST Admission Process
          </a>
          <a
            href={OFFICIAL_FAQ_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('external_link_click', { url: OFFICIAL_FAQ_URL })}
            className="hover:text-scaler-blue transition-colors"
          >
            Official SST FAQs
          </a>
        </nav>
      </div>
    </div>

    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] border-t border-border-color mt-8 pt-6 text-left">
      <p className="font-heading font-bold text-text-primary text-[0.7rem] uppercase tracking-wider mb-1.5">
        Independent Student Resource Disclaimer
      </p>
      <p className="text-xs text-text-secondary leading-relaxed max-w-3xl">
        This website is maintained independently by an SST student and is not operated, endorsed, sponsored, or officially managed by Scaler or Scaler School of Technology. Referral benefits, eligibility terms, registration fees, and admission criteria are controlled exclusively by Scaler and may change without notice—always confirm final details on the official Scaler portal before payment.
      </p>
    </div>

    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] mt-4 text-left text-xs text-text-secondary">
      &copy; {new Date().getFullYear()} Scaler NSET Referral Guide. Maintained by {AUTHOR_NAME} (SST Bengaluru).
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
