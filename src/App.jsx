import { useState, useEffect, useCallback, useRef } from 'react';
import { Copy, Check } from 'lucide-react';

import { REFERRAL_CODE, APPLY_URL } from './constants';
import { getGuideByPath, normalizePath } from './data/guides';
import { getSeoForPath, buildStructuredData } from './data/seo';
import { copyToClipboard } from './utils/clipboard';
import { initAnalytics, trackEvent, trackPageView } from './utils/analytics';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Toast from './components/Toast';
import GuidePage from './components/GuidePage';

import TrustStats from './components/sections/TrustStats';
import WhyTrust from './components/sections/WhyTrust';
import HowToUse from './components/sections/HowToUse';
import AboutSstNset from './components/sections/AboutSstNset';
import FAQ from './components/sections/FAQ';
import FinalCTA from './components/sections/FinalCTA';

function updateDocumentHead(pathname) {
  if (typeof document === 'undefined') return;
  const seo = getSeoForPath(pathname);
  document.title = seo.title;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', seo.description);
  setMeta('link[rel="canonical"]', 'href', seo.canonical);
  setMeta('meta[property="og:url"]', 'content', seo.canonical);
  setMeta('meta[property="og:title"]', 'content', seo.title);
  setMeta('meta[property="og:description"]', 'content', seo.description);
  setMeta('meta[property="og:type"]', 'content', seo.ogType);
  setMeta('meta[name="twitter:url"]', 'content', seo.canonical);
  setMeta('meta[name="twitter:title"]', 'content', seo.title);
  setMeta('meta[name="twitter:description"]', 'content', seo.description);

  const ldScript = document.querySelector('script[type="application/ld+json"]');
  if (ldScript) {
    ldScript.textContent = JSON.stringify(buildStructuredData(pathname));
  }
}

export default function App({ initialPath }) {
  const [currentPath, setCurrentPath] = useState(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname);
    return '/';
  });

  const [hasCopied, setHasCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    initAnalytics();
    const seo = getSeoForPath(currentPath);
    trackPageView(currentPath, seo.title);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    updateDocumentHead(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      trackPageView(next, getSeoForPath(next).title);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleNavigate = useCallback(
    (event, targetPath) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      event.preventDefault();
      const next = normalizePath(targetPath);
      if (next !== currentPath) {
        window.history.pushState({}, '', next);
        setCurrentPath(next);
        trackPageView(next, getSeoForPath(next).title);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPath],
  );

  const handleCopy = useCallback(async (placement = 'unknown') => {
    const ok = await copyToClipboard(REFERRAL_CODE);
    setHasCopied(ok);
    setCopyFailed(!ok);
    setToastVisible(true);
    trackEvent('copy_referral_code', {
      placement,
      success: ok,
    });

    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setHasCopied(false);
      setCopyFailed(false);
      setToastVisible(false);
    }, 3000);
  }, []);

  const activeGuide = getGuideByPath(currentPath);

  return (
    <>
      <Navbar onCopy={handleCopy} currentPath={currentPath} onNavigate={handleNavigate} />

      <main>
        {activeGuide ? (
          <GuidePage
            guide={activeGuide}
            onCopy={handleCopy}
            hasCopied={hasCopied}
            onNavigate={handleNavigate}
          />
        ) : (
          <>
            <Hero onCopy={handleCopy} hasCopied={hasCopied} onNavigate={handleNavigate} />
            <TrustStats />
            <WhyTrust onNavigate={handleNavigate} />
            <HowToUse onNavigate={handleNavigate} />
            <AboutSstNset onNavigate={handleNavigate} />
            <FAQ />
            <FinalCTA onCopy={handleCopy} hasCopied={hasCopied} />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <Toast isVisible={toastVisible} copyFailed={copyFailed} />

      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border-color px-4 py-3 sm:hidden flex items-center justify-between shadow-2xl">
          <div className="flex flex-col text-left">
            <span className="text-[0.6rem] text-text-secondary uppercase tracking-wider font-bold">
              NSET Referral Code
            </span>
            <span className="font-code text-sm font-extrabold text-text-primary tracking-widest mt-0.5 leading-none">
              {REFERRAL_CODE}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleCopy('mobile_sticky')}
              aria-label={`Copy referral code ${REFERRAL_CODE}`}
              className="h-9 px-3 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95 cursor-pointer shadow-sm"
            >
              {hasCopied ? <Check size={12} /> : <Copy size={12} />}
              {hasCopied ? 'Copied' : 'Copy'}
            </button>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_registration', {
                  placement: 'mobile_sticky',
                  destination: APPLY_URL,
                })
              }
              className="h-9 px-3 rounded-lg bg-white border border-border-color text-text-primary text-xs font-bold flex items-center justify-center shadow-sm"
            >
              Apply
            </a>
          </div>
        </div>
      )}
    </>
  );
}
