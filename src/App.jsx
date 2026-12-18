import { useState, useEffect, useCallback, useRef } from 'react';
import { Copy, Check } from 'lucide-react';

import { REFERRALS, hasReferralCode } from './data/referrals';
import { getGuideByPath, normalizePath, REFERRAL_PATH } from './data/guides';
import { getSeoForPath, buildStructuredData } from './data/seo';
import { copyToClipboard } from './utils/clipboard';
import { initAnalytics, trackEvent } from './utils/analytics';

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
  setMeta('meta[property="og:image"]', 'content', seo.image);
  setMeta('meta[property="og:image:alt"]', 'content', seo.imageAlt);
  setMeta('meta[name="twitter:image"]', 'content', seo.image);
  setMeta('meta[name="twitter:image:alt"]', 'content', seo.imageAlt);
  setMeta('meta[name="robots"]', 'content', seo.indexable ? 'index, follow' : 'noindex, follow');
  setMeta('meta[name="googlebot"]', 'content', seo.indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow');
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

  const [copiedCode, setCopiedCode] = useState(null);
  const [toastCode, setToastCode] = useState(null);
  const [copyFailed, setCopyFailed] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const copyTimerRef = useRef(null);
  const lastTrackedPath = useRef(null);
  const activeGuide = getGuideByPath(currentPath);
  const programme = currentPath === '/' ? 'sst' : activeGuide?.programme;
  const activeReferral = REFERRALS.sst;
  const showReferral = (currentPath === '/' || activeGuide?.showReferral) && programme && hasReferralCode(programme);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    updateDocumentHead(currentPath);
    if (lastTrackedPath.current === currentPath) return;

    lastTrackedPath.current = currentPath;
    trackEvent('page_view', {
      page_path: currentPath,
      page_title: getSeoForPath(currentPath).title,
    });
    const routeProgramme = currentPath === '/' ? 'sst' : getGuideByPath(currentPath)?.programme;
    if (routeProgramme) {
      trackEvent('programme_viewed', { programme_name: REFERRALS[routeProgramme].programme, programme_id: routeProgramme, source_page: currentPath });
    }
    if (currentPath === REFERRAL_PATH || getGuideByPath(currentPath)?.showReferral) {
      trackEvent('referral_instructions_view', { content_category: 'referral', programme_id: routeProgramme });
    }
    if (currentPath === '/nset-registration-guide/') {
      trackEvent('view_registration_guide', { content_category: 'admissions' });
    }
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 420);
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
      }
      document.getElementById('main-content')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    },
    [currentPath],
  );

  const handleCopy = useCallback(async (id, placement = 'unknown') => {
    if (!hasReferralCode(id)) return;

    const referral = REFERRALS[id];
    const ok = await copyToClipboard(referral.code);
    setCopiedCode(ok ? referral.code : null);
    setToastCode(referral.code);
    setCopyFailed(!ok);
    setToastVisible(true);

    const sourcePage = normalizePath(window.location.pathname);
    const params = {
      programme_id: id,
      programme_name: referral.programme,
      referral_code: referral.code,
      cta_location: placement,
      source_page: sourcePage,
    };
    if (ok) trackEvent('referral_code_copied', params);
    if (id === 'sst') trackEvent('copy_referral_code', { ...params, placement, success: ok });

    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopiedCode(null);
      setToastVisible(false);
    }, 3000);
  }, []);

  function handleOutboundLink(event) {
    if (event.button === 2) return;
    const link = event.target.closest('a[data-cta-location]');
    if (!link || (!link.href.startsWith('mailto:') && new URL(link.href).origin === window.location.origin)) return;
    const destination = new URL(link.href);
    if (destination.hostname !== 'www.scaler.com') return;

    const resource = link.dataset.preparationResource;
    const params = {
      programme_id: 'sst',
      programme_name: REFERRALS.sst.programme,
      cta_location: link.dataset.ctaLocation,
      content_category: resource ? 'preparation' : 'admissions',
      source_page: currentPath,
      link_url: link.href,
    };
    trackEvent('outbound_official_link_click', params);
    if (link.href === REFERRALS.sst.officialUrl) {
      trackEvent('apply_now_click', params);
      trackEvent('click_registration', { ...params, placement: link.dataset.ctaLocation, destination: link.href });
    } else {
      trackEvent('external_link_click', { ...params, url: link.href });
    }
    if (resource) trackEvent('preparation_resource_click', { ...params, resource_id: resource });
  }

  return (
    <div onClick={handleOutboundLink} onAuxClick={handleOutboundLink} className={showReferral ? 'pb-16 sm:pb-0' : undefined}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-white focus:p-3">
        Skip to content
      </a>
      <Navbar onCopy={handleCopy} currentPath={currentPath} onNavigate={handleNavigate} />

      <main id="main-content" tabIndex={-1} className="scroll-mt-36">
        {activeGuide ? (
          <GuidePage
            guide={activeGuide}
            onCopy={handleCopy}
            copiedCode={copiedCode}
            onNavigate={handleNavigate}
          />
        ) : currentPath === '/' ? (
          <>
            <Hero onCopy={handleCopy} copiedCode={copiedCode} onNavigate={handleNavigate} />
            <TrustStats />
            <WhyTrust onNavigate={handleNavigate} />
            <HowToUse onNavigate={handleNavigate} />
            <AboutSstNset onNavigate={handleNavigate} />
            <FAQ onNavigate={handleNavigate} />
            <FinalCTA />
          </>
        ) : (
          <section className="max-w-[960px] mx-auto px-5 py-16">
            <h1 className="text-3xl font-bold mb-4">Page not found</h1>
            <p className="text-text-secondary mb-5">Explore the NSET registration and student guides from the homepage.</p>
            <a className="text-scaler-blue underline" href="/" onClick={(e) => handleNavigate(e, '/')}>Return home</a>
          </section>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <Toast isVisible={toastVisible} copyFailed={copyFailed} code={toastCode} />

      {showReferral && showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border-color px-4 py-3 sm:hidden flex items-center justify-between shadow-2xl">
          <div className="flex flex-col text-left">
            <span className="text-[0.6rem] text-text-secondary uppercase tracking-wider font-bold">
              NSET referral code
            </span>
            <span className="font-code text-sm font-extrabold text-text-primary tracking-widest mt-0.5 leading-none">
              {activeReferral.code}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleCopy(programme, 'mobile_sticky')}
              aria-label={copiedCode === activeReferral.code ? `Copied ${activeReferral.code}` : `Copy ${activeReferral.code}`}
              className="min-h-11 px-3 rounded-lg bg-scaler-blue hover:bg-scaler-blue-hover text-white text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95 cursor-pointer shadow-sm"
            >
              {copiedCode === activeReferral.code ? <Check size={12} /> : <Copy size={12} />}
              {copiedCode === activeReferral.code ? 'Copied' : 'Copy'}
            </button>
            <a
              href={activeReferral.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="mobile_sticky"
              data-programme={programme}
              className="min-h-11 px-3 rounded-lg bg-white border border-border-color text-text-primary text-xs font-bold flex items-center justify-center shadow-sm"
            >
              Apply
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
