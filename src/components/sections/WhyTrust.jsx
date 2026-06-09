import React, { memo } from 'react';
import { ShieldCheck, UserCheck, CalendarCheck, CheckCircle2, CircleDollarSign } from 'lucide-react';
import { LAST_VERIFIED, REFERRAL_CODE, AUTHOR_NAME } from '../../constants';
import RevealSection from '../RevealSection';

const TRUST_CARDS = [
  {
    icon: ShieldCheck,
    title: 'Verified',
    desc: 'Waiver code is live-verified against the official Scaler School of Technology system.'
  },
  {
    icon: UserCheck,
    title: 'Student Maintained',
    desc: 'Maintained independently by an active Scaler School of Technology student.'
  },
  {
    icon: CalendarCheck,
    title: 'Updated Regularly',
    desc: `Updated manually each month, last refreshed and verified in ${LAST_VERIFIED}.`
  },
  {
    icon: CheckCircle2,
    title: 'Working Referral Code',
    desc: `The code ${REFERRAL_CODE} applies a flat fee reduction directly at checkout.`
  }
];

const WhyTrust = memo(() => (
  <section className="bg-bg-secondary border-b border-border-color">
    <RevealSection id="why-trust" num={2} title="Why Trust This Referral Code?">
      <div className="space-y-8 max-w-4xl mx-auto">
        {/* 1. Trust Cards Grid */}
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
                  <h4 className="font-heading text-xs sm:text-sm font-bold text-text-primary">
                    {card.title}
                  </h4>
                  <p className="text-text-secondary text-[0.75rem] sm:text-xs leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. About The Author (Full Content Width) */}
        <article className="bg-bg-card border border-border-color p-6 sm:p-8 rounded-2xl shadow-sst">
          <span className="text-[0.65rem] uppercase tracking-wider text-scaler-blue font-bold block mb-1">
            ABOUT THE AUTHOR
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-extrabold text-text-primary">
            {AUTHOR_NAME}
          </h3>
          <span className="text-xs text-text-secondary block mb-6">
            Scaler School of Technology Student
          </span>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Campus Image (Left) */}
            <div className="md:col-span-4 rounded-xl overflow-hidden border border-border-color bg-bg-secondary h-44 relative">
              <img 
                src="/scaler_campus.png" 
                alt="SST Campus Bengaluru" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded text-[0.65rem] text-white border border-white/5 font-semibold">
                SST Bengaluru Campus
              </div>
            </div>

            {/* Introduction Bio (Right) */}
            <div className="md:col-span-8 text-left space-y-4">
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                "Hi, I'm <strong className="text-text-primary font-semibold">{AUTHOR_NAME}</strong>, a student at Scaler School of Technology. I maintain this page to help future applicants access a verified referral code and save money during NSET registration."
              </p>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                The information on this page is reviewed regularly and updated whenever changes occur.
              </p>
            </div>
          </div>
        </article>

        {/* 3. Why Use a Referral Code (Full Content Width) */}
        <div className="bg-bg-card border border-border-color p-6 sm:p-8 rounded-2xl shadow-sst">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-full bg-success/10 text-success flex items-center justify-center">
              <CircleDollarSign size={16} />
            </div>
            <h4 className="font-heading text-sm sm:text-md font-bold text-text-primary">
              Why Use a Referral Code?
            </h4>
          </div>
          <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
            Applying the code <strong className="text-text-primary font-semibold">{REFERRAL_CODE}</strong> during checkout acts as a direct student-to-student waiver, immediately removing <strong className="text-success font-semibold">₹500</strong> from the entrance test charge. It is sponsored by Scaler School of Technology to encourage high-quality peers to register for NSET.
          </p>
        </div>
      </div>
    </RevealSection>
  </section>
));

WhyTrust.displayName = 'WhyTrust';
export default WhyTrust;
