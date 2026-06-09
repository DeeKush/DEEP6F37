import React, { memo } from 'react';
import { ExternalLink, UserPlus, Clipboard, Sparkles } from 'lucide-react';
import { REFERRAL_CODE, APPLY_URL } from '../../constants';
import RevealSection from '../RevealSection';

const STEPS = [
  {
    icon: ExternalLink,
    title: 'Visit Scaler Website',
    desc: 'Go to the official Scaler School of Technology admissions site.'
  },
  {
    icon: UserPlus,
    title: 'Start NSET Registration',
    desc: 'Begin filling out your application details and slot preference.'
  },
  {
    icon: Clipboard,
    title: 'Enter Referral Code',
    desc: `Type or paste the code ${REFERRAL_CODE} in the referral field.`
  },
  {
    icon: Sparkles,
    title: 'Receive ₹500 Discount',
    desc: 'Confirm the waiver is applied directly before final check.'
  }
];

const HowToUse = memo(() => (
  <section className="bg-[#F0F5FF] border-b border-border-color">
    <RevealSection id="how-to-use" num={3} title="How to Use the Referral Code">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div 
              key={idx} 
              className="bg-bg-card border border-border-color/60 p-6 rounded-2xl flex flex-col relative overflow-hidden shadow-sst hover:border-scaler-blue/30 transition-all duration-200"
            >
              {/* timeline-step number */}
              <div className="absolute top-4 right-6 text-2xl font-black text-scaler-blue/10">
                0{idx + 1}
              </div>

              <div className="w-9 h-9 rounded-lg bg-scaler-blue/5 text-scaler-blue flex items-center justify-center mb-4 shrink-0">
                <Icon size={18} />
              </div>

              <h4 className="font-heading text-xs font-bold text-text-primary mb-1.5">
                {step.title}
              </h4>

              <p className="text-text-secondary text-[0.7rem] leading-relaxed">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </RevealSection>
  </section>
));

HowToUse.displayName = 'HowToUse';
export default HowToUse;
