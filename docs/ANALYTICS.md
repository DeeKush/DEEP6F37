# NSET Analytics

The existing GA4 measurement ID is the default in src/utils/analytics.js, optionally overridden via VITE_GA_MEASUREMENT_ID. GA initializes once, honors DNT and queues local test events without production network calls.

Events include page_view, programme_viewed (sst), referral_code_copied, copy_referral_code (legacy), apply_now_click, click_registration (legacy), referral_instructions_view, preparation_resource_click, faq_expand, outbound_official_link_click, external_link_click (legacy), and view_registration_guide.

Properties include programme_id, programme_name, source_page, cta_location, public referral code and the controlled official link URL when relevant. Compare new events and their legacy aliases separately to avoid double counts. Disable enhanced measurement history page changes in GA4 when manual SPA page views are active.

Funnel: organic landing → code copied → official application opened → legitimately confirmed provider referral when available. Custom events include no applicant PII.
