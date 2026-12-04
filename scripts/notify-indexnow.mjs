/**
 * Optional IndexNow submission script for Bing / Yandex / participating search engines.
 * Usage:
 *   INDEXNOW_KEY=your_key node scripts/notify-indexnow.mjs
 *
 * Prerequisites:
 *   Host https://scaler-nset-referral.vercel.app/<INDEXNOW_KEY>.txt containing only <INDEXNOW_KEY>
 *   before running this script.
 */
const HOST = 'scaler-nset-referral.vercel.app';
const KEY = process.env.INDEXNOW_KEY;

if (!KEY) {
  console.error('Missing INDEXNOW_KEY environment variable. Aborting without sending.');
  process.exit(1);
}

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/scaler-nset-referral-code/`,
  `https://${HOST}/nset-registration-guide/`,
  `https://${HOST}/scaler-nset-exam-guide/`,
  `https://${HOST}/scaler-school-of-technology-review/`,
  `https://${HOST}/scaler-admission-guide/`,
  `https://${HOST}/scaler-nset-faq/`,
];

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList: URL_LIST,
};

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${response.status}`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
