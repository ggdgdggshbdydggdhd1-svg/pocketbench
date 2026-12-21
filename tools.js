'use strict';

function estimate(calls, input, output, inRate, outRate) {
  const values = [calls, input, output, inRate, outRate];
  if (values.some(x => !Number.isFinite(x) || x < 0) ||
      !values.slice(0, 3).every(Number.isSafeInteger)) {
    throw new Error('请输入非负数，请求次数和 Token 数须为整数。');
  }
  const cost = calls * (input * inRate + output * outRate) / 1e6;
  if (!Number.isFinite(cost)) throw new Error('数值过大。');
  return cost;
}

// Count Unicode code points. Keep all separators so joining the pieces is lossless.
function splitText(text, limit) {
  if (!Number.isInteger(limit) || limit < 1) throw new Error('请输入正整数作为分段长度。');
  const chars = Array.from(text), pieces = [];
  let start = 0;
  while (start < chars.length) {
    let end = Math.min(start + limit, chars.length);
    if (end < chars.length) {
      const floor = start + Math.ceil(limit * 0.55);
      for (let i = end; i >= floor; i--) {
        if (/[。！？.!?\n]/u.test(chars[i - 1])) { end = i; break; }
      }
    }
    pieces.push(chars.slice(start, end).join(''));
    start = end;
  }
  return pieces;
}

function cleanLink(line) {
  const raw = line.trim();
  try {
    if (!/^https?:\/\//i.test(raw)) return line;
    new URL(raw);
  } catch { return line; }
  const hash = raw.indexOf('#');
  const base = hash < 0 ? raw : raw.slice(0, hash);
  const q = base.indexOf('?');
  if (q < 0) return line;
  const pairs = base.slice(q + 1).split('&');
  const keep = pairs.filter(pair => {
    const key = pair.split('=')[0];
    try { return !/^(utm_.+|gclid|fbclid|msclkid|dclid|mc_cid|mc_eid|igshid)$/i.test(decodeURIComponent(key)); }
    catch { return true; }
  });
  if (keep.length === pairs.length) return line;
  return base.slice(0, q) + (keep.length ? '?' + keep.join('&') : '') + raw.slice(base.length);
}

if (typeof module !== 'undefined') module.exports = { estimate, splitText, cleanLink };
