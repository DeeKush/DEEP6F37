const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
let initialized = false;

function isDoNotTrackEnabled() {
  if (typeof navigator === 'undefined') return false;
  return navigator.doNotTrack === '1' || window.doNotTrack === '1';
}

export function initAnalytics() {
  if (
    initialized ||
    typeof window === 'undefined' ||
    typeof window.gtag === 'function' ||
    !GA_ID ||
    isDoNotTrackEnabled()
  ) {
    return;
  }

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    anonymize_ip: true,
    send_page_view: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || isDoNotTrackEnabled()) return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackPageView(path, title) {
  trackEvent('page_view', {
    page_path: path,
    page_title: title,
  });
}
