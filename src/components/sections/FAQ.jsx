import React, { memo } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOME_FAQS } from '../../data/faqs';
import { trackEvent } from '../../utils/analytics';
import RevealSection from '../RevealSection';

const FAQ = memo(({ standalone = false }) => {
  const content = (
    <div className="space-y-3 max-w-3xl mx-auto">
      {HOME_FAQS.map((item, i) => (
        <details
          key={i}
          open={i < 3}
          onToggle={(e) => {
            if (e.currentTarget.open) {
              trackEvent('faq_expand', { question: item.q });
            }
          }}
          className="group bg-white border border-border-color rounded-xl shadow-sst overflow-hidden"
        >
          <summary className="list-none flex items-center justify-between p-5 text-left font-bold text-xs sm:text-sm text-text-primary hover:text-scaler-blue transition-colors cursor-pointer select-none">
            <span className="pr-4">{item.q}</span>
            <span className="p-1 rounded-full bg-bg-secondary text-text-secondary group-open:bg-scaler-blue/10 group-open:text-scaler-blue transition-colors shrink-0">
              <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
            </span>
          </summary>
          <div className="px-5 pb-5 pt-1 text-text-secondary text-xs sm:text-sm leading-relaxed max-w-[75ch] border-t border-border-color/40">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );

  if (standalone) {
    return content;
  }

  return (
    <div className="bg-bg-secondary">
      <RevealSection id="faq" num={5} title="Frequently Asked Questions">
        {content}
      </RevealSection>
    </div>
  );
});

FAQ.displayName = 'FAQ';
export default FAQ;
