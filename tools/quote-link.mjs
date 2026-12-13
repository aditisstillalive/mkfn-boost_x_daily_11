// Checks one draft's X-weighted length and prints its click-to-quote link.
// usage: node tools/quote-link.mjs <make.fun post URL> "<draft text>"
// X counts every link (and a written-out make.fun, which X turns into a link) as 23, the attached quote URL as
// 23 + a space, wide (CJK/emoji-range) characters as 2 and everything else as 1. The limit is 280.

const [, , postUrl, text] = process.argv;
if (!postUrl || !text) {
  console.error('usage: node tools/quote-link.mjs <make.fun post URL> "<draft text>"');
  process.exit(1);
}
if (!/^https:\/\/x\.com\/makefunai\/status\/\d+$/.test(postUrl)) {
  console.error(`not a make.fun post URL: ${postUrl}`);
  process.exit(1);
}

const LINK = /\bhttps?:\/\/\S+|\bmake\.fun(?:\/\S*)?/gi;
function weight(s) {
  let n = 0;
  for (const ch of s.replace(LINK, '')) {
    const c = ch.codePointAt(0);
    n += c <= 0x10ff || (c >= 0x2000 && c <= 0x200d) || (c >= 0x2010 && c <= 0x201f) || (c >= 0x2032 && c <= 0x2037) ? 1 : 2;
  }
  return n + (s.match(LINK)?.length ?? 0) * 23;
}

const len = weight(text) + 24;
const codes = text.match(/makefun-[a-z]+-[a-z]+-[a-z]+/g) ?? [];
const questions = (text.match(/\?/g) ?? []).length;
const problems = [];
if (len > 280) problems.push(`too long: ${len}/280`);
if (!/@makefunai\b/i.test(text)) problems.push('no @makefunai');
if (codes.length !== 1) problems.push(`expected one play code, found ${codes.length}`);
if (questions !== 1) problems.push(`expected exactly one question, found ${questions}`);
if ((text.match(/wkwk/gi) ?? []).length > 1) problems.push('more than one wkwk');
if (/\blu\b/i.test(text)) problems.push('uses "lu"; write "lo"');

console.log(`${len}/280 ${problems.length ? 'PROBLEMS: ' + problems.join('; ') : 'ok'}`);
console.log(`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(postUrl)}`);
process.exit(problems.length ? 2 : 0);
