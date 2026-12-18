const GA_ID = import.meta.env?.VITE_GA_MEASUREMENT_ID?.trim() || 'G-8VY2KCD5JP';

function isDoNotTrackEnabled() {
  return navigator.doNotTrack === '1' || window.doNotTrack === '1';
}

export function initAnalytics() {
  if (typeof window === 'undefined' || isDoNotTrackEnabled() || window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });

  // Keep local QA events in the queue without sending them to production GA4.
  if (['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || isDoNotTrackEnabled() || !window.gtag) return;

  const pathname = window.location.pathname;
  const pagePath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  window.gtag('event', eventName, {
    page_path: pagePath,
    page_location: `${window.location.origin}${pagePath}`,
    ...params,
  });
}
