import { ADMISSION_URL, OFFICIAL_FAQ_URL, REFERRAL_STATUS, REFERRAL_CODE, REFERRAL_BENEFIT, REFERRAL_CORRECTION } from '../constants.js';
import { JANUARY_ROUND, NSET } from './admissions.js';
import { REFERRAL_PATH } from './guides.js';

export const FAQS = [
  {
    id: 'exam-duration',
    q: 'How long is the Scaler NSET?',
    a: `Scaler describes NSET as a ${NSET.durationMinutes}-minute online examination covering ${NSET.subjects}.`,
    link: { label: 'Official NSET format', url: ADMISSION_URL },
  },
  {
    id: 'apply-without-code',
    q: 'Can I apply without a referral code?',
    a: 'Yes. Follow the standard application process and review the fee shown by Scaler before paying.',
    link: { label: 'Referral checkout help', url: REFERRAL_PATH },
  },
  {
    id: 'discount',
    q: `How much is the Scaler NSET discount with ${REFERRAL_CODE}?`,
    a: `${REFERRAL_BENEFIT}. ${REFERRAL_CORRECTION} ${REFERRAL_STATUS}`,
    link: { label: 'Scaler’s official application fee FAQ', url: OFFICIAL_FAQ_URL },
  },
  {
    id: 'discounted-application-fee',
    q: `Will ${REFERRAL_CODE} reduce my NSET application fee to ₹500?`,
    a: `For the January 2027 round, the published standard fee is ${JANUARY_ROUND.applicationFee}. If Scaler approves the full eligible referral discount, the resulting fee would be ₹500. Confirm the final amount in your application before paying.`,
    link: { label: `See the ${REFERRAL_CODE} checkout guide`, url: REFERRAL_PATH },
  },
  {
    id: 'multiple-applications',
    q: 'Can I have more than one active NSET application?',
    a: 'Scaler’s FAQ says each student can have one active NSET application at a time. Use your existing applicant dashboard to check the status.',
    link: { label: 'Scaler’s official FAQ', url: OFFICIAL_FAQ_URL },
  },
  {
    id: 'interview',
    q: 'What happens in the interviews after NSET?',
    a: 'Scaler describes two rounds for shortlisted applicants. The first uses an AI interviewer to assess reasoning and communication. A technology professional leads the second.',
    link: { label: 'Official interview process', url: ADMISSION_URL },
  },
  {
    id: 'mocks',
    q: 'How do I get the official mock tests?',
    a: 'Scaler says its preparation material and mocks appear in the applicant dashboard after you complete your application and select your test slot.',
    link: { label: 'Scaler’s official FAQ', url: OFFICIAL_FAQ_URL },
  },
];

export const HOME_FAQS = FAQS.filter(({ id }) =>
  ['exam-duration', 'apply-without-code', 'discount'].includes(id),
);
