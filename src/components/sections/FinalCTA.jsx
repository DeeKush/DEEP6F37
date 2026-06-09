import React, { memo } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { REFERRAL_CODE, APPLY_URL } from '../../constants';

const FinalCTA = memo(({ onCopy, hasCopied }) => (
  <section className="bg-[#F0F5FF] border-b border-border-color py-16 md:py-24" id="final-cta">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] flex flex-col items-center text-center">
      <span className="text-sm font-bold tracking-widest text-scaler-blue uppercase block mb-2">
        06. Ready to Apply?
      </span>
      
      <h2 className="font-heading text-[clamp(2.05rem,4vw,3rem)] font-extrabold text-text-primary leading-[1.1] mb-4">
        Ready to Apply?
      </h2>
      
      <p className="text-text-secondary text-xs sm:text-sm mb-8 max-w-md leading-relaxed">
        Use referral code <strong className="text-text-primary font-semibold">{REFERRAL_CODE}</strong> and save <strong className="text-success font-semibold">₹500</strong> during NSET registration.
      </p>

      {/* Code card */}
      <div className="bg-bg-card border border-border-color p-5 rounded-2xl shadow-sst w-full max-w-sm mb-6 flex items-center justify-between gap-4">
        <div className="text-left">
          <span className="text-[0.55rem] text-text-secondary uppercase tracking-wider block mb-0.5">
            ACTIVE REFERRAL CODE
          </span>
          <span className="font-code text-xl font-bold text-text-primary tracking-wider">
            {REFERRAL_CODE}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onCopy}
            className="h-10 px-4 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95 cursor-pointer shadow-sm"
          >
            {hasCopied ? <Check size={12} /> : <Copy size={12} />}
            {hasCopied ? 'Copied' : 'Copy'}
          </button>
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-3 rounded-lg bg-white border border-border-color hover:bg-bg-secondary text-text-primary text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-95 shadow-sm"
          >
            Apply Now <ExternalLink size={10} />
          </a>
        </div>
      </div>
    </div>
  </section>
));

FinalCTA.displayName = 'FinalCTA';
export default FinalCTA;
