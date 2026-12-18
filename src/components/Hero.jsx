import { memo } from 'react';
import ReferralCard from './ReferralCard';
import { LAST_REVIEWED_DATE, LAST_REVIEWED_LABEL } from '../constants';
import { ADMISSION_YEAR } from '../data/admissions';
import { REFERRAL_PATH } from '../data/guides';

const Hero = memo(({ onCopy, copiedCode, onNavigate }) => (
  <section className="py-8 md:py-16 bg-bg-primary border-b border-border-color" id="top">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="min-w-0 lg:col-span-7 space-y-5">
        <div>
          <h1 className="font-heading text-[clamp(2rem,4vw,3.15rem)] font-extrabold text-text-primary tracking-tight leading-[1.1] mb-3">
            Scaler NSET Referral Code {ADMISSION_YEAR}
          </h1>
          <p className="text-text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
            An independent student guide by Deepak for Scaler School of Technology applicants. Find the NSET referral code, registration steps, admission dates and exam preparation advice.
          </p>
          <p className="mt-2 text-xs text-text-secondary">
            Admission facts reviewed <time dateTime={LAST_REVIEWED_DATE}>{LAST_REVIEWED_LABEL}</time>
          </p>
        </div>

        <div id="referral" className="max-w-lg">
          <ReferralCard programme="sst" copiedCode={copiedCode} onCopy={onCopy} location="hero" />
          <a href={REFERRAL_PATH} onClick={(e) => onNavigate(e, REFERRAL_PATH)}
            className="mt-3 inline-block text-sm font-semibold text-scaler-blue underline">
            Where to enter a code and resolve checkout issues
          </a>
        </div>
      </div>

      <figure className="lg:col-span-5 w-full max-w-md rounded-2xl overflow-hidden border border-border-color shadow-sst bg-bg-secondary">
        <picture>
          <source srcSet="/scaler_campus.webp" type="image/webp" />
          <img
            src="/scaler_campus.png"
            alt="Scaler School of Technology campus in Bengaluru, India"
            width={800}
            height={450}
            decoding="async"
            className="w-full h-auto object-cover aspect-video"
          />
        </picture>
        <figcaption className="p-3 bg-white text-center text-xs text-text-secondary border-t border-border-color font-medium">
          Scaler School of Technology, Bengaluru campus
        </figcaption>
      </figure>
    </div>
  </section>
));

Hero.displayName = 'Hero';
export default Hero;
