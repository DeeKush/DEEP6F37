import {
  REFERRAL_CODE,
  APPLY_URL,
  ADMISSION_URL,
  OFFICIAL_FAQ_URL,
  CS_AI_URL,
} from '../constants';

export const GUIDE_ROUTES = [
  {
    path: '/scaler-nset-referral-code/',
    navLabel: 'Referral Code',
    shortTitle: 'Scaler NSET Referral Code',
    title: 'Scaler NSET Referral Code (DEEP6F37) — How It Works & Terms',
    metaDescription:
      'Learn how the independent student referral code DEEP6F37 works for Scaler NSET registration, standard fee vs discount terms, and checkout verification steps.',
    eyebrow: 'Referral Code Guide',
    h1: `Scaler NSET Referral Code: ${REFERRAL_CODE}`,
    answerFirst: {
      question: 'What is the Scaler NSET referral code and how does it work?',
      answer: `The referral code shared on this independent student guide is ${REFERRAL_CODE}. When active and eligible for your NSET application, student referral codes have commonly reduced the standard ₹1,000 NSET registration fee by up to ₹500 at checkout. Always confirm the discounted total on the official payment summary before paying.`,
    },
    highlights: [
      { label: 'Referral Code', value: REFERRAL_CODE },
      { label: 'Standard NSET Fee', value: '₹1,000 (verify on official portal)' },
      { label: 'Typical Student Waiver', value: 'Up to ₹500 when active' },
      { label: 'Maintained By', value: 'Deepak (SST Student, Bengaluru)' },
    ],
    sections: [
      {
        heading: 'How NSET Student Referral Codes Work',
        paragraphs: [
          'Scaler School of Technology uses student referral codes and promotional coupon campaigns during the NSET registration checkout step. Entering a valid referral code in the registration summary is designed to apply a fee waiver before you complete payment.',
          `This guide features ${REFERRAL_CODE}, shared independently by a current SST student. It is not an official Scaler coupon portal, and referral terms—including eligibility for repeat attempts or specific intake rounds—are determined solely by Scaler.`,
        ],
      },
      {
        heading: 'Before You Pay: What to Verify at Checkout',
        bullets: [
          'Confirm you are on the official scaler.com/school-of-technology application domain.',
          `Enter ${REFERRAL_CODE} in the "Referral Code" or "Apply Coupon" field before selecting a payment method.`,
          'Verify that the fee summary visibly updates (for example, showing ₹500 instead of ₹1,000) before authorizing payment.',
          'Remember that referral codes only affect the registration fee—they do not influence NSET test scoring, interview evaluation, or admission decisions.',
        ],
      },
      {
        heading: 'Comparing Registration With vs. Without a Code',
        table: {
          headers: ['Aspect', 'Without Referral Code', `With Code (${REFERRAL_CODE})`],
          rows: [
            ['Registration Fee', 'Standard ₹1,000 fee', 'Reduced fee (up to ₹500 off when active)'],
            ['NSET Syllabus & Difficulty', 'Identical for all applicants', 'Identical for all applicants'],
            ['Admission Evaluation', 'Based strictly on NSET & interviews', 'Based strictly on NSET & interviews'],
            ['Checkout Verification', 'Pay standard amount', 'Confirm discount appears before payment'],
          ],
        },
      },
    ],
    sources: [
      { label: 'Official Scaler School of Technology Website', url: APPLY_URL },
      { label: 'Official SST Admission Process', url: ADMISSION_URL },
      { label: 'Official SST FAQs', url: OFFICIAL_FAQ_URL },
    ],
    relatedPaths: [
      '/nset-registration-guide/',
      '/scaler-nset-exam-guide/',
      '/scaler-nset-faq/',
    ],
  },
  {
    path: '/nset-registration-guide/',
    navLabel: 'Registration Guide',
    shortTitle: 'NSET Registration Guide',
    title: 'How to Register for Scaler NSET & Apply a Referral Code (Step-by-Step)',
    metaDescription:
      'Step-by-step NSET registration guide: profile setup, academic details, video essay, where to enter referral code DEEP6F37, and fee verification before checkout.',
    eyebrow: 'Registration Walkthrough',
    h1: 'Scaler NSET Registration Guide',
    answerFirst: {
      question: 'Where do I enter a referral code during NSET registration?',
      answer: `Create your applicant profile on the official Scaler School of Technology portal, complete your personal and academic details, and look for the "Apply Coupon" or "Referral Code" box on the NSET registration payment summary screen before paying. Enter ${REFERRAL_CODE} and verify the updated fee.`,
    },
    highlights: [
      { label: 'Portal', value: 'scaler.com/school-of-technology' },
      { label: 'Code Field Location', value: 'Payment Summary / Checkout' },
      { label: 'Required Docs', value: 'Class 10 & 12 details, Video Essay' },
      { label: 'Referral Code', value: REFERRAL_CODE },
    ],
    sections: [
      {
        heading: '6-Step NSET Registration Checklist',
        ordered: [
          'Open the official Scaler School of Technology portal and click "Apply Now".',
          'Sign up using your email address or mobile number to create your applicant dashboard.',
          'Fill in personal details, Class 10 and Class 12 academic records (minimum 60% in Grade 12 Mathematics per official eligibility criteria), and any JEE Main / SAT scores if applying via fast-track.',
          'Record and submit the short motivational video essay requested in the application form.',
          `On the NSET fee payment summary page, locate the referral or coupon code field and enter ${REFERRAL_CODE}.`,
          'Confirm the discounted registration fee is displayed on screen before completing payment and booking your online NSET slot.',
        ],
      },
      {
        heading: 'Common Registration Pitfalls to Avoid',
        bullets: [
          'Do not pay before checking whether the referral discount line item has updated your payable amount.',
          'Keep your Class 10/12 marksheets and a quiet space ready before recording your application video essay.',
          'Double-check whether you qualify for JEE Main (92+ overall percentile or 95+ in Math/Physics) or SAT (1430+) fast-track screening, which can route eligible applicants directly toward interviews.',
        ],
      },
    ],
    sources: [
      { label: 'Official Scaler School of Technology Portal', url: APPLY_URL },
      { label: 'Official SST Admission Page', url: ADMISSION_URL },
    ],
    relatedPaths: [
      '/scaler-nset-referral-code/',
      '/scaler-nset-exam-guide/',
      '/scaler-admission-guide/',
    ],
  },
  {
    path: '/scaler-nset-exam-guide/',
    navLabel: 'Exam Guide',
    shortTitle: 'NSET Exam Guide',
    title: 'Scaler NSET Exam Pattern, Syllabus, Difficulty & Preparation Strategy',
    metaDescription:
      'Independent student guide to the Scaler NSET exam pattern (120 min, Math + Logical Reasoning), section cutoff tips, attempts, and preparation advice.',
    eyebrow: 'Exam Strategy',
    h1: 'Scaler NSET Exam & Preparation Guide',
    answerFirst: {
      question: 'What is in the Scaler NSET exam and how difficult is it?',
      answer:
        'NSET is a 120-minute (2-hour) online entrance and scholarship test covering Mathematics and Logical Reasoning & Aptitude. From first-hand student experience, the Mathematics section can be fairly challenging and carries an individual cutoff, while strong Logical Reasoning performance boosts your overall score.',
    },
    highlights: [
      { label: 'Exam Mode', value: 'Online (120 minutes)' },
      { label: 'Core Tracks', value: 'Mathematics & Logical Reasoning' },
      { label: 'Attempts', value: 'Up to 3 per academic year' },
      { label: 'Fast-Track Option', value: 'JEE Main / SAT (when eligible)' },
    ],
    sections: [
      {
        heading: 'NSET Format & Key Topics',
        table: {
          headers: ['Section / Track', 'Focus Areas', 'Student Strategy Note'],
          rows: [
            [
              'Mathematics',
              'Permutations & Combinations, Probability, Number Theory, Logarithms & Exponents, Sets, Statistics, Ratio & Proportions',
              'Do not neglect Math—there is an individual Math cutoff alongside overall score.',
            ],
            [
              'Logical Reasoning & Aptitude',
              'Puzzle deduction, analytical sequences, pattern recognition, quantitative reasoning',
              'High-scoring opportunity if you practice timed accuracy and structured elimination.',
            ],
          ],
        },
      },
      {
        heading: 'How to Prepare Effectively (From a Current SST Student)',
        bullets: [
          'Prioritize Mathematics fundamentals and timed problem solving rather than memorizing formulas.',
          'Practice Logical Reasoning puzzles under strict time limits to protect both speed and accuracy.',
          'Even though coding is not the main part of the written NSET paper, clear structured thinking helps significantly in the post-exam interview rounds.',
          'Remember that candidates can take up to 3 NSET attempts in an academic year to improve their score if needed (confirm current intake limits on Scaler’s official portal).',
        ],
      },
    ],
    sources: [
      { label: 'Official SST Admission & NSET Overview', url: ADMISSION_URL },
      { label: 'Official SST CS & AI Program', url: CS_AI_URL },
    ],
    relatedPaths: [
      '/scaler-admission-guide/',
      '/nset-registration-guide/',
      '/scaler-school-of-technology-review/',
    ],
  },
  {
    path: '/scaler-school-of-technology-review/',
    navLabel: 'SST Review',
    shortTitle: 'SST Student Review',
    title: 'Scaler School of Technology Student Review — Honest Campus & Curriculum Notes',
    metaDescription:
      'Balanced first-hand review of Scaler School of Technology Bengaluru by a current student: software-first curriculum, hostel, campus, fees, and pros vs cons.',
    eyebrow: 'First-Hand Experience',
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
          'The environment at SST is heavily oriented around coding, software projects, and problem solving. A large share of students actively spend time building projects and sharpening programming skills, which creates a motivating peer circle.',
          'Unlike many traditional engineering programs that front-load unrelated first-year coursework, the curriculum starts early with practical computer science and software development concepts.',
        ],
      },
      {
        heading: 'Campus, Hostel & Daily Life in Bengaluru',
        bullets: [
          'Campus size: Relatively compact compared to sprawling traditional university campuses, with a calm and green surrounding neighborhood.',
          'Hostel commute: Located roughly 1.5 km from campus, keeping daily travel straightforward.',
          'Room options: Double, triple, and double-large configurations—not huge, but structured comfortably with natural windows.',
          'Fitness & food: Students receive Cult gym passes with nearby gyms available, and multiple food vendors allow choosing plans or opting out based on preference.',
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
      { label: 'Official Scaler School of Technology', url: APPLY_URL },
      { label: 'Official SST CS & AI Curriculum', url: CS_AI_URL },
    ],
    relatedPaths: [
      '/scaler-admission-guide/',
      '/scaler-nset-exam-guide/',
      '/scaler-nset-referral-code/',
    ],
  },
  {
    path: '/scaler-admission-guide/',
    navLabel: 'Admission Guide',
    shortTitle: 'SST Admission Guide',
    title: 'Scaler School of Technology Admission Guide — Eligibility, NSET & Interviews',
    metaDescription:
      'Complete overview of Scaler School of Technology admissions: age & Class 12 Math eligibility, NSET vs JEE/SAT fast-track, and personal interview rounds.',
    eyebrow: 'Admissions Overview',
    h1: 'Scaler School of Technology Admission Guide',
    answerFirst: {
      question: 'How does admission to Scaler School of Technology work?',
      answer:
        'Admission follows three stages: submitting the online application (academic records + video essay), qualifying through either NSET or eligible JEE Main / SAT fast-track scores, and clearing personal interview rounds assessing problem-solving, communication, and tech alignment.',
    },
    highlights: [
      { label: 'Age Limit', value: 'Max 20 years (as of July 1)' },
      { label: 'Academic Criteria', value: 'Min 60% in Grade 12 Math' },
      { label: 'Fast-Track', value: 'JEE Main 92+ %ile / SAT 1430+' },
      { label: 'Interviews', value: 'Personal interview rounds' },
    ],
    sections: [
      {
        heading: 'Admission Stages Explained',
        ordered: [
          'Online Application & Video Essay: Submit personal details, Grade 10/12 academic records, and a short motivational video essay on the official SST portal.',
          'Entrance Screening (NSET or Fast-Track): Take the 120-minute online NSET exam (Mathematics & Logical Reasoning), or apply via qualifying JEE Main (92+ overall percentile, or 95+ in Mathematics/Physics) or SAT (1430+) scores.',
          'Personal Interviews: Shortlisted applicants attend personal interview rounds. Official guidance describes a two-stage interview flow covering problem solving, conceptual clarity, and motivation; in practice, some applicants (including cohorts I observed) have had two interviews while others experienced a third round depending on evaluation flow.',
          'Final Offer & Scholarship Decision: Admissions and any scholarship awards are communicated based on holistic application, test, and interview performance.',
        ],
      },
      {
        heading: 'Note on Official Verification',
        paragraphs: [
          'Admission cutoffs, fast-track percentile thresholds, and scholarship brackets can be updated by Scaler School of Technology for each incoming batch. Always confirm the latest eligibility rules on Scaler’s official admission page before applying.',
        ],
      },
    ],
    sources: [
      { label: 'Official SST Admission Process', url: ADMISSION_URL },
      { label: 'Official Scaler School of Technology Portal', url: APPLY_URL },
    ],
    relatedPaths: [
      '/nset-registration-guide/',
      '/scaler-nset-exam-guide/',
      '/scaler-school-of-technology-review/',
    ],
  },
  {
    path: '/scaler-nset-faq/',
    navLabel: 'FAQ',
    shortTitle: 'Scaler NSET FAQ',
    title: 'Scaler NSET & Referral Code FAQ — Answers for Applicants (DEEP6F37)',
    metaDescription:
      'Answers to common questions about the Scaler NSET referral code DEEP6F37, registration fee discounts, NSET syllabus, interviews, and official admission links.',
    eyebrow: 'Frequently Asked Questions',
    h1: 'Scaler NSET & Referral Code FAQ',
    answerFirst: {
      question: 'Where can I get verified answers about Scaler NSET and referral code DEEP6F37?',
      answer: `Below are factual, concise answers covering how referral code ${REFERRAL_CODE} works during NSET checkout, current fee expectations, NSET Mathematics & Logical Reasoning format, interview rounds, and links to official Scaler admission pages.`,
    },
    includeFullFaq: true,
    highlights: [
      { label: 'Referral Code', value: REFERRAL_CODE },
      { label: 'Exam Duration', value: '120 minutes (Online)' },
      { label: 'Core Subjects', value: 'Math & Logical Reasoning' },
      { label: 'Author', value: 'Deepak (SST Student)' },
    ],
    sections: [],
    sources: [
      { label: 'Official Scaler School of Technology', url: APPLY_URL },
      { label: 'Official SST Admissions', url: ADMISSION_URL },
      { label: 'Official SST FAQs', url: OFFICIAL_FAQ_URL },
    ],
    relatedPaths: [
      '/scaler-nset-referral-code/',
      '/nset-registration-guide/',
      '/scaler-nset-exam-guide/',
    ],
  },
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
