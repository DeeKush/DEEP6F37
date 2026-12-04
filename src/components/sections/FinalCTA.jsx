import React, { memo } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { REFERRAL_CODE, APPLY_URL } from '../../constants';
import { trackEvent } from '../../utils/analytics';

const FinalCTA = memo(({ onCopy, hasCopied }) => (
  <section className="bg-[#F0F5FF] border-b border-border-color py-14 md:py-20" id="final-cta">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] flex flex-col items-center text-center">
      <span className="text-sm font-bold tracking-widest text-scaler-blue uppercase block mb-2">
        06. Ready to Register?
      </span>

      <h2 className="font-heading text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold text-text-primary leading-[1.15] mb-4">
        Ready to Apply for NSET?
      </h2>

      <p className="text-text-secondary text-xs sm:text-sm mb-8 max-w-md leading-relaxed">
        Copy referral code <strong className="font-code text-text-primary font-semibold">{REFERRAL_CODE}</strong> and test it in the referral field during NSET checkout to check your applicable fee discount.
      </p>

      <div className="bg-bg-card border border-border-color p-5 rounded-2xl shadow-sst w-full max-w-md mb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <span className="text-[0.65rem] text-text-secondary uppercase tracking-wider font-bold block mb-0.5">
            Referral Code
          </span>
          <span className="font-code text-xl font-extrabold text-text-primary tracking-wider">
            {REFERRAL_CODE}
          </span>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onCopy('final_cta')}
            aria-label={`Copy referral code ${REFERRAL_CODE}`}
            className="flex-1 sm:flex-initial h-10 px-4 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors active:scale-95 cursor-pointer shadow-sm"
          >
            {hasCopied ? <Check size={12} /> : <Copy size={12} />}
            {hasCopied ? 'Copied' : 'Copy Code'}
          </button>
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('click_registration', {
                placement: 'final_cta',
                destination: APPLY_URL,
              })
            }
            className="flex-1 sm:flex-initial h-10 px-3.5 rounded-lg bg-white border border-border-color hover:bg-bg-secondary text-text-primary text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-95 shadow-sm whitespace-nowrap"
          >
            Official Portal <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </div>
  </section>
));

FinalCTA.displayName = 'FinalCTA';
export default FinalCTA;
