import React, { memo } from 'react';
import { CircleDollarSign, ShieldCheck, CalendarCheck, UserCheck } from 'lucide-react';
import { LAST_VERIFIED } from '../../constants';

const STATS = [
  {
    icon: CircleDollarSign,
    label: 'Up to ₹500 Off',
    desc: 'Check fee at checkout',
  },
  {
    icon: ShieldCheck,
    label: 'Code: DEEP6F37',
    desc: 'Peer referral resource',
  },
  {
    icon: CalendarCheck,
    label: `Reviewed ${LAST_VERIFIED}`,
    desc: 'Regularly checked guide',
  },
  {
    icon: UserCheck,
    label: 'SST Student Author',
    desc: 'Independent Bengaluru notes',
  },
];

const TrustStats = memo(() => (
  <section className="bg-bg-primary border-b border-border-color py-8" aria-label="Quick overview">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-border-color/60">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3.5 pl-0 md:pl-6 pt-4 md:pt-0 first:pt-0"
            >
              <div className="w-10 h-10 rounded-full bg-scaler-blue/5 text-scaler-blue flex items-center justify-center shrink-0">
                <Icon size={18} />
              </div>
              <div className="text-left">
                <span className="block font-heading text-xs font-bold text-text-primary leading-tight">
                  {stat.label}
                </span>
                <span className="block text-[0.7rem] text-text-secondary mt-0.5 leading-snug">
                  {stat.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
));

TrustStats.displayName = 'TrustStats';
export default TrustStats;
