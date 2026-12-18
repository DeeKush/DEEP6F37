import { Check, Copy, ExternalLink } from 'lucide-react';
import { REFERRALS, hasReferralCode } from '../data/referrals';
import { OFFICIAL_FAQ_URL } from '../constants';

export default function ReferralCard({ programme, copiedCode, onCopy, location = 'guide' }) {
  const referral = REFERRALS[programme];
  const available = hasReferralCode(programme);

  return (
    <section className="rounded-2xl border border-border-color bg-bg-secondary p-5 sm:p-6 shadow-sst" aria-label={`${referral.programme} referral`}>
      <h2 className="font-heading text-sm font-bold text-text-primary">
        Student NSET referral code
      </h2>
      {available && (
        <p className="font-code text-[clamp(1.8rem,4.5vw,2.7rem)] font-extrabold text-text-primary tracking-widest leading-tight my-3 select-all">
          {referral.code}
        </p>
      )}
      {referral.verifiedBenefit && (
        <p className="text-base font-bold text-text-primary mb-2">{referral.verifiedBenefit}</p>
      )}
      <p className="text-sm text-text-secondary mb-2">
        {referral.status}{' '}
        <a href={OFFICIAL_FAQ_URL} data-cta-location={location} data-programme={programme}
          className="text-scaler-blue underline underline-offset-2">Official fee FAQ</a>
      </p>
      <p className="text-xs leading-relaxed text-text-secondary mb-3">{referral.correction}</p>
      <p className="text-xs leading-relaxed text-text-secondary mb-4">{referral.disclosure}</p>
      <div className="flex flex-wrap gap-3">
        {available && (
          <button
            type="button"
            onClick={() => onCopy(programme, location)}
            aria-label={copiedCode === referral.code ? `Code copied: ${referral.code}` : `Copy code ${referral.code}`}
            className="min-h-11 px-4 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            {copiedCode === referral.code ? <Check aria-hidden="true" size={15} /> : <Copy aria-hidden="true" size={15} />}
            {copiedCode === referral.code ? 'Code copied' : 'Copy code'}
          </button>
        )}
        <a
          href={referral.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cta-location={location}
          data-programme={programme}
          className="min-h-11 px-3 rounded-lg bg-white border border-border-color hover:bg-bg-primary text-text-primary text-sm font-bold inline-flex items-center gap-2"
        >
          Open official application <ExternalLink aria-hidden="true" size={14} />
        </a>
      </div>
    </section>
  );
}
