import { memo } from 'react';
import { ExternalLink } from 'lucide-react';
import { APPLY_URL } from '../../constants';

const FinalCTA = memo(() => (
  <section className="bg-[#F0F5FF] border-b border-border-color py-14 md:py-20 text-center" id="final-cta">
    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary mb-4">
      Ready to apply for NSET?
    </h2>
    <a
      href={APPLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-location="final_cta"
      className="inline-flex min-h-11 items-center gap-2 px-4 rounded-lg bg-scaler-blue text-white text-sm font-bold"
    >
      Open Scaler application <ExternalLink size={13} />
    </a>
  </section>
));

FinalCTA.displayName = 'FinalCTA';
export default FinalCTA;
