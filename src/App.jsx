import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';

import { REFERRAL_CODE, APPLY_URL } from './constants';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Toast from './components/Toast';

import TrustStats from './components/sections/TrustStats';
import WhyTrust from './components/sections/WhyTrust';
import HowToUse from './components/sections/HowToUse';
import AboutSstNset from './components/sections/AboutSstNset';
import FAQ from './components/sections/FAQ';
import FinalCTA from './components/sections/FinalCTA';

const SECTION_IDS = ['top', 'referral', 'why-trust', 'how-to-use', 'about-sst', 'faq'];

export default function App() {
  const [hasCopied, setHasCopied] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const activeSection = useActiveSection(SECTION_IDS);

  // Monitor scroll for mobile sticky bar visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(REFERRAL_CODE);
    setHasCopied(true);
    setToastVisible(true);
    const id = setTimeout(() => {
      setHasCopied(false);
      setToastVisible(false);
    }, 3000);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      <Navbar onCopy={handleCopy} activeSection={activeSection} />

      <main>
        <Hero onCopy={handleCopy} hasCopied={hasCopied} />
        
        <TrustStats />
        
        <WhyTrust />
        
        <HowToUse />
        
        <AboutSstNset />
        
        <FAQ />
        
        <FinalCTA onCopy={handleCopy} hasCopied={hasCopied} />
      </main>

      <Footer />
      
      <Toast isVisible={toastVisible} />

      {/* Mobile Sticky bottom referral bar (Light theme styled) */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.15 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border-color px-4 py-3 sm:hidden flex items-center justify-between shadow-2xl"
          >
            <div className="flex flex-col text-left">
              <span className="text-[0.55rem] text-text-secondary uppercase tracking-wider font-bold">
                NSET Referral Code
              </span>
              <span className="font-code text-sm font-extrabold text-text-primary tracking-widest mt-0.5 leading-none">
                {REFERRAL_CODE}
              </span>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="h-9 px-3 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95 cursor-pointer shadow-sm"
                aria-label="Copy referral code"
              >
                {hasCopied ? <Check size={12} /> : <Copy size={12} />}
                {hasCopied ? 'Copied' : 'Copy'}
              </button>
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3 rounded-lg bg-white border border-border-color text-text-primary text-xs font-bold flex items-center justify-center shadow-sm"
              >
                Apply
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
