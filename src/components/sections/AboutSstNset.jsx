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
import { NSET, ELIGIBILITY } from '../../data/admissions';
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
    desc: `Scaler’s admissions page lists the following criteria for 2027: ${ELIGIBILITY.age}, ${ELIGIBILITY.maths}. The admissions guide explains where to check borderline cases and fast-track criteria.`,
  },
];

const AboutSstNset = memo(({ onNavigate }) => (
  <RevealSection id="about-sst" title="Life at SST and the NSET Exam">
    <div className="space-y-12">
      <div className="max-w-[80ch] text-text-secondary text-sm leading-relaxed space-y-4">
        <p>
          <strong className="text-text-primary">Scaler School of Technology (SST)</strong> is a 4-year residential undergraduate computer science program in Bengaluru. Admission runs primarily through the{' '}
          <strong className="text-text-primary">{NSET.name} (NSET)</strong> followed by personal interview rounds.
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
              NSET Exam Format
            </h3>
          </div>
          <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
            Scaler describes a {NSET.durationMinutes}-minute online test covering {NSET.subjects}. Use the examples below as practice topics.
          </p>
          <ul className="space-y-2 text-xs">
            <li className="flex items-start gap-2.5">
              <CheckCircle className="text-success shrink-0 mt-0.5" size={14} />
              <span>
                <strong className="text-text-primary">Mathematics:</strong> Algebra, probability, permutations &amp; combinations, number theory, and logarithms.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="text-success shrink-0 mt-0.5" size={14} />
              <span>
                <strong className="text-text-primary">Logical Reasoning &amp; Aptitude:</strong> Puzzles, pattern deduction and analytical reasoning.
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-bg-secondary p-6 sm:p-8 rounded-2xl border border-border-color shadow-sst space-y-4">
          <h3 className="font-heading text-base font-bold text-text-primary flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-scaler-blue" />
            NSET Interviews
          </h3>
          <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
            Scaler describes two rounds for shortlisted applicants, one AI-led and one with a tech professional.
          </p>
        </div>
      </div>

      {/* Topical Authority Hub */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2 border-b border-border-color pb-3">
          <BookOpen size={18} className="text-scaler-blue" />
          <h3 className="font-heading text-lg font-bold text-text-primary">
            Scaler NSET and SST Guides
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDE_ROUTES.filter((guide) => guide.programme === 'sst').map((guide) => (
            <a
              key={guide.path}
              href={guide.path}
              onClick={(e) => onNavigate && onNavigate(e, guide.path)}
              className="group bg-white border border-border-color hover:border-scaler-blue/50 p-5 rounded-xl shadow-sst transition-colors flex flex-col justify-between gap-2"
            >
              <div>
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
