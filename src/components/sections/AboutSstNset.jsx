import React, { memo } from 'react';
import { BrainCircuit, Landmark, Award, Users, Compass, HelpCircle, CheckCircle } from 'lucide-react';
import RevealSection from '../RevealSection';

const SST_FEATURES = [
  {
    icon: BrainCircuit,
    title: 'AI-Focused Curriculum',
    desc: 'Integrates generative AI tools, prompt engineering, and modern development workflows directly into the foundational computer science curriculum.'
  },
  {
    icon: Award,
    title: 'Industry Mentorship',
    desc: 'Regular direct engagement and mentorship from engineering leaders, tech architects, and startup founders.'
  },
  {
    icon: Landmark,
    title: 'Project-Based Learning',
    desc: 'Practical software building, full-stack application development, and labs replacing traditional rote engineering memorization.'
  },
  {
    icon: Users,
    title: 'Peer Learning Environment',
    desc: 'A dedicated coding community where students collaborate on building products, hackathons, and open-source contributions.'
  },
  {
    icon: Compass,
    title: 'Bengaluru Tech Ecosystem',
    desc: 'Based in Bengaluru, the silicon valley of India, providing students immediate proximity to internships, tech meetups, and networking.'
  }
];

const AboutSstNset = memo(() => (
  <RevealSection id="about-sst" num={4} title="About SST & NSET">
    <div className="space-y-12">
      {/* Overview Block */}
      <div className="max-w-[80ch] text-text-secondary text-sm leading-relaxed space-y-4">
        <p>
          Scaler School of Technology (SST) is an intensive undergraduate program in software engineering based in Bengaluru. Created by InterviewBit, the curriculum prioritizes skills that directly prepare students for top-tier software roles.
        </p>
        <p>
          To secure admission, candidates must clear the <strong className="text-text-primary">National Scaler Entrance Test (NSET)</strong>. Below is a comprehensive overview of the program design and the admissions entrance exam.
        </p>
      </div>

      {/* Grid of 5 SST Features */}
      <div className="space-y-4">
        <h3 className="font-heading text-lg font-bold text-text-primary border-b border-border-color pb-3">
          Scaler School of Technology Highlights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SST_FEATURES.map((feat, idx) => {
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
                <p className="text-text-secondary text-xs leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* NSET Details Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {/* NSET Info Card */}
        <div className="bg-bg-secondary p-6 sm:p-8 rounded-2xl border border-border-color shadow-sst space-y-4">
          <div className="flex items-center gap-3">
            <HelpCircle className="text-scaler-blue" size={20} />
            <h4 className="font-heading text-md font-bold text-text-primary">NSET Written Exam Structure</h4>
          </div>
          <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
            The NSET exam tests analytical strength and quantitative skill. Candidates receive questions across two key tracks:
          </p>
          <ul className="space-y-2 text-xs">
            <li className="flex items-start gap-2.5">
              <CheckCircle className="text-success shrink-0 mt-0.5" size={14} />
              <span><strong className="text-text-primary">Mathematics:</strong> Covers core algebra, quantitative aptitude, and calculus. A specific math cutoff applies.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="text-success shrink-0 mt-0.5" size={14} />
              <span><strong className="text-text-primary">Logical Reasoning:</strong> Verifies puzzle deduction, spatial logic, and pattern structures.</span>
            </li>
          </ul>
        </div>

        {/* NSET Code Use Card */}
        <div className="bg-bg-secondary p-6 sm:p-8 rounded-2xl border border-border-color shadow-sst space-y-4">
          <h4 className="font-heading text-md font-bold text-text-primary flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-scaler-blue" />
            Interview & Referral Application
          </h4>
          <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
            After written clearance, candidates undergo <strong className="text-text-primary">2 to 3 personal interviews</strong> evaluating coding aptitude, alignment, and problem-solving velocity.
          </p>
          <div className="p-4 rounded-xl bg-scaler-blue/5 border border-scaler-blue/10 text-xs text-text-secondary leading-relaxed">
            <strong className="text-text-primary">Note for Applicants:</strong> You can apply your student referral code during fee payment to deduct ₹500 from the entrance test charge.
          </div>
        </div>
      </div>
    </div>
  </RevealSection>
));

AboutSstNset.displayName = 'AboutSstNset';
export default AboutSstNset;
