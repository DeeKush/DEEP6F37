import {
  REFERRAL_CODE, REFERRAL_BENEFIT, REFERRAL_CORRECTION, REFERRAL_STATUS, SCHOOL_URL, LAST_REVIEWED_DATE,
  ADMISSION_URL, OFFICIAL_FAQ_URL, REFERRAL_TERMS_URL, CS_AI_URL,
} from '../constants.js';
import { REFERRALS, REFERRAL_DISCOUNT_PERCENT, REFERRAL_REVIEW_DATE } from './referrals.js';
import { ADMISSION_YEAR, ELIGIBILITY, JANUARY_ROUND, NSET } from './admissions.js';

export const REFERRAL_PATH = REFERRALS.sst.referralPath;

const admissionSource = { label: 'Scaler’s official admissions page', url: ADMISSION_URL };
const faqSource = { label: 'Scaler’s official SST FAQ', url: OFFICIAL_FAQ_URL };

const SST_GUIDES = [
  {
    path: REFERRAL_PATH,
    lastReviewed: REFERRAL_REVIEW_DATE,
    showReferral: true,
    navLabel: 'Using a Code',
    shortTitle: 'Referral Checkout Help',
    title: 'How to Use a Scaler NSET Referral Code | Checkout Help',
    metaDescription:
      `Learn how to apply DEEP6F37 at Scaler NSET checkout for ${REFERRAL_DISCOUNT_PERCENT}% off the application fee if eligible and check your payable amount.`,
    h1: 'How to Use a Referral Code at Scaler NSET Checkout',
    answerFirst: {
      question: 'Where do I enter a Scaler NSET referral code?',
      answer: `If your official Scaler checkout shows a referral or coupon field, enter the code before paying and review the resulting total. The student code is ${REFERRAL_CODE}, with ${REFERRAL_BENEFIT.toLowerCase()}. ${REFERRAL_STATUS}`,
    },
    highlights: [
      { label: 'Published January fee', value: JANUARY_ROUND.applicationFee },
      { label: 'Referral benefit', value: `${REFERRAL_DISCOUNT_PERCENT}% for eligible referrals` },
    ],
    sections: [
      {
        heading: 'How to check a code before you pay',
        ordered: [
          'Open the official Scaler application and complete the required profile fields to reach the application fee summary.',
          'If Scaler shows a coupon field and confirms that your application is eligible, paste the code exactly as issued and apply it.',
          'Review the fee summary and final payable amount. Continue only if you are comfortable with the amount shown.',
        ],
      },
      {
        heading: 'What if the code is rejected or the total stays the same?',
        table: {
          headers: ['What you see', 'What to check'],
          rows: [
            ['No coupon field', 'Confirm you are on the application fee screen. Ask Scaler whether your round or application path accepts codes.'],
            ['Invalid or expired code', 'Check for extra spaces and confirm eligibility and validity with Scaler.'],
            ['Accepted code, same total', 'Review the itemised fee summary. Ask Scaler to clarify the payable amount before submitting payment.'],
            ['Payment already submitted', 'Contact Scaler support through your applicant dashboard for help with the transaction.'],
          ],
        },
      },
      {
        heading: 'How much can I save on NSET registration?',
        paragraphs: [
          `Scaler’s official FAQ lists a ${REFERRAL_DISCOUNT_PERCENT}% application fee discount for applicants referred by a Scaler learner. At the published standard fee of ${JANUARY_ROUND.applicationFee}, an eligible applicant receiving that discount would pay ₹500.`,
          REFERRAL_CORRECTION,
          'Review the itemised total on the official application before paying.',
        ],
      },
      {
        heading: 'Who sets referral eligibility?',
        paragraphs: [
          'Scaler’s public referral policy says public sharing may affect eligibility. Ask Scaler which terms apply to your NSET round and whether publicly shared student codes qualify.',
        ],
      },
    ],
    sources: [admissionSource, faqSource, { label: 'Scaler’s public referral policy', url: REFERRAL_TERMS_URL }],
    relatedPaths: ['/nset-registration-guide/', '/scaler-admission-guide/', '/scaler-nset-faq/'],
  },
  {
    path: '/nset-registration-guide/',
    lastReviewed: REFERRAL_REVIEW_DATE,
    navLabel: 'Registration',
    shortTitle: 'NSET Registration Checklist',
    title: 'How to Register for Scaler NSET 2027 | Application Checklist',
    metaDescription:
      'Follow Scaler’s NSET application process from applicant profile and application fee to video essay and test booking.',
    h1: 'Scaler NSET Registration Checklist',
    answerFirst: {
      question: 'How do I register for Scaler NSET?',
      answer: `Open Scaler’s official application, complete your profile and academic details, and review the application fee. Scaler lists ${JANUARY_ROUND.applicationFee} for the ${JANUARY_ROUND.name}. Follow the dashboard instructions for the video essay and test booking.`,
    },
    highlights: [
      { label: 'Application portal', value: 'scaler.com' },
      { label: 'What to prepare', value: 'Academic details and video essay' },
      { label: 'January application fee', value: JANUARY_ROUND.applicationFee },
    ],
    sections: [
      {
        heading: 'Application checklist',
        ordered: [
          'Start your application on Scaler and follow the sign-in or sign-up prompts.',
          'Have your Class 10 and Class 12 academic details and any eligible JEE Main or SAT scores ready when filling in your profile.',
          `Review the application fee summary. For eligible referrals, code ${REFERRAL_CODE} offers ${REFERRAL_DISCOUNT_PERCENT}% off the application fee. Verify the amount before paying.`,
          'Follow the dashboard instructions to record your video essay and book an NSET slot if your application requires the test.',
        ],
      },
      {
        heading: 'What should I have ready for my video essay?',
        paragraphs: [
          'Pick one project, class or experience that explains your interest in software. Explain what you did and what you learned. Use the prompt and recording limits displayed in your own dashboard.',
        ],
      },
    ],
    sources: [admissionSource, faqSource],
    relatedPaths: [REFERRAL_PATH, '/scaler-nset-exam-guide/', '/scaler-admission-guide/'],
  },
  {
    path: '/scaler-nset-exam-guide/',
    navLabel: 'Exam Guide',
    shortTitle: 'NSET Pattern & Preparation',
    title: `Scaler NSET ${ADMISSION_YEAR} Exam Pattern, Syllabus & Duration`,
    metaDescription:
      `Prepare for the ${NSET.durationMinutes}-minute online Scaler NSET. See the topics Scaler lists, use a weekly practice plan and find official sample material.`,
    h1: 'Scaler NSET Exam Pattern and Preparation',
    answerFirst: {
      question: 'What is the Scaler NSET exam pattern?',
      answer: `Scaler describes NSET as a ${NSET.durationMinutes}-minute online test covering ${NSET.subjects}. Check the official guide and your dashboard for the format, rules and materials for your slot.`,
    },
    highlights: [
      { label: 'Exam mode', value: `Online, ${NSET.durationMinutes} minutes` },
      { label: 'Subjects', value: NSET.subjects },
      { label: 'Attempts', value: `Up to ${NSET.annualAttempts} per academic year` },
    ],
    sections: [
      {
        heading: 'What should I practise for NSET?',
        table: {
          headers: ['Area', 'Practice examples', 'What to review'],
          rows: [
            ['Mathematics', 'Algebra, probability, counting and number problems', 'Write each step and note where an assumption or arithmetic error changed your answer.'],
            ['Logical Reasoning', 'Sequences, arrangements and multi-clue puzzles', 'Represent the clues in a diagram, then verify that every rule holds.'],
          ],
        },
        paragraphs: ['These are study suggestions. Scaler’s latest preparation guide is the source for the published syllabus and test instructions.'],
      },
      {
        heading: 'A one-week NSET practice plan',
        ordered: [
          'Days 1–2: Try one short set per subject. Record each mistake as a knowledge gap, a misread question or a time-management problem.',
          'Days 3–5: Rework the two most frequent errors, then solve similar problems without notes.',
          `Day 6: Block ${NSET.durationMinutes} minutes and work through a mixed set. Use the instructions on the official mock when available.`,
          'Day 7: Redo missed questions before reading solutions. Choose one topic per subject for the following week.',
        ],
      },
      {
        heading: 'Where can I find sample questions?',
        paragraphs: [
          'Start with the NSET guide on Scaler’s admissions page. Scaler says its preparation material and mock tests are available in the applicant dashboard after you complete the application and select an exam slot.',
          'Check the year and publisher on anything labelled a previous-year paper before using it to judge the current format.',
        ],
        link: { label: 'Find the official NSET guide on Scaler’s admissions page', url: ADMISSION_URL },
      },
    ],
    sources: [admissionSource, faqSource],
    relatedPaths: ['/scaler-admission-guide/', '/nset-registration-guide/', '/scaler-nset-faq/'],
  },
  {
    path: '/scaler-school-of-technology-review/',
    navLabel: 'SST Review',
    shortTitle: 'SST Student Review',
    title: 'Scaler School of Technology Student Review — Honest Campus & Curriculum Notes',
    metaDescription:
      'Balanced first-hand review of Scaler School of Technology Bengaluru by a current student: software-first curriculum, hostel, campus, fees, and pros vs cons.',
    h1: 'Scaler School of Technology: Honest Student Review',
    answerFirst: {
      question: 'Is Scaler School of Technology worth it?',
      answer:
        'Whether SST is worth it depends on your goals and budget. From my first year in Bengaluru, the biggest strength is an early software-focused curriculum and coding-oriented peer group, while the main trade-offs are higher tuition/living fees and joining a younger institution compared to established traditional BTech universities.',
    },
    highlights: [
      { label: 'Location', value: 'Bengaluru, India' },
      { label: 'Hostel Distance', value: '~1.5 km from campus' },
      { label: 'Room Types', value: 'Double, Triple, Double-Large' },
      { label: 'Author Status', value: 'First-year SST Student' },
    ],
    sections: [
      {
        heading: 'What I Like as a First-Year Student',
        paragraphs: [
          'The environment at SST is heavily oriented around coding, software projects, and problem solving. In my first year, I found peers who spent time building projects and practising programming.',
          'Unlike many traditional engineering programs that front-load unrelated first-year coursework, the curriculum starts early with practical computer science and software development concepts.',
        ],
      },
      {
        heading: 'Campus, Hostel & Daily Life in Bengaluru',
        bullets: [
          'Campus size: Relatively compact compared to sprawling traditional university campuses, with a calm and green surrounding neighborhood.',
          'Hostel commute: Located roughly 1.5 km from campus, keeping daily travel straightforward.',
          'Room options: Double, triple, and double-large configurations—not huge, but structured comfortably with natural windows.',
          'Fitness & food: In my first year I had access to Cult gym passes and multiple food vendors. Ask Scaler which arrangements apply to your batch.',
        ],
      },
      {
        heading: 'Important Trade-Offs to Weigh Before Joining',
        table: {
          headers: ['Factor', 'Consider SST If...', 'Consider Traditional BTech If...'],
          rows: [
            [
              'Curriculum Focus',
              'You are certain you want software engineering & CS early on.',
              'You want broader engineering disciplines or flexibility outside software.',
            ],
            [
              'Institutional Legacy',
              'You are comfortable with a newer, industry-led tech program.',
              'You prioritize decades-old university brand legacy and alumni networks.',
            ],
            [
              'Cost & Fees',
              'The fee structure and any scholarships fit your family’s budget.',
              'Lower tuition cost is a primary constraint.',
            ],
            [
              'Campus Culture',
              'You prefer a focused tech-community hub in Bengaluru.',
              'You want a large conventional residential university campus.',
            ],
          ],
        },
      },
    ],
    sources: [
      { label: 'Official Scaler School of Technology', url: SCHOOL_URL },
      { label: 'Official SST CS & AI Curriculum', url: CS_AI_URL },
    ],
    relatedPaths: [
      '/scaler-admission-guide/',
      '/scaler-nset-exam-guide/',
      '/scaler-nset-faq/',
    ],
  },
  {
    path: '/scaler-admission-guide/',
    navLabel: 'Admissions',
    shortTitle: 'SST Admission Dates & Eligibility',
    title: `Scaler School of Technology Admission ${ADMISSION_YEAR} | Dates & Eligibility`,
    metaDescription: 'Check the Scaler School of Technology January 2027 application deadline, NSET date and fee, eligibility, JEE/SAT fast-track and interview stages.',
    h1: `Scaler School of Technology Admission ${ADMISSION_YEAR}`,
    answerFirst: {
      question: 'When is the January 2027 NSET?',
      answer: `Scaler lists ${JANUARY_ROUND.examDate} as the NSET date for the ${JANUARY_ROUND.name}, with an application deadline of ${JANUARY_ROUND.deadline} and a standard application fee of ${JANUARY_ROUND.applicationFee}. Check the official admissions page for current rounds and availability.`,
    },
    sections: [
      {
        heading: 'Who is eligible to apply?',
        bullets: [
          `Age: ${ELIGIBILITY.age}, per Scaler’s admissions page.`,
          `Academics: Scaler’s admissions page lists ${ELIGIBILITY.maths.toLowerCase()}. The official FAQ says above 60%, so confirm with Scaler if your score is exactly 60%.`,
          `Fast-track: Scaler lists ${ELIGIBILITY.fastTrack} for direct interview consideration.`,
        ],
      },
      {
        heading: 'How does admission work?',
        ordered: [
          'Submit the online application and follow Scaler’s dashboard prompts for the fee, video essay and scheduling.',
          `Take the ${NSET.durationMinutes}-minute online NSET or use the fast-track route if eligible.`,
          'If shortlisted, prepare for two interview rounds. Scaler describes the first as AI-led and the second as led by a tech professional.',
          'Check the applicant dashboard for the admission decision and any scholarship information.',
        ],
      },
    ],
    sources: [admissionSource, faqSource],
    relatedPaths: ['/nset-registration-guide/', '/scaler-nset-exam-guide/', '/scaler-school-of-technology-review/'],
  },
  {
    path: '/scaler-nset-faq/',
    lastReviewed: REFERRAL_REVIEW_DATE,
    navLabel: 'FAQ',
    shortTitle: 'Scaler NSET FAQ',
    title: 'Scaler NSET FAQ | Attempts, Interviews & Application Questions',
    metaDescription: 'Quick answers about Scaler NSET retakes, interviews, prep materials, referral eligibility and where to check official application details.',
    h1: 'Scaler NSET Frequently Asked Questions',
    answerFirst: {
      question: 'Can I retake Scaler NSET?',
      answer: `Scaler says applicants can take NSET up to ${NSET.annualAttempts} times in an academic year. Check the applicant dashboard for booking options and Scaler’s admissions page for the current rules.`,
    },
    includeFullFaq: true,
    sections: [],
    sources: [admissionSource, faqSource],
    relatedPaths: [REFERRAL_PATH, '/nset-registration-guide/', '/scaler-nset-exam-guide/'],
  },
];

export const GUIDE_ROUTES = [
  ...SST_GUIDES.map((guide) => ({ programme: 'sst', lastReviewed: LAST_REVIEWED_DATE, ...guide })),
];

export function getGuideByPath(pathname) {
  const normalized = normalizePath(pathname);
  return GUIDE_ROUTES.find((g) => g.path === normalized) || null;
}

export function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const clean = pathname.split('?')[0].split('#')[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
}
