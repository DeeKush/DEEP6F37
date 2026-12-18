import { memo } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, HOME_FAQS } from '../../data/faqs';
import { trackEvent } from '../../utils/analytics';
import RevealSection from '../RevealSection';

const FAQ = memo(({ standalone = false, onNavigate }) => {
  const items = standalone ? FAQS : HOME_FAQS;
  const content = (
    <div className="space-y-3 max-w-3xl mx-auto">
      {items.map(({ id, q, a, link }) => (
        <details key={id} className="group bg-white border border-border-color rounded-xl shadow-sst">
          <summary
            onClick={(event) => {
              if (!event.defaultPrevented && !event.currentTarget.parentElement.open) {
                trackEvent('faq_expand', { question_id: id, content_category: 'faq' });
              }
            }}
            className="list-none flex items-center justify-between p-5 text-left font-bold text-sm text-text-primary hover:text-scaler-blue cursor-pointer"
          >
            <span className="pr-4">{q}</span>
            <ChevronDown aria-hidden="true" className="w-4 h-4 group-open:rotate-180 shrink-0" />
          </summary>
          <div className="px-5 pb-5 pt-3 text-text-secondary text-sm leading-relaxed border-t border-border-color">
            <p>{a}</p>
            {link && (
              <a
                href={link.url}
                onClick={link.url.startsWith('/') ? (event) => onNavigate(event, link.url) : undefined}
                data-cta-location="faq_answer"
                className="mt-2 inline-block text-scaler-blue underline"
              >
                {link.label}
              </a>
            )}
          </div>
        </details>
      ))}
    </div>
  );

  if (standalone) return content;

  return (
    <div className="bg-bg-secondary">
      <RevealSection id="faq" title="Frequently Asked Questions">
        {content}
        <a
          href="/scaler-nset-faq/"
          onClick={(event) => onNavigate(event, '/scaler-nset-faq/')}
          className="mt-5 block max-w-3xl mx-auto text-sm font-semibold text-scaler-blue underline"
        >
          Read all NSET questions and answers
        </a>
      </RevealSection>
    </div>
  );
});

FAQ.displayName = 'FAQ';
export default FAQ;
