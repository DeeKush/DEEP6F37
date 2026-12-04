# Analytics & Privacy Documentation

## Overview
Event tracking is implemented in [`src/utils/analytics.js`](../src/utils/analytics.js) using an optional, privacy-conscious Google Analytics 4 (GA4) setup.

## Configuration
1. Create a GA4 Web data stream in Google Analytics for `https://scaler-nset-referral.vercel.app/`.
2. Add the Measurement ID (`G-XXXXXXXXXX`) as a **Vercel Environment Variable**:
   - Key: `VITE_GA_MEASUREMENT_ID`
   - Environments: `Production`
3. Trigger a fresh deployment so Vite injects `import.meta.env.VITE_GA_MEASUREMENT_ID` at build time.
   - No secrets or Measurement IDs are hardcoded in source control.
   - If `VITE_GA_MEASUREMENT_ID` is unset, tracking functions act as safe no-ops.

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
