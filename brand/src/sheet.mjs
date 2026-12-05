import { chromium } from 'playwright-core';
import fs from 'fs';
const dir = process.argv[2];
const L = [['cairn', '光之石堆', '保留网站里"石堆"的意思，石头会发光，顶上一颗星'], ['eye', '宇宙之眼', '瞳孔是旋涡星系：宇宙通过我们看见自己'], ['loop', '怪圈', '自我指涉的回路（侯世达）：意识是看见自己的环'], ['limitcycle', '极限环', '从里从外出发都被吸到同一个圆：自我是吸引子'],
 ['lorenz', '洛伦兹吸引子', '混沌但有形：确定的规则长出不可预测的东西'], ['phyllotaxis', '叶序', '黄金角一粒粒长出来：生长本身'], ['condense', '凝聚', '散落的粒子沿圆越聚越密，合成一个环'], ['spiral', '旋涡星系', '从星尘到星系核：物质组织起自己'],
 ['ripple', '涟漪', '一个念头在意识里扩散'], ['borbit', 'b 轨道', '小写 b = 竖线 + 一圈行星轨道'], ['neuron', '神经元', '树突和宇宙网长得一模一样'], ['enso', '圆相', '禅宗一笔画圆，故意不闭合：永远在成为']];
const img = k => 'data:image/svg+xml;base64,' + fs.readFileSync(`${dir}/${k}.svg`).toString('base64');
const card = ([k, n, d], i) => `<div class="c"><div class="big"><img src="${img(k)}"></div><div class="row"><div><div class="n"><i>${i + 1}</i>${n}</div><div class="d">${d}</div></div><div class="av"><span class="a1"><img src="${img(k)}"></span><span class="a3"><img src="${img(k)}"></span></div></div></div>`;
const html = `<html><head><style>body{margin:0;background:#04050a;color:#ece8df;font-family:-apple-system,'PingFang SC',sans-serif;padding:40px}
h1{font-weight:500;letter-spacing:.3em;font-size:16px;opacity:.7;margin:0 0 6px}p.s{opacity:.45;font-size:13px;margin:0 0 24px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.c{background:#03040a;border-radius:16px;padding:16px;box-shadow:0 0 0 1px rgba(236,232,223,.08)}.big{height:240px;display:grid;place-items:center}.big img{width:240px}
.row{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px}.av{display:flex;gap:10px;align-items:center;flex:none}.av span{border-radius:50%;background:#070915;display:grid;place-items:center;box-shadow:0 0 0 1px rgba(236,232,223,.16);overflow:hidden}
.a1{width:48px;height:48px}.a1 img{width:42px}.a3{width:32px;height:32px}.a3 img{width:28px}.n{font-size:16px;font-weight:600}.n i{font-style:normal;opacity:.4;margin-right:8px;font-weight:400}.d{font-size:12px;opacity:.55;margin-top:4px;line-height:1.5}</style></head>
<body><h1>BECOMING · LOGO 第一轮</h1><p class="s">12 款，围绕"意识 / 涌现 / 宇宙看见自己"；配色沿用主站的青紫，小圆是 48 / 32px 效果</p><div class="g">${L.map(card).join('')}</div></body></html>`;
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const p = await b.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 });
await p.setContent(html); await p.waitForTimeout(1000); await p.screenshot({ path: `${dir}/logo-round1.png`, fullPage: true }); await b.close();
