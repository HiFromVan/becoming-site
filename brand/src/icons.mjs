// 从 public/favicon.svg 生成网站 PNG 图标
import { chromium } from 'playwright-core';
import fs from 'fs';
const pub = process.argv[2];
const u = 'data:image/svg+xml;base64,' + fs.readFileSync(`${pub}/favicon.svg`).toString('base64');
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<body style="margin:0;background:transparent"><img src="${u}" width=${size} height=${size} style="display:block">`); await p.waitForTimeout(200);
  await p.screenshot({ path: `${pub}/${name}`, omitBackground: true }); await p.close();
}
await b.close();
