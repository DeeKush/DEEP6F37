import { memo } from 'react';
import { ADMISSION_URL } from '../../constants';
import { JANUARY_ROUND, NSET } from '../../data/admissions';

const FACTS = [
  ['Application deadline', JANUARY_ROUND.deadline],
  ['Exam date', JANUARY_ROUND.examDate],
  ['Standard application fee', JANUARY_ROUND.applicationFee],
  ['Exam duration', `${NSET.durationMinutes} minutes online`],
];

const TrustStats = memo(() => (
  <section className="bg-bg-primary border-b border-border-color py-8" aria-labelledby="jan-round">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)]">
      <h2 id="jan-round" className="font-heading text-lg font-bold text-text-primary mb-4">
        Scaler NSET {JANUARY_ROUND.name}
      </h2>
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        {FACTS.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border-color p-3">
            <dt className="text-text-secondary">{label}</dt>
            <dd className="mt-1 font-bold text-text-primary">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-text-secondary">
        These dates and fees apply to the January round. See{' '}
        <a href={ADMISSION_URL} data-cta-location="round_facts" className="text-scaler-blue underline">
          Scaler’s admissions page
        </a>{' '}
        for current rounds and availability.
      </p>
    </div>
  </section>
));

TrustStats.displayName = 'TrustStats';
export default TrustStats;
