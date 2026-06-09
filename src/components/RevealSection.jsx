import React, { memo } from 'react';
import { motion } from 'framer-motion';

const RevealSection = memo(({ id, num, title, children }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.35, ease: 'easeOut' }}
    className="py-16 md:py-24 border-b border-border-color"
  >
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)]">
      <span className="text-sm font-bold tracking-widest text-scaler-blue uppercase block mb-2">
        0{num}.
      </span>
      <h2 className="font-heading text-[clamp(2.05rem,4vw,3rem)] font-extrabold tracking-tight text-text-primary leading-[1.1] mb-8">
        {title}
      </h2>
      {children}
    </div>
  </motion.section>
));

RevealSection.displayName = 'RevealSection';
export default RevealSection;
