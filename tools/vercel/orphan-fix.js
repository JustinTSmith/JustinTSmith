#!/usr/bin/env node
// Prevents 1-2 word orphans: glues the last 3 words of each text block with
// non-breaking spaces and adds text-wrap: balance/pretty CSS. Rewrites in place.
// Usage: node orphan-fix.js <file.html> [--words 3]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const file = process.argv[2];
const wi = process.argv.indexOf('--words');
const GLUE = wi > 0 ? Number(process.argv[wi + 1]) : 3;
if (!file) { console.error('usage: orphan-fix.js <file.html>'); process.exit(2); }
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  // Load from string so no network or page script runs.
  await page.setContent(fs.readFileSync(file, 'utf8'), { waitUntil: 'domcontentloaded' });
  const { html, glued } = await page.evaluate((GLUE) => {
    const SEL = 'h1,h2,h3,h4,h5,h6,p,li,dd,dt,td,th,figcaption,blockquote,cite,summary,label';
    let glued = 0;
    for (const el of document.querySelectorAll(SEL)) {
      if (el.closest('pre,code,script,style,nav')) continue;
      if (el.querySelector('p,li,h1,h2,h3,h4,h5,h6,blockquote,table,ul,ol,dl,div')) continue;
      // Collect text nodes in order; walk backwards replacing the last GLUE-1 word gaps.
      const nodes = [];
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) nodes.push(n);
      const words = el.textContent.trim().split(/\s+/).filter(Boolean);
      if (words.length < GLUE + 1) continue;
      let gaps = GLUE - 1, seenWord = false;
      for (let i = nodes.length - 1; i >= 0 && gaps > 0; i--) {
        const chars = nodes[i].data.split('');
        for (let j = chars.length - 1; j >= 0 && gaps > 0; j--) {
          if (/\s/.test(chars[j]) && chars[j] !== '\u00A0') {
            if (!seenWord) continue; // trailing whitespace
            // collapse the run of whitespace into one nbsp
            let k = j; while (k > 0 && /\s/.test(chars[k - 1]) && chars[k - 1] !== '\u00A0') k--;
            chars.splice(k, j - k + 1, '\u00A0'); j = k; gaps--; glued++;
          } else if (chars[j] === '\u00A0') { if (seenWord) gaps--; }
          else seenWord = true;
        }
        nodes[i].data = chars.join('');
      }
      // A trailing inline-block (badge/pill) is its own break opportunity, so nbsp
      // can't hold it. Wrap it with the glued words before it in a nowrap span.
      const isBadge = n => n.nodeType === 1 && !n.dataset.orphanWrap &&
        /inline-(block|flex|grid)/.test(getComputedStyle(n).display);
      let tailRun = [], cur = el.lastChild;
      while (cur && (isBadge(cur) || (cur.nodeType === 3 && !cur.data.replace(/\u00A0/g, ' ').trim()))) {
        tailRun.unshift(cur); cur = cur.previousSibling;
      }
      if (tailRun.some(isBadge) && cur && cur.nodeType === 3) {
        // Keep the last two words before the badges on the badge line.
        const m = cur.data.match(/(\S+[ \u00A0]+\S+|\S+)([\s\u00A0]*)$/);
        if (m) {
          const tail = m[1].replace(/ +/g, '\u00A0') + (m[2] ? '\u00A0' : '');
          cur.data = cur.data.slice(0, cur.data.length - m[0].length);
          const wrap = document.createElement('span');
          wrap.style.whiteSpace = 'nowrap'; wrap.dataset.orphanWrap = '1';
          el.insertBefore(wrap, tailRun[0]);
          wrap.append(document.createTextNode(tail), ...tailRun);
          glued++;
        }
      }
    }
    // overflow-wrap:break-word on cells keeps glued words together (anywhere would let
    // the table shrink columns and split them); wide tables should sit in a scroll wrapper.
    let s = document.getElementById('orphan-guard');
    if (!s) { s = document.createElement('style'); s.id = 'orphan-guard'; document.head.appendChild(s); }
    s.textContent = 'h1,h2,h3,h4,h5,h6,th,td,figcaption{text-wrap:balance}p,li,dd,blockquote{text-wrap:pretty}th,td{overflow-wrap:break-word}';
    const dt = document.doctype ? '<!DOCTYPE html>\n' : '';
    return { html: dt + document.documentElement.outerHTML, glued };
  }, GLUE);
  await browser.close();
  fs.writeFileSync(file, html);
  console.log(`orphan-fix: glued ${glued} gaps in ${file}`);
})().catch(e => { console.error('orphan-fix error:', e.message); process.exit(2); });
