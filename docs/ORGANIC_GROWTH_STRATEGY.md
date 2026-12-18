> Historical strategy. Refer to SEO_AUDIT.md and SEO_ROADMAP.md for current verified facts and campaign terms.

# Organic Growth, Indexing & Community Distribution Guide

## 1. Search Console & Webmaster Setup

### Google Search Console
1. Open [Google Search Console](https://search.google.com/search-console) and add `https://scaler-nset-referral.vercel.app/` as a URL-prefix property.
2. Verify ownership using the existing static file:
   `https://scaler-nset-referral.vercel.app/googledfd71d59381d95c9.html`
3. Submit the sitemap URL:
   `https://scaler-nset-referral.vercel.app/sitemap.xml`
4. Run **URL Inspection** on `/` and the 6 guide URLs, then click **Request Indexing** if needed.

### Bing Webmaster Tools & IndexNow
1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and import from Google Search Console or verify via meta/XML.
2. Submit `https://scaler-nset-referral.vercel.app/sitemap.xml`.
3. Optional IndexNow setup:
   - Generate an IndexNow key in Bing Webmaster Tools.
   - Save `<YOUR_KEY>.txt` in `public/` containing only `<YOUR_KEY>` and deploy.
   - Run `INDEXNOW_KEY=<YOUR_KEY> node scripts/notify-indexnow.mjs` only when genuinely adding or updating pages.

---

## 2. Relevant Communities & Authentic Distribution Strategy

### Target Platforms
- **Reddit**: `r/JEENEETards`, `r/Btechtards`, `r/developersIndia`, `r/Indian_Academia`, `r/Scaler` (where rules allow)
- **Quora**: Questions on *"Is Scaler School of Technology worth it?"*, *"How difficult is NSET?"*, *"Scaler NSET referral code"*
- **LinkedIn**: Authentic first-year student reflections for high school seniors & parents researching tech-focused CS programs
- **WhatsApp / Telegram / Discord**: NSET prep study groups, JEE/CUET alternative discussion groups

### Core Rules to Avoid Spam
1. **Lead with genuine value**: Answer the student's actual question (exam math cutoff, hostel commute, fees vs traditional BTech) completely inside the post/comment.
2. **Disclose ownership**: Clearly state *"I'm a first-year student at SST and put together an independent guide (which includes my referral code DEEP6F37 if you need one)"*.
3. **Respect subreddit rules**: Many subreddits prohibit unsolicited referral links—participate honestly in discussions and only share links where helpful and permitted.

---

## 3. Ready-to-Edit Community Drafts

### A. Quora Answer Draft — "Is there a referral code for Scaler NSET & how does registration work?"
> I'm currently a first-year student at Scaler School of Technology in Bengaluru. When registering for NSET, there is a referral/coupon code box on the registration payment summary page before checkout.
>
> Historically, student referral codes have offered up to ₹500 off the standard ₹1,000 NSET registration fee when an active referral campaign applies—though you should always check the updated total on Scaler's checkout screen before paying because fee policies can change.
>
> Also, don't overlook NSET preparation: the written paper is 120 minutes online covering Mathematics and Logical Reasoning, and Mathematics has an individual cutoff alongside your overall score. After clearing NSET (or qualifying via JEE Main/SAT fast-track), you go through personal interviews.
>
> *(Disclosure: I maintain an independent student guide with registration steps, exam notes, and my referral code `DEEP6F37` here: https://scaler-nset-referral.vercel.app/ — it's an unofficial student page, so always verify current admission rules on scaler.com/school-of-technology.)*

### B. Reddit Response Draft — Explaining NSET Registration & Preparation
> Quick breakdown from someone currently in first year at SST Bengaluru:
>
> 1. **Application + Video Essay**: On `scaler.com/school-of-technology`, you fill in Class 10/12 details and submit a short video essay. (If you have 92+ %ile JEE Main or 1430+ SAT, check their fast-track eligibility too.)
> 2. **Exam Pattern**: 2-hour online test with Mathematics (algebra, PnC, probability, number theory, logs) and Logical Reasoning. Don't sleep on Math—there's a sectional cutoff in addition to overall score.
> 3. **Interviews**: Typically 2 interview rounds focusing on problem solving and structured thinking (a few peers had 3 depending on the cohort flow).
> 4. **Fee / Referral**: Before paying the NSET registration fee, there's a coupon/referral input at checkout. If you want a student referral code to try, mine is `DEEP6F37` (historically gives up to ₹500 off when active, just confirm the updated price before paying).
>
> I wrote up my honest pros/cons (campus, ~1.5 km hostel, fees, curriculum) in a short student guide if helpful: https://scaler-nset-referral.vercel.app/scaler-school-of-technology-review/

### C. LinkedIn Post Draft
> A lot of Class 12 students exploring JEE, CUET, and software-focused undergraduate options ask what studying at Scaler School of Technology in Bengaluru is actually like—and how NSET works.
>
> I put together an independent, balanced student guide covering:
> • How the 120-minute NSET exam (Math + Logical Reasoning) and interviews work
> • Honest trade-offs: software-first curriculum & coding peer group vs. higher fees & a newer institution
> • Step-by-step NSET registration notes (plus my student referral code `DEEP6F37` if you want to check for a fee waiver at checkout)
>
> Hope this helps anyone shortlisting colleges right now: https://scaler-nset-referral.vercel.app/
> *(Independent student resource, not an official Scaler page.)*

### D. Short WhatsApp Sharing Message
> Hey! If you're registering for the Scaler NSET exam, here's an independent student guide by a current SST Bengaluru student with the registration steps, NSET syllabus/interview notes, and referral code `DEEP6F37` (enter at checkout and check if the fee waiver applies): https://scaler-nset-referral.vercel.app/

### E. Admission Guide Introduction Snippet
> Applying to Scaler School of Technology? Start by reviewing official eligibility on `scaler.com/school-of-technology/admission/`, preparing your Class 10/12 academic details and video essay, and checking whether you qualify via NSET (Mathematics + Logical Reasoning) or JEE/SAT fast-track screening. You can follow our 6-step registration checklist at https://scaler-nset-referral.vercel.app/nset-registration-guide/.
