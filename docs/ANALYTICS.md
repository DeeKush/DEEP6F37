# Analytics & Privacy Documentation

## Overview
Event tracking is configured in [`index.html`](../index.html) (shared across all 7 prerendered HTML pages using GA4 Measurement ID `G-8VY2KCD5JP`) and [`src/utils/analytics.js`](../src/utils/analytics.js).

## Configuration
- The Google tag (`gtag.js`, ID `G-8VY2KCD5JP`) is loaded in the shared `<head>` of [`index.html`](../index.html) with `anonymize_ip: true`.
- Optional override: `VITE_GA_MEASUREMENT_ID` can be set in Vercel Environment Variables if you ever deploy without the static `<head>` tag.
- No private secrets or API keys are stored in source control.

## Privacy Safeguards
- **Do Not Track (DNT) respected**: If `navigator.doNotTrack === '1'` or `window.doNotTrack === '1'`, `gtag.js` is never loaded and no events are sent.
- **IP anonymization**: `anonymize_ip: true` is configured on initialization.
- **No PII**: Events only record non-identifying UI interactions (`placement`, `question`, `url`, `page_path`). The referral code `DEEP6F37` is a public guide code, never treated as user-identifying data.

## Tracked Events
| Event Name | Trigger | Parameters |
| --- | --- | --- |
| `page_view` | Initial load & client route navigation | `page_path`, `page_title` |
| `copy_referral_code` | Clicking any Copy button (`navbar`, `hero`, `final_cta`, `mobile_sticky`, `guide_*`) | `placement`, `success` |
| `click_registration` | Clicking official Scaler registration links | `placement`, `destination` |
| `view_registration_guide` | Clicking registration guide link from hero card | `placement` |
| `faq_expand` | Expanding an accordion `<details>` FAQ item | `question` |
| `external_link_click` | Clicking footer or official source links | `url` |
