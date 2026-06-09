import React, { memo } from 'react';
import { LAST_VERIFIED } from '../constants';

const Footer = memo(() => (
  <footer className="py-12 border-t border-border-color bg-bg-secondary text-xs text-text-secondary">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      {/* Branding and info */}
      <div className="md:col-span-6 space-y-3">
        <div className="font-heading font-extrabold text-[1rem] text-text-primary flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-scaler-blue rounded flex items-center justify-center text-[0.5rem] text-white font-black shrink-0">
            S
          </span>
          Scaler Referral Guide
        </div>
        <p className="leading-relaxed max-w-sm text-[0.75rem]">
          Created by Deepak to help future peers save on NSET registration fee payments.
        </p>
        <p className="text-[0.65rem] text-text-secondary/70">
          Last Verified & Checked: <strong className="text-text-primary font-bold">{LAST_VERIFIED}</strong>
        </p>
      </div>

      {/* Navigation Quick Links */}
      <div className="md:col-span-3 space-y-3">
        <h4 className="font-heading font-bold text-text-primary uppercase tracking-wider text-[0.65rem]">Navigation</h4>
        <nav className="flex flex-col gap-2 text-[0.75rem]">
          <a href="#top" className="hover:text-scaler-blue transition-colors">Home</a>
          <a href="#referral" className="hover:text-scaler-blue transition-colors">Referral Code</a>
          <a href="#about-sst" className="hover:text-scaler-blue transition-colors">About SST</a>
          <a href="#faq" className="hover:text-scaler-blue transition-colors">FAQ</a>
        </nav>
      </div>

      {/* Admissions resources */}
      <div className="md:col-span-3 space-y-3">
        <h4 className="font-heading font-bold text-text-primary uppercase tracking-wider text-[0.65rem]">Admissions Portal</h4>
        <nav className="flex flex-col gap-2 text-[0.75rem]">
          <a 
            href="https://www.scaler.com/school-of-technology/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-scaler-blue transition-colors"
          >
            Official Website
          </a>
          <a 
            href="https://www.scaler.com/school-of-technology/admissions" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-scaler-blue transition-colors"
          >
            SST Admissions Process
          </a>
        </nav>
      </div>
    </div>
    
    {/* Dedicated Disclaimer Block (Priority 8) */}
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] border-t border-border-color mt-8 pt-6 text-left">
      <h5 className="font-heading font-bold text-text-primary text-[0.7rem] uppercase tracking-wider mb-2">
        Independent Student Resource
      </h5>
      <p className="text-[0.65rem] text-text-secondary/80 leading-relaxed max-w-2xl">
        This website is maintained independently by an SST student and is not operated, endorsed, or officially managed by Scaler School of Technology. All product names, trademarks, and registered trademarks belong to their respective owners.
      </p>
    </div>

    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] mt-4 text-left text-[0.65rem] text-text-secondary/50">
      © {new Date().getFullYear()} Scaler Referral Guide. Maintained by Deepak (SST Student). All rights reserved.
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
