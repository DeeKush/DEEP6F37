# Scaler NSET Referral Guide

This repository is the independent SST/NSET referral website maintained by Deepak. Its canonical hostname is https://scaler-nset-referral.vercel.app/. Preserve its seven existing public routes, the DEEP6F37 referral code, GA4, verification files and Vercel deployment configuration.

- Keep the site focused on Scaler School of Technology, NSET and applicant guidance.
- Use src/data/admissions.js for changing verified admissions information and src/data/referrals.js for the existing student code. Verify any discount and campaign eligibility before publishing a claim.
- Use the existing React/Vite/Tailwind rendering pipeline, and generate the sitemap from the route registry.
- Check npm run lint, npm run build and npm test before release.
- Obtain owner approval before pushing, deploying, merging to main or changing domains.
