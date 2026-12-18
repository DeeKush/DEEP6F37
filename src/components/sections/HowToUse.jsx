import React, { memo } from 'react';
import { ExternalLink, UserPlus, Clipboard, Sparkles, FileCheck, CheckCircle2 } from 'lucide-react';
import { APPLY_URL } from '../../constants';
import RevealSection from '../RevealSection';

const STEPS = [
  {
    icon: ExternalLink,
    title: '1. Visit Official Scaler Portal',
    desc: 'Open Scaler’s official application to create or access your account.',
  },
  {
    icon: UserPlus,
    title: '2. Create Applicant Profile',
    desc: 'Register with your phone number or email and fill in personal details.',
  },
  {
    icon: FileCheck,
    title: '3. Complete the Application',
    desc: 'Add your academic details and any qualifying JEE Main or SAT scores.',
  },
  {
    icon: Clipboard,
    title: '4. Look for a Coupon Field',
    desc: 'If your checkout has a coupon field, check eligibility with Scaler before applying a code.',
  },
  {
    icon: Sparkles,
    title: '5. Review the Total',
    desc: 'Check the payable amount on Scaler’s fee summary before submitting payment.',
  },
  {
    icon: CheckCircle2,
    title: '6. Book Your NSET Slot',
    desc: 'Follow the dashboard steps for the video essay and exam booking.',
  },
];

const HowToUse = memo(({ onNavigate }) => (
  <div className="bg-[#F0F5FF]">
    <RevealSection id="how-to-use" title="How to Apply for Scaler NSET">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              className="bg-bg-card border border-border-color/80 p-6 rounded-2xl flex flex-col relative overflow-hidden shadow-sst"
            >
              <div className="w-9 h-9 rounded-lg bg-scaler-blue/5 text-scaler-blue flex items-center justify-center mb-4 shrink-0">
                <Icon size={18} />
              </div>

              <h3 className="font-heading text-sm font-bold text-text-primary mb-1.5">
                {step.title}
              </h3>

              <p className="text-text-secondary text-xs leading-relaxed">{step.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={APPLY_URL}
          data-cta-location="application_steps"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-scaler-blue hover:bg-scaler-blue-hover px-4 py-2.5 rounded-lg transition-colors"
        >
          Open Official Scaler Portal <ExternalLink size={12} />
        </a>
        {onNavigate && (
          <a
            href="/nset-registration-guide/"
            onClick={(e) => onNavigate(e, '/nset-registration-guide/')}
            className="text-xs font-bold text-scaler-blue hover:underline"
          >
            View full NSET registration checklist &amp; pitfalls &rarr;
          </a>
        )}
      </div>
    </RevealSection>
  </div>
));

HowToUse.displayName = 'HowToUse';
export default HowToUse;
