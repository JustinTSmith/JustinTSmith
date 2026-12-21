#!/usr/bin/env node
// Flags text blocks whose last wrapped line holds 1 or 2 words (orphans).
// Usage: node orphan-lint.js <file.html> [--widths 375,768,1280] [--json]
// Exit 0 = clean, 1 = orphans found, 2 = usage/runtime error.
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = require('/opt/pw-browsers/../node_modules/playwright')); }

const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith('--'));
if (!file) { console.error('usage: orphan-lint.js <file.html> [--widths 375,768,1280] [--json]'); process.exit(2); }
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args[wi + 1].split(',').map(Number) : [375, 768, 1280];
const asJson = args.includes('--json');

(async () => {
  const browser = await chromium.launch();
  const findings = [];
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('file://' + path.resolve(file), { waitUntil: 'load', timeout: 20000 }).catch(() => {});
    await page.evaluate(() => document.fonts && document.fonts.ready);
    const hits = await page.evaluate(() => {
      const SEL = 'h1,h2,h3,h4,h5,h6,p,li,dd,dt,td,th,figcaption,blockquote,cite,summary,label,.lead,.tldr';
      const out = [];
      for (const el of document.querySelectorAll(SEL)) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || el.offsetParent === null && cs.position !== 'fixed') continue;
        // Skip if a matched block descendant will be checked on its own.
        if (el.querySelector('p,li,h1,h2,h3,h4,h5,h6,blockquote,table,ul,ol,dl')) continue;
        const words = [];
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          const re = /\S+/g; let m;
          while ((m = re.exec(n.data))) {
            const r = document.createRange();
            r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
            const rects = r.getClientRects();
            if (!rects.length) continue;
            const last = rects[rects.length - 1];
            words.push({ w: m[0], top: Math.round(last.top), h: last.height });
          }
        }
        if (words.length < 4) continue;
        const lines = [];
        for (const w of words) {
          const L = lines[lines.length - 1];
          if (L && Math.abs(w.top - L.top) < Math.max(4, w.h / 2)) L.words.push(w.w);
          else lines.push({ top: w.top, words: [w.w] });
        }
        if (lines.length < 2) continue;
        const lastLine = lines[lines.length - 1].words;
        // Count words, ignoring pure punctuation tokens like "—" or "·".
        const real = lastLine.filter(t => /[\p{L}\p{N}]/u.test(t));
        if (real.length <= 2) {
          const text = el.textContent.replace(/\s+/g, ' ').trim();
          out.push({ tag: el.tagName.toLowerCase(), cls: el.className || '', lastLine: lastLine.join(' '), text: text.slice(0, 140) });
        }
      }
      // Horizontal overflow check: glued words must not push the page sideways.
      const sw = document.documentElement.scrollWidth, vw = window.innerWidth;
      if (sw > vw + 1) out.push({ tag: 'html', cls: 'overflow', lastLine: `page ${sw}px wide in ${vw}px viewport`, text: 'horizontal scroll' });
      return out;
    });
    hits.forEach(h => findings.push({ width, ...h }));
    await page.close();
  }
  await browser.close();
  if (asJson) console.log(JSON.stringify(findings, null, 2));
  else if (!findings.length) console.log(`orphan-lint: clean at ${widths.join(', ')}px (${file})`);
  else {
    console.log(`orphan-lint: ${findings.length} orphan(s) in ${file}`);
    for (const f of findings) console.log(`  [${f.width}px] <${f.tag}${f.cls ? '.' + f.cls : ''}> last line "${f.lastLine}"  ::  ${f.text}`);
  }
  process.exit(findings.length ? 1 : 0);
})().catch(e => { console.error('orphan-lint error:', e.message); process.exit(2); });
