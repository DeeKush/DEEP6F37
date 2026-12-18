import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initAnalytics, trackEvent } from '../src/utils/analytics.js';

test('the local GA4 queue initializes once and preserves programme events', () => {
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  const previousNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator');

  try {
    globalThis.window = { location: { hostname: 'localhost', origin: 'http://localhost:4174', pathname: '/scaler-nset-referral-code/' } };
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { doNotTrack: '0' } });
    globalThis.document = { createElement() { throw new Error('Local preview must not load the production tag'); } };

    initAnalytics();
    initAnalytics();
    trackEvent('programme_viewed', { programme_id: 'sst' });
    trackEvent('referral_code_copied', { programme_id: 'sst', referral_code: 'DEEP6F37' });

    const queue = window.dataLayer.map((entry) => Array.from(entry));
    assert.equal(queue.filter(([kind]) => kind === 'config').length, 1);
    assert.equal(queue.filter(([kind]) => kind === 'js').length, 1);
    assert.deepEqual(queue.at(-1), ['event', 'referral_code_copied', {
      page_path: '/scaler-nset-referral-code/',
      page_location: 'http://localhost:4174/scaler-nset-referral-code/',
      programme_id: 'sst',
      referral_code: 'DEEP6F37',
    }]);

    const count = window.dataLayer.length;
    window.doNotTrack = '1';
    trackEvent('apply_now_click', { programme_id: 'sst' });
    assert.equal(window.dataLayer.length, count);
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
    if (previousNavigator) Object.defineProperty(globalThis, 'navigator', previousNavigator);
    else delete globalThis.navigator;
  }
});
