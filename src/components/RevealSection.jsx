import React, { memo } from 'react';

const RevealSection = memo(({ id, title, children }) => (
  <section id={id} className="py-14 md:py-20 border-b border-border-color">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)]">
      <h2 className="font-heading text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold tracking-tight text-text-primary leading-[1.15] mb-8">
        {title}
      </h2>
      {children}
    </div>
  </section>
));

RevealSection.displayName = 'RevealSection';
export default RevealSection;
