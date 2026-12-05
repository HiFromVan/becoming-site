import { chromium } from 'playwright-core';
import fs from 'fs';
const dir = process.argv[2];
const svg = f => 'data:image/svg+xml;base64,' + fs.readFileSync(`${dir}/${f}`).toString('base64');
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
async function shot(name, w, h, html, transparent = true) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.setContent(`<html><body style="margin:0;background:transparent">${html}</body></html>`); await p.waitForTimeout(300);
  const el = await p.$('body > *'); await el.screenshot({ path: `${dir}/${name}`, omitBackground: transparent }); await p.close();
}
const im = (f, s) => `<img style="display:block" src="${svg(f)}" width="${s}" height="${s}">`;
for (const [f, n, s] of [['mark.svg', 'mark-2048.png', 2048], ['mark-dark.svg', 'mark-dark-2048.png', 2048], ['mark-small.svg', 'mark-small-1024.png', 1024], ['app-icon.svg', 'app-icon-2048.png', 2048], ['avatar.svg', 'avatar-2048.png', 2048], ['avatar.svg', 'avatar-400.png', 400], ['avatar.svg', 'avatar-1024.png', 1024]]) await shot(n, s, s, im(f, s), !f.startsWith('avatar'));
const word = (color, size) => `<span style="font-family:-apple-system,'Helvetica Neue',sans-serif;font-weight:500;letter-spacing:.42em;font-size:${size}px;color:${color}">BECOMING</span>`;
const lock = (m, c) => `<div style="display:inline-flex;align-items:center;gap:80px;padding:70px 120px 70px 90px"><img src="${svg(m)}" width="460" height="460">${word(c, 150)}</div>`;
await shot('wordmark-light.png', 3200, 600, lock('mark.svg', 'rgba(236,232,223,.92)'));
await shot('wordmark-dark.png', 3200, 600, lock('mark-dark.svg', '#14161c'));
await shot('wordmark-on-black.png', 3200, 600, lock('mark.svg', 'rgba(236,232,223,.92)').replace('display:inline-flex', 'display:inline-flex;background:#05060b'), false);
await b.close();
