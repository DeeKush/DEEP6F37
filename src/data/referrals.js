// @ts-check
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
 */

/** @type {Record<'sst', Referral>} */
export const REFERRALS = {
  sst: {
    programme: 'Scaler School of Technology',
    code: 'DEEP6F37',
    officialUrl: 'https://www.scaler.com/school-of-technology/application/',
    referralPath: '/scaler-nset-referral-code/',
    availability: 'unverified',
    verifiedBenefit: null,
    disclosure: 'Deepak may receive a benefit if Scaler approves a qualifying NSET referral.',
    status: 'Eligibility, discount and final price for this code are unverified.',
  },
};

/** @typedef {keyof typeof REFERRALS} ProgrammeId */

/** @param {ProgrammeId} id */
export function hasReferralCode(id) {
  const referral = REFERRALS[id];
  return referral.availability !== 'pending' && Boolean(referral.code);
}
