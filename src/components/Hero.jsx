import React, { memo } from 'react';
import { Copy, Check, ExternalLink, ShieldCheck, UserCheck, CalendarCheck, Info } from 'lucide-react';
import { REFERRAL_CODE, LAST_VERIFIED, APPLY_URL } from '../constants';
import { trackEvent } from '../utils/analytics';

const Hero = memo(({ onCopy, hasCopied, onNavigate }) => (
  <section className="py-12 md:py-18 bg-bg-primary border-b border-border-color" id="top">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-scaler-blue uppercase block mb-2">
            01. Independent Student Guide • Scaler NSET 2026
          </span>
          <h1 className="font-heading text-[clamp(2rem,4vw,3.15rem)] font-extrabold text-text-primary tracking-tight leading-[1.1] mb-3">
            Scaler NSET Referral Code 2026
          </h1>
          <p className="text-text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
            Independent student guide maintained by Deepak at Scaler School of Technology, Bengaluru. Use referral code{' '}
            <strong className="font-code text-text-primary font-bold">{REFERRAL_CODE}</strong> during eligible NSET registration and confirm any active fee waiver on the checkout summary before paying.
          </p>
        </div>

        {/* Answer-First AEO Block */}
        <div
          className="w-full max-w-2xl rounded-xl border border-scaler-blue/20 bg-[#F0F5FF]/70 p-4 sm:p-5 space-y-1.5"
          aria-labelledby="answer-first-heading"
        >
          <h2 id="answer-first-heading" className="font-heading text-sm font-bold text-text-primary">
            What is the Scaler NSET referral code?
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            The referral code featured on this independent student guide is{' '}
            <strong className="font-code text-text-primary">{REFERRAL_CODE}</strong>. Student referral codes have commonly reduced the standard ₹1,000 NSET registration fee by up to ₹500 when active—always verify the updated payable amount on the official checkout screen before completing payment.
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl border-t border-b border-border-color py-4">
          <div className="flex items-center gap-2.5 text-xs text-text-secondary font-medium">
            <UserCheck size={15} className="text-scaler-blue shrink-0" />
            <span>Written by Deepak (SST Bengaluru Student)</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-text-secondary font-medium">
            <CalendarCheck size={15} className="text-scaler-blue shrink-0" />
            <span>Last Reviewed: {LAST_VERIFIED}</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-text-secondary font-medium">
            <ShieldCheck size={15} className="text-scaler-blue shrink-0" />
            <span>Verify Discount at Official Checkout</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-text-secondary font-medium">
            <Info size={15} className="text-scaler-blue shrink-0" />
            <span>Independent Guide (Not Official Scaler Site)</span>
          </div>
        </div>

        {/* Referral Code Conversion Card */}
        <div
          id="referral"
          className="bg-bg-secondary border border-border-color p-6 sm:p-7 rounded-2xl w-full max-w-md shadow-sst text-center flex flex-col items-center"
        >
          <span className="text-[0.65rem] font-bold text-text-secondary uppercase tracking-widest block mb-1">
            Scaler NSET Referral Code
          </span>

          <div className="font-code text-[clamp(2.25rem,4.5vw,3.35rem)] font-extrabold text-text-primary tracking-widest leading-none my-3 select-all">
            {REFERRAL_CODE}
          </div>

          <p className="text-xs text-text-secondary font-medium mb-5">
            Enter during eligible NSET registration &bull; Check discount before paying
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              type="button"
              onClick={() => onCopy('hero')}
              aria-label={`Copy referral code ${REFERRAL_CODE}`}
              className="flex-1 h-11 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer shadow-sm"
            >
              {hasCopied ? <Check size={14} /> : <Copy size={14} />}
              {hasCopied ? 'Code Copied!' : 'Copy Referral Code'}
            </button>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_registration', {
                  placement: 'hero',
                  destination: APPLY_URL,
                })
              }
              className="flex-1 h-11 px-3 rounded-lg bg-white border border-border-color hover:bg-bg-primary text-text-primary text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] shadow-sm whitespace-nowrap"
            >
              Go to Official Registration <ExternalLink size={12} />
            </a>
          </div>

          <a
            href="/nset-registration-guide/"
            onClick={(e) => {
              trackEvent('view_registration_guide', { placement: 'hero_card' });
              onNavigate(e, '/nset-registration-guide/');
            }}
            className="mt-4 text-xs font-semibold text-scaler-blue hover:underline"
          >
            Read step-by-step NSET registration guide &rarr;
          </a>
        </div>
      </div>

      {/* Right Column: SST Campus Image */}
      <div className="lg:col-span-5 w-full flex flex-col items-center lg:items-end gap-4">
        <figure className="w-full max-w-md rounded-2xl overflow-hidden border border-border-color shadow-sst bg-bg-secondary">
          <picture>
            <source srcSet="/scaler_campus.webp" type="image/webp" />
            <img
              src="/scaler_campus.png"
              alt="Scaler School of Technology campus in Bengaluru, India"
              width={800}
              height={450}
              decoding="async"
              fetchPriority="high"
              className="w-full h-auto object-cover aspect-video"
            />
          </picture>
          <figcaption className="p-3 bg-white text-center text-xs text-text-secondary border-t border-border-color font-medium">
            Scaler School of Technology, Bengaluru Campus
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
));

Hero.displayName = 'Hero';
export default Hero;
