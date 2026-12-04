import React, { memo } from 'react';
import { ShieldCheck, UserCheck, CalendarCheck, CheckCircle2, CircleDollarSign } from 'lucide-react';
import { LAST_VERIFIED, REFERRAL_CODE, AUTHOR_NAME, AUTHOR_ROLE, APPLY_URL } from '../../constants';
import RevealSection from '../RevealSection';

const TRUST_CARDS = [
  {
    icon: UserCheck,
    title: 'Independent Student Author',
    desc: `Maintained by ${AUTHOR_NAME}, a current first-year student at Scaler School of Technology in Bengaluru, India.`,
  },
  {
    icon: CalendarCheck,
    title: 'Clear Review History',
    desc: `Reviewed and updated in ${LAST_VERIFIED} with honest notes on NSET registration, campus life, and fees.`,
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Checkout Check',
    desc: 'We advise every applicant to verify the discounted fee amount directly on Scaler’s official checkout before paying.',
  },
  {
    icon: CheckCircle2,
    title: 'Direct & Simple Code',
    desc: `Enter ${REFERRAL_CODE} in the referral or coupon box during NSET registration—no sign-ups or third-party redirects.`,
  },
];

const WhyTrust = memo(({ onNavigate }) => (
  <div className="bg-bg-secondary">
    <RevealSection id="why-trust" num={2} title="About This Guide & Author">
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TRUST_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className="bg-bg-card border border-border-color p-6 rounded-2xl flex items-start gap-4 shadow-sst"
              >
                <div className="w-10 h-10 rounded-full bg-scaler-blue/5 text-scaler-blue flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading text-sm font-bold text-text-primary">{card.title}</h3>
                  <p className="text-text-secondary text-xs leading-relaxed">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <article className="bg-bg-card border border-border-color p-6 sm:p-8 rounded-2xl shadow-sst">
          <span className="text-[0.7rem] uppercase tracking-wider text-scaler-blue font-bold block mb-1">
            About the Author
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-extrabold text-text-primary">
            {AUTHOR_NAME}
          </h3>
          <p className="text-xs text-text-secondary mb-6">{AUTHOR_ROLE}</p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 rounded-xl overflow-hidden border border-border-color bg-bg-secondary relative">
              <picture>
                <source srcSet="/scaler_campus.webp" type="image/webp" />
                <img
                  src="/scaler_campus.png"
                  alt="Scaler School of Technology campus building in Bengaluru"
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-44 object-cover"
                />
              </picture>
              <div className="absolute bottom-2 left-2 bg-black/70 px-2.5 py-1 rounded text-[0.65rem] text-white font-semibold">
                SST Bengaluru Campus
              </div>
            </div>

            <div className="md:col-span-8 text-left space-y-3">
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                &ldquo;Hi, I&apos;m <strong className="text-text-primary font-semibold">{AUTHOR_NAME}</strong>, a first-year student at Scaler School of Technology in Bengaluru. I wrote this guide so prospective applicants exploring JEE, CUET, and software-focused undergraduate options have one plain, honest resource covering NSET, student life, and how referral code{' '}
                <strong className="font-code text-text-primary">{REFERRAL_CODE}</strong> works.&rdquo;
              </p>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                This is an independent student page, not an official Scaler website. Admission rules, NSET dates, and referral terms can change, so always verify current details on{' '}
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-scaler-blue font-semibold hover:underline"
                >
                  scaler.com/school-of-technology
                </a>
                .
              </p>
              {onNavigate && (
                <p className="pt-1">
                  <a
                    href="/scaler-school-of-technology-review/"
                    onClick={(e) => onNavigate(e, '/scaler-school-of-technology-review/')}
                    className="text-xs font-bold text-scaler-blue hover:underline"
                  >
                    Read my full SST Bengaluru student review (pros, hostel, fees &amp; trade-offs) &rarr;
                  </a>
                </p>
              )}
            </div>
          </div>
        </article>

        <div className="bg-bg-card border border-border-color p-6 sm:p-8 rounded-2xl shadow-sst">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-full bg-success/10 text-success flex items-center justify-center">
              <CircleDollarSign size={16} />
            </div>
            <h3 className="font-heading text-sm sm:text-base font-bold text-text-primary">
              How Referral Discounts Work on NSET
            </h3>
          </div>
          <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
            The standard NSET application fee is typically ₹1,000, and eligible student referral or promotional codes have commonly reduced the checkout fee by up to ₹500 (to ₹500). Applying <strong className="font-code text-text-primary">{REFERRAL_CODE}</strong> only affects registration fee checkout—it does not alter exam difficulty or admission evaluation.
          </p>
        </div>
      </div>
    </RevealSection>
  </div>
));

WhyTrust.displayName = 'WhyTrust';
export default WhyTrust;
