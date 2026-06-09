import React, { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { REFERRAL_CODE, LAST_VERIFIED, AUTHOR_NAME } from '../../constants';
import RevealSection from '../RevealSection';

const FAQ_ITEMS = [
  {
    q: 'What is the latest Scaler referral code?',
    a: `The latest verified Scaler referral code is ${REFERRAL_CODE}. Entering this code during registration saves you ₹500 instantly on the NSET application fee.`
  },
  {
    q: `Is ${REFERRAL_CODE} still active?`,
    a: `Yes, ${REFERRAL_CODE} is fully active, manually verified, and confirmed working for NSET exam registration in ${LAST_VERIFIED}.`
  },
  {
    q: 'How much discount does the referral code provide?',
    a: 'The referral code provides a flat discount of ₹500 off the standard National Scaler Entrance Test (NSET) registration fee.'
  },
  {
    q: 'Who can use this referral code?',
    a: 'Any applicant registering for the National Scaler Entrance Test (NSET) for admission to the Scaler School of Technology undergraduate program can use this code.'
  },
  {
    q: 'Can the referral code expire?',
    a: `Yes, referral codes can occasionally expire or change. However, this page is maintained directly by ${AUTHOR_NAME} (an active SST student) and is manually updated to ensure the code remains valid.`
  },
  {
    q: 'Can I apply without a referral code?',
    a: `Yes, you can apply without a code, but you will pay the full registration fee. Using the code ${REFERRAL_CODE} allows you to save ₹500 instantly.`
  },
  {
    q: 'When was this code last verified?',
    a: `The code was last checked, tested, and verified to be active in ${LAST_VERIFIED}.`
  },
  {
    q: 'How do I use the code during registration?',
    a: `Simply copy the code ${REFERRAL_CODE}, proceed to the official Scaler School of Technology application portal, and enter it in the 'Referral Code' input field during NSET registration checkout.`
  }
];

const FAQItem = memo(({ item, isOpen, onToggle }) => (
  <div className="bg-white border border-border-color rounded-xl overflow-hidden shadow-sst transition-all">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-5 text-left font-bold text-xs sm:text-sm text-text-primary focus:outline-none hover:text-scaler-blue transition-colors group cursor-pointer"
    >
      <span className="pr-4">{item.q}</span>
      <div
        className={`p-1 rounded-full transition-colors shrink-0 ${
          isOpen
            ? 'bg-scaler-blue/10 text-scaler-blue'
            : 'bg-bg-secondary text-text-secondary group-hover:bg-scaler-blue/5 group-hover:text-text-primary'
        }`}
      >
        <ChevronDown
          className={`transform transition-transform w-4 h-4 ${isOpen ? 'rotate-180' : ''}`}
        />
      </div>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.15, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <p className="px-5 pb-5 pt-1 text-text-secondary text-xs sm:text-sm leading-relaxed max-w-[75ch]">
            {item.a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
));

FAQItem.displayName = 'FAQItem';

const FAQ = memo(() => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-bg-secondary border-b border-border-color">
      <RevealSection id="faq" num={5} title="Frequently Asked Questions">
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </RevealSection>
    </section>
  );
});

FAQ.displayName = 'FAQ';
export default FAQ;
