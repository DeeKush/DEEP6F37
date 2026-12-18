import {
  REFERRAL_CODE, SCHOOL_URL, LAST_REVIEWED_DATE,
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
    shortTitle: 'DEEP6F37 Checkout Guide',
    title: `How to Use ${REFERRAL_CODE} | Scaler NSET ${REFERRAL_DISCOUNT_PERCENT}% Off`,
    metaDescription:
      `Learn how to apply DEEP6F37 at Scaler NSET checkout for ${REFERRAL_DISCOUNT_PERCENT}% off the application fee if eligible and check your payable amount.`,
    h1: `How to Use ${REFERRAL_CODE} at Scaler NSET Checkout`,
    answerFirst: {
      question: `How much is the NSET application fee with ${REFERRAL_CODE}?`,
      answer: `₹500 if Scaler applies the full ${REFERRAL_DISCOUNT_PERCENT}% referral discount to the ${JANUARY_ROUND.applicationFee} January ${ADMISSION_YEAR} application fee. Enter ${REFERRAL_CODE} on the official fee screen and check the payable amount before paying.`,
    },
    highlights: [
      { label: 'Published January fee', value: JANUARY_ROUND.applicationFee },
      { label: 'Referral benefit', value: `${REFERRAL_DISCOUNT_PERCENT}% for eligible referrals` },
      { label: 'Fee if full discount applies', value: '₹500' },
    ],
    sections: [
      {
        heading: 'How to check a code before you pay',
        ordered: [
          'Open the official Scaler application and complete the required profile fields to reach the application fee summary.',
          `If Scaler shows a coupon field and confirms that your application is eligible, paste ${REFERRAL_CODE} exactly as shown and apply it.`,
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
        heading: 'Who sets referral eligibility?',
        paragraphs: [
          'Scaler’s public referral policy says public sharing may affect eligibility. Ask Scaler which terms apply to your NSET round and whether publicly shared student codes qualify.',
        ],
        link: { label: 'Read Scaler’s referral terms', url: REFERRAL_TERMS_URL },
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
      {
        heading: 'Check the referral discount before submitting payment',
        paragraphs: [`The published January application fee is ${JANUARY_ROUND.applicationFee}. An eligible ${REFERRAL_DISCOUNT_PERCENT}% referral discount with ${REFERRAL_CODE} would reduce that fee to ₹500 if applied by Scaler. Check the fee breakdown and code eligibility at checkout.`],
        link: { label: `How to apply ${REFERRAL_CODE} and check your NSET fee`, url: REFERRAL_PATH },
      },
    ],
    sources: [admissionSource, faqSource],
    relatedPaths: [REFERRAL_PATH, '/scaler-nset-exam-guide/', '/scaler-admission-guide/'],
  },
  {
    path: '/scaler-nset-exam-guide/',
    lastReviewed: '2026-12-19',
    navLabel: 'Exam Guide',
    shortTitle: 'NSET Pattern & Preparation',
    title: `Scaler NSET ${ADMISSION_YEAR} Exam Pattern, Syllabus & Duration`,
    metaDescription:
      `Prepare for the ${NSET.durationMinutes}-minute Scaler NSET with worked Maths and Logical Reasoning practice questions, a weekly study plan and official mock test guidance.`,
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
        heading: 'NSET practice questions with worked answers',
        paragraphs: ['These independently written exercises cover maths and logical reasoning. Try each question on paper before checking the worked answer. For examples from Scaler, use the official guide linked below.'],
        table: {
          headers: ['Practice question', 'Worked answer'],
          rows: [
            ['Algebra: If 3x + 7 = 25, what is x?', 'Subtract 7 from both sides to obtain 3x = 18. Divide by 3 to get x = 6.'],
            ['Probability: A bag has 3 red and 5 blue balls. What is the probability of drawing two red balls without replacement?', 'Multiply 3/8 by 2/7. The result is 6/56, or 3/28.'],
            ['Counting: How many distinct three-digit numbers can be formed from 1, 2, 3 and 4 without repeating a digit?', 'There are 4 choices for the first digit, 3 for the second and 2 for the third. Multiply to get 24.'],
            ['Sequences: Find the next term in 2, 6, 12, 20, 30, assuming consecutive differences continue increasing by 2.', 'The differences are 4, 6, 8 and 10. The next difference is 12, so the next term is 42.'],
            ['Arrangements: P sits to the left of Q, and R sits to the right of Q. In what order do they sit in a three-seat row?', 'The only valid order from left to right is P, Q, R.'],
            ['Deduction: Every member of group A belongs to group B. Some members of B belong to C. Must any member of A belong to C?', 'No. The members shared by B and C could all lie outside A. Draw overlapping sets to check the conclusion.'],
            ['Counting with overlap: Of 40 students, 24 solved an algebra puzzle, 19 solved a logic puzzle and 8 solved neither. How many solved both?', '32 solved at least one puzzle. Adding 24 and 19 counts each student who solved both twice. Subtract 32 from 43 to get 11. Check by adding the four groups: 13 algebra only, 8 logic only, 11 both and 8 neither.'],
            ['Scheduling: Four talks A, B, C and D each occupy one slot. A is before C, B is immediately after C, and D is before B. Which slots can D occupy?', 'C and B form a consecutive pair. Both A and D must precede C because neither can fit between C and B. The two possible schedules are A–D–C–B and D–A–C–B, so D can occupy slot 1 or 2.'],
          ],
        },
      },
      {
        heading: 'Where can I find sample questions?',
        paragraphs: [
          'Start with the NSET guide on Scaler’s admissions page. Scaler says its preparation material and mock tests are available in the applicant dashboard after you complete the application and select an exam slot.',
          'Check the year and publisher on anything labelled a previous-year paper before using it to judge the current format.',
        ],
        link: { label: 'Find the official NSET guide on Scaler’s admissions page', url: ADMISSION_URL, resource: 'official_nset_guide' },
      },
      {
        heading: 'Register for the NSET and get access to preparation material',
        paragraphs: [`Before paying the application fee, check whether you qualify for the ${REFERRAL_DISCOUNT_PERCENT}% NSET referral benefit with ${REFERRAL_CODE}. After completing the application and choosing a test slot, look for official practice material in your applicant dashboard.`],
        link: { label: `Check the ${REFERRAL_CODE} referral and NSET application fee`, url: REFERRAL_PATH },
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
        link: { label: 'NSET registration checklist', url: '/nset-registration-guide/' },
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
    title: `Scaler NSET FAQ ${ADMISSION_YEAR} | Fees, Retakes & Exam Answers`,
    metaDescription: `Find answers about NSET exam duration, retakes, official mock tests, and the eligible ${REFERRAL_DISCOUNT_PERCENT}% application fee referral discount with ${REFERRAL_CODE}.`,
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
