import React, { memo } from 'react';
import {
  BrainCircuit,
  Landmark,
  Award,
  Users,
  Compass,
  HelpCircle,
  CheckCircle,
  BookOpen,
} from 'lucide-react';
import { GUIDE_ROUTES } from '../../data/guides';
import RevealSection from '../RevealSection';

const SST_HIGHLIGHTS = [
  {
    icon: BrainCircuit,
    title: 'Software-Focused Early Curriculum',
    desc: 'Starts with computer science, coding, and software engineering fundamentals early rather than front-loading unrelated engineering coursework.',
  },
  {
    icon: Users,
    title: 'Coding-Oriented Peer Group',
    desc: 'A Bengaluru student community actively spending time building projects, practicing programming, and participating in hackathons.',
  },
  {
    icon: Landmark,
    title: 'Bengaluru Campus & Hostel (~1.5 km)',
    desc: 'Compact campus in a calm, green area with hostels ~1.5 km away (double, triple, and double-large rooms), Cult gym access, and flexible food vendors.',
  },
  {
    icon: Award,
    title: 'Balanced Trade-Offs to Consider',
    desc: 'SST is relatively new without decades of alumni legacy, carries significantly higher fees than many traditional colleges, and is built specifically for software paths.',
  },
  {
    icon: Compass,
    title: 'Official Eligibility & Fast-Track',
    desc: 'General criteria include max age 20 (as of July 1) and min 60% in Grade 12 Math; qualifying JEE Main (92+ %ile) or SAT (1430+) scores can fast-track to interviews.',
  },
];

const AboutSstNset = memo(({ onNavigate }) => (
  <RevealSection id="about-sst" num={4} title="SST Experience, NSET Exam & Deep-Dive Guides">
    <div className="space-y-12">
      <div className="max-w-[80ch] text-text-secondary text-sm leading-relaxed space-y-4">
        <p>
          <strong className="text-text-primary">Scaler School of Technology (SST)</strong> is a 4-year residential undergraduate computer science program in Bengaluru. Admission runs primarily through the{' '}
          <strong className="text-text-primary">National Scaler Entrance Test (NSET)</strong> followed by personal interview rounds.
        </p>
        <p>
          Below is a balanced overview from my first year at SST, followed by dedicated guides covering registration, exam strategy, admissions, and campus life.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-heading text-lg font-bold text-text-primary border-b border-border-color pb-3">
          First-Hand SST Observations &amp; Key Considerations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SST_HIGHLIGHTS.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-bg-secondary border border-border-color p-6 rounded-2xl flex flex-col items-start shadow-sst"
              >
                <div className="w-9 h-9 rounded-lg bg-scaler-blue/5 text-scaler-blue flex items-center justify-center mb-4 shrink-0">
                  <Icon size={18} />
                </div>
                <h4 className="font-heading text-sm font-bold text-text-primary mb-2">
                  {feat.title}
                </h4>
                <p className="text-text-secondary text-xs leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
        <div className="bg-bg-secondary p-6 sm:p-8 rounded-2xl border border-border-color shadow-sst space-y-4">
          <div className="flex items-center gap-3">
            <HelpCircle className="text-scaler-blue" size={20} />
            <h3 className="font-heading text-base font-bold text-text-primary">
              NSET Written Exam Structure (120 Minutes Online)
            </h3>
          </div>
          <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
            NSET evaluates quantitative reasoning and problem solving across two tracks (up to 3 attempts per academic year):
          </p>
          <ul className="space-y-2 text-xs">
            <li className="flex items-start gap-2.5">
              <CheckCircle className="text-success shrink-0 mt-0.5" size={14} />
              <span>
                <strong className="text-text-primary">Mathematics:</strong> Algebra, probability, permutations &amp; combinations, number theory, and logarithms. Carries an individual section cutoff.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="text-success shrink-0 mt-0.5" size={14} />
              <span>
                <strong className="text-text-primary">Logical Reasoning &amp; Aptitude:</strong> Puzzles, pattern deduction, and analytical speed to boost overall score.
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-bg-secondary p-6 sm:p-8 rounded-2xl border border-border-color shadow-sst space-y-4">
          <h3 className="font-heading text-base font-bold text-text-primary flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-scaler-blue" />
            Interviews &amp; Referral Application
          </h3>
          <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
            After written clearance (or qualifying JEE/SAT fast-track scores), candidates attend personal interview rounds—typically two structured interviews (some students have had three depending on evaluation flow).
          </p>
          <div className="p-4 rounded-xl bg-scaler-blue/5 border border-scaler-blue/10 text-xs text-text-secondary leading-relaxed">
            <strong className="text-text-primary">Checkout Reminder:</strong> Referral code <span className="font-code font-bold text-text-primary">DEEP6F37</span> applies only to the registration fee summary—verify the discounted payable amount before completing payment.
          </div>
        </div>
      </div>

      {/* Topical Authority Hub */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2 border-b border-border-color pb-3">
          <BookOpen size={18} className="text-scaler-blue" />
          <h3 className="font-heading text-lg font-bold text-text-primary">
            Explore Dedicated Scaler NSET &amp; SST Guides
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDE_ROUTES.map((guide) => (
            <a
              key={guide.path}
              href={guide.path}
              onClick={(e) => onNavigate && onNavigate(e, guide.path)}
              className="group bg-white border border-border-color hover:border-scaler-blue/50 p-5 rounded-xl shadow-sst transition-colors flex flex-col justify-between gap-2"
            >
              <div>
                <span className="text-[0.65rem] font-bold uppercase tracking-wider text-scaler-blue block mb-1">
                  {guide.eyebrow}
                </span>
                <h4 className="font-heading text-sm font-bold text-text-primary group-hover:text-scaler-blue transition-colors">
                  {guide.shortTitle}
                </h4>
                <p className="text-xs text-text-secondary mt-1.5 leading-relaxed line-clamp-2">
                  {guide.metaDescription}
                </p>
              </div>
              <span className="text-xs font-semibold text-scaler-blue pt-1">
                Read guide &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  </RevealSection>
));

AboutSstNset.displayName = 'AboutSstNset';
export default AboutSstNset;
