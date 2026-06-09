import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ExternalLink, ShieldCheck, UserCheck, CalendarCheck, Zap } from 'lucide-react';
import { REFERRAL_CODE, LAST_VERIFIED, APPLY_URL } from '../constants';

const Hero = memo(({ onCopy, hasCopied }) => (
  <section className="py-12 md:py-20 bg-bg-primary border-b border-border-color" id="top">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Left Column (65% split): Text, Trust row, and referral card */}
      <div className="lg:col-span-8 flex flex-col items-start text-left space-y-6">
        <div>
          <span className="text-sm font-bold tracking-widest text-scaler-blue uppercase block mb-2">
            01. Referral Code
          </span>
          <h1 className="font-heading text-[clamp(2.05rem,4vw,3.25rem)] font-extrabold text-text-primary tracking-tight leading-[1.1] mb-2">
            Scaler NSET Referral Code 2026
          </h1>
          <p className="text-text-secondary text-sm sm:text-md mt-2 max-w-xl leading-relaxed">
            Get ₹500 off your NSET registration fee using the latest verified referral code.
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 gap-3 w-full max-w-md border-t border-b border-border-color py-4">
          <div className="flex items-center gap-2.5 text-[0.7rem] sm:text-xs text-text-secondary font-medium">
            <UserCheck size={14} className="text-scaler-blue shrink-0" />
            <span>Verified SST Student Resource</span>
          </div>
          <div className="flex items-center gap-2.5 text-[0.7rem] sm:text-xs text-text-secondary font-medium">
            <CalendarCheck size={14} className="text-scaler-blue shrink-0" />
            <span>Last Updated: {LAST_VERIFIED}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[0.7rem] sm:text-xs text-text-secondary font-medium">
            <ShieldCheck size={14} className="text-scaler-blue shrink-0" />
            <span>Working Referral Code</span>
          </div>
          <div className="flex items-center gap-2.5 text-[0.7rem] sm:text-xs text-text-secondary font-medium">
            <Zap size={14} className="text-scaler-blue shrink-0" />
            <span>Instant Copy & Waiver</span>
          </div>
        </div>

        {/* Centered Referral Code Card with Verification Badge */}
        <div id="referral" className="bg-bg-secondary border border-border-color p-6 sm:p-8 rounded-2xl w-full max-w-md shadow-sst text-center flex flex-col items-center">
          <span className="text-[0.65rem] font-bold text-text-secondary uppercase tracking-widest block mb-2">
            Referral Code
          </span>
          
          <div className="font-code text-[clamp(2.3rem,4.5vw,3.5rem)] font-extrabold text-text-primary tracking-widest leading-none my-3 select-all">
            {REFERRAL_CODE}
          </div>

          <div className="mb-4">
            <span className="bg-success/10 text-success border border-success/20 rounded-full px-3 py-1 text-[0.7rem] inline-flex items-center gap-1.5 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
              Verified {LAST_VERIFIED}
            </span>
          </div>
          
          <div className="text-xs sm:text-sm text-text-secondary font-semibold mb-6">
            Save ₹500 on NSET Registration
          </div>

          <div className="flex gap-3 w-full">
            <button
              onClick={onCopy}
              className="flex-1 h-11 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer shadow-sm"
            >
              {hasCopied ? <Check size={14} /> : <Copy size={14} />}
              {hasCopied ? 'Code Copied!' : 'Copy Code'}
            </button>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-11 rounded-lg bg-white border border-border-color hover:bg-bg-secondary text-text-primary text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] shadow-sm"
            >
              Apply Now <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* Right Column (35% split): SST Campus Image */}
      <div className="lg:col-span-4 w-full flex justify-center">
        <div className="w-full max-w-xs rounded-2xl overflow-hidden border border-border-color shadow-sst bg-bg-secondary">
          <img 
            src="/scaler_campus.png" 
            alt="Scaler School of Technology Campus Bengaluru" 
            className="w-full h-auto object-cover aspect-video sm:aspect-square lg:aspect-auto"
          />
          <div className="p-3 bg-white text-center text-[0.65rem] text-text-secondary border-t border-border-color font-medium">
            Scaler School of Technology, Bengaluru Campus
          </div>
        </div>
      </div>
    </div>
  </section>
));

Hero.displayName = 'Hero';
export default Hero;
