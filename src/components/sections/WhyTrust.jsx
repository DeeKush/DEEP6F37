import React, { memo } from 'react';
import { ShieldCheck, UserCheck, CalendarCheck } from 'lucide-react';
import { LAST_REVIEWED_LABEL, REFERRAL_CODE, AUTHOR_NAME, AUTHOR_ROLE, ADMISSION_URL, REFERRAL_DISCLOSURE } from '../../constants';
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
    desc: `Reviewed and updated in ${LAST_REVIEWED_LABEL} with honest notes on NSET registration, campus life, and fees.`,
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Checkout Check',
    desc: 'We advise every applicant to verify the final payable amount directly on Scaler’s official checkout before paying.',
  },
];

const WhyTrust = memo(({ onNavigate }) => (
  <div className="bg-bg-secondary">
    <RevealSection id="why-trust" title="About This Guide & Author">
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
                &ldquo;Hi, I&apos;m <strong className="text-text-primary font-semibold">{AUTHOR_NAME}</strong>, a first-year student at Scaler School of Technology in Bengaluru. I wrote this guide so prospective applicants exploring JEE, CUET, and software-focused undergraduate options have one plain, honest resource covering NSET, student life, and where referral code{' '}
                <strong className="font-code text-text-primary">{REFERRAL_CODE}</strong> fits into checkout.&rdquo;
              </p>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                {REFERRAL_DISCLOSURE} For current admissions information, see{' '}
                <a
                  href={ADMISSION_URL}
                  data-cta-location="author"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-scaler-blue font-semibold hover:underline"
                >
                  Scaler’s admissions page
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

      </div>
    </RevealSection>
  </div>
));

WhyTrust.displayName = 'WhyTrust';
export default WhyTrust;
