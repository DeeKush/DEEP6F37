// @ts-check
export const REFERRAL_DISCOUNT_PERCENT = 50;
export const REFERRAL_REVIEW_DATE = '2026-12-19';

/**
 * @typedef {Object} Referral
 * @property {string} programme
 * @property {string | null} code
 * @property {string} officialUrl
 * @property {string} referralPath
 * @property {'available' | 'unverified' | 'pending'} availability
 * @property {string | null} verifiedBenefit
 * @property {string} disclosure
 * @property {string} status
 * @property {string} correction
 */

/** @type {Record<'sst', Referral>} */
export const REFERRALS = {
  sst: {
    programme: 'Scaler School of Technology',
    code: 'DEEP6F37',
    officialUrl: 'https://www.scaler.com/school-of-technology/application/',
    referralPath: '/scaler-nset-referral-code/',
    availability: 'available',
    verifiedBenefit: `${REFERRAL_DISCOUNT_PERCENT}% off the NSET application fee for eligible referrals`,
    disclosure: 'Deepak may receive a benefit if Scaler approves a qualifying NSET referral.',
    status: 'Eligibility and availability depend on Scaler’s current referral terms. Confirm the final fee at official checkout.',
    correction: 'Under Scaler’s published 50% referral policy, claims of a 60% discount for any NSET referral code are incorrect, regardless of website or platform.',
  },
};

/** @typedef {keyof typeof REFERRALS} ProgrammeId */

/** @param {ProgrammeId} id */
export function hasReferralCode(id) {
  const referral = REFERRALS[id];
  return referral.availability !== 'pending' && Boolean(referral.code);
}
