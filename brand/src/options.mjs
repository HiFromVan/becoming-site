// becoming logo 候选（第 1 轮）
import fs from 'fs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const f = n => +n.toFixed(2);
const P = p => 'M' + p.map(([x, y]) => `${f(x)},${f(y)}`).join(' L');
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mix = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const CY = '#6fdcff', VI = '#a07bff', WH = '#f4f8ff';
const base = `<linearGradient id="cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${CY}"/><stop offset="1" stop-color="${VI}"/></linearGradient>
<linearGradient id="cvw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9f6ff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#e2d6ff"/></linearGradient>
<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
<radialGradient id="g"><stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#b9a8ff" stop-opacity=".4"/><stop offset="1" stop-color="#7fd8ff" stop-opacity="0"/></radialGradient>`;
const svg = (body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${base}${extra}</defs>${body}</svg>`;
const glowPath = (d, w, stroke = 'url(#cv)', op = .5) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${f(w * 2.4)}" opacity="${op}" filter="url(#b)" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const core = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${f(r * 3.4)}" fill="url(#g)"/><circle cx="${x}" cy="${y}" r="${f(r * .5)}" fill="#fff"/>`;
const S = {};

// 1 光之石堆：保留"石堆"的含义，换成发光的石头
{
  const st = [[50, 78, 25, 7], [48.5, 64.5, 18.5, 6.2], [51, 53, 12.5, 5.2], [49.6, 43.6, 7.6, 4]];
  let b = '';
  st.forEach(([x, y, rx, ry], i) => { b += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#stn)"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#cvw)" stroke-width="1.1" opacity="${f(.55 + i * .12)}"/>`; });
  b += core(50, 33, 1.8) + `<path d="M50,26 L50.7,33 L50,40 L49.3,33Z M43,33 L50,32.3 L57,33 L50,33.7Z" fill="#fff"/>`;
  S.cairn = svg(b, `<linearGradient id="stn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4670"/><stop offset="1" stop-color="#0c1022"/></linearGradient>`);
}
// 2 宇宙之眼：瞳孔是一个旋涡星系——宇宙通过我们看见自己
{
  let b = glowPath('M8,50 Q50,12 92,50 Q50,88 8,50 Z', 1.6, 'url(#cvw)', .35);
  seed = 3;
  for (const arm of [0, Math.PI]) for (let i = 0; i < 130; i++) { const t = i / 130, th = arm + t * 3.6 * Math.PI, r = 2.5 + t * 16.5, j = (rnd() - .5) * (1 + t * 3); b += `<circle cx="${f(50 + Math.cos(th) * r + j)}" cy="${f(50 + Math.sin(th) * r * .92 + (rnd() - .5) * 2)}" r="${f(.3 + rnd() * .55)}" fill="${mix(WH, t < .5 ? CY : VI, t)}" opacity="${f(.5 + rnd() * .5)}"/>`; }
  b += core(50, 50, 2.6);
  S.eye = svg(b);
}
// 3 怪圈：自我指涉的环（侯世达《我是一个怪圈》）——意识是看见自己的回路
{
  let b = ''; const N = 260;
  for (let i = 0; i < N; i++) { const t0 = i / N * 2 * Math.PI, t1 = (i + 1.2) / N * 2 * Math.PI; const pt = t => { const d = 1 + Math.sin(t) ** 2; return [50 + 40 * Math.cos(t) / d, 50 + 40 * Math.sin(t) * Math.cos(t) / d * 1.25]; };
    const [x0, y0] = pt(t0), [x1, y1] = pt(t1), w = .9 + 3.4 * Math.abs(Math.cos(t0 / 2)) ** 1.5, c = mix(CY, VI, (Math.sin(t0) + 1) / 2);
    b += `<path d="M${f(x0)},${f(y0)} L${f(x1)},${f(y1)}" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round"/>`; }
  S.loop = svg(`<g filter="url(#b)" opacity=".45">${b}</g>${b}`);
}
// 4 极限环：无论从里还是从外出发，轨迹都被吸引到同一个圆上——"自我"是一个吸引子
{
  let b = '';
  for (const [s, a0, op] of [[1, 0, .5], [1, 2.4, .35], [-1, 1.2, .45], [-1, 3.8, .3]]) { const p = []; for (let th = 0; th < 5 * Math.PI; th += .05) { const r = 25 + s * (s > 0 ? 21 : 19) * Math.exp(-th / 4.2); p.push([50 + Math.cos(th + a0) * r, 50 + Math.sin(th + a0) * r]); } b += `<path d="${P(p)}" fill="none" stroke="url(#cv)" stroke-width=".7" opacity="${op}"/>`; }
  b += `<circle cx="50" cy="50" r="25" fill="none" stroke="url(#cvw)" stroke-width="7" opacity=".4" filter="url(#b)"/><circle cx="50" cy="50" r="25" fill="none" stroke="url(#cvw)" stroke-width="2.6"/>`;
  S.limitcycle = svg(b);
}
// 5 洛伦兹吸引子：混沌但有形——确定的规则长出不可预测的东西
{
  let x = .1, y = 0, z = 0, p = []; const dt = .004;
  for (let i = 0; i < 11000; i++) { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z; x += dx * dt; y += dy * dt; z += dz * dt; if (i > 300) p.push([50 + x * 1.9, 92 - z * 1.62]); }
  S.lorenz = svg(`<path d="${P(p)}" fill="none" stroke="url(#cv)" stroke-width=".9" opacity=".35" filter="url(#b)"/><path d="${P(p)}" fill="none" stroke="url(#cvw)" stroke-width=".32" opacity=".9"/>`);
}
// 6 叶序：向日葵的黄金角排列，一粒一粒长出来——生长本身
{
  let b = ''; const n = 300;
  for (let i = 1; i <= n; i++) { const r = 2.45 * Math.sqrt(i), th = i * 137.508 * Math.PI / 180, t = i / n; b += `<circle cx="${f(50 + Math.cos(th) * r)}" cy="${f(50 + Math.sin(th) * r)}" r="${f(.35 + t * 1.45)}" fill="${mix(WH, t < .5 ? CY : VI, Math.min(1, t * 1.3))}" opacity="${f(1 - t * .35)}"/>`; }
  S.phyllotaxis = svg(core(50, 50, 1.6) + b);
}
// 7 凝聚：散落的粒子沿着圆越聚越密，最后合成一个完整的环——becoming
{
  let b = ''; seed = 11; const R = 30;
  for (let i = 0; i < 70; i++) { const t = i / 70, th = Math.PI * .75 + t * Math.PI * .95, j = (1 - t) * 7; b += `<circle cx="${f(50 + Math.cos(th) * R + (rnd() - .5) * j)}" cy="${f(50 + Math.sin(th) * R + (rnd() - .5) * j)}" r="${f(.4 + t * 1.2)}" fill="${mix(CY, '#ffffff', t)}" opacity="${f(.35 + t * .65)}"/>`; }
  const a0 = Math.PI * 1.7, a1 = Math.PI * 2.72, p = []; for (let a = a0; a <= a1; a += .02) p.push([50 + Math.cos(a) * R, 50 + Math.sin(a) * R]);
  b += glowPath(P(p), 2.6, 'url(#cvw)', .45) + core(f(50 + Math.cos(a1) * R), f(50 + Math.sin(a1) * R), 1.8);
  S.condense = svg(b);
}
// 8 旋涡星系：从星尘到星系核，物质组织起自己
{
  let b = ''; seed = 5;
  for (const arm of [0, Math.PI]) for (let i = 0; i < 260; i++) { const t = (i / 260) ** .8, th = arm + t * 2.6 * Math.PI, r = 3 + t * 38, sp = 1 + t * 6, k = rnd(); b += `<circle cx="${f(50 + Math.cos(th) * r + (rnd() - .5) * sp)}" cy="${f(50 + Math.sin(th) * r * .82 + (rnd() - .5) * sp)}" r="${f(.25 + k * .6)}" fill="${mix('#ffffff', arm ? VI : CY, t)}" opacity="${f(.4 + (1 - t) * .5)}"/>`; }
  S.spiral = svg(`<ellipse cx="50" cy="50" rx="18" ry="14" fill="url(#g)" opacity=".7"/>` + b + core(50, 50, 2.2));
}
// 9 涟漪：一个念头在意识里扩散开
{
  let b = ''; [7, 14, 21.5, 29, 37, 45].forEach((r, i) => b += `<circle cx="50" cy="50" r="${r}" fill="none" stroke="url(#cvw)" stroke-width="${f(2.2 - i * .3)}" opacity="${f(.95 - i * .15)}"/>`);
  S.ripple = svg(`<g filter="url(#b)" opacity=".5">${b}</g>` + b + core(50, 50, 1.8));
}
// 10 b 轨道：小写 b = 一条竖线 + 一圈行星轨道
{
  const b = glowPath('M33,12 L33,78', 3, '#eef4ff', .45) + glowPath('M33,61 A18,18 0 1 0 69,61 A18,18 0 1 0 33,61', 2.4, 'url(#cv)', .45) + core(f(51 + 18 * Math.cos(-.9)), f(61 + 18 * Math.sin(-.9)), 1.7);
  S.borbit = svg(b);
}
// 11 神经元：树突像宇宙网，长得一模一样的两种结构
{
  let b = ''; seed = 23;
  const br = (x, y, a, l, d, w) => { if (d > 5 || l < 2) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l, mx = (x + x2) / 2 + (rnd() - .5) * l * .3, my = (y + y2) / 2 + (rnd() - .5) * l * .3; b += `<path d="M${f(x)},${f(y)} Q${f(mx)},${f(my)} ${f(x2)},${f(y2)}" fill="none" stroke="${mix('#ffffff', d % 2 ? VI : CY, d / 5)}" stroke-width="${f(w)}" stroke-linecap="round" opacity="${f(1 - d * .12)}"/>`; const n = d < 2 ? 3 : 2; for (let i = 0; i < n; i++) br(x2, y2, a + (rnd() - .5) * 1.3, l * (.55 + rnd() * .2), d + 1, w * .62); };
  for (let i = 0; i < 6; i++) br(50, 52, -Math.PI / 2 + (i - 2.5) * .62 + (rnd() - .5) * .2, 13 + rnd() * 4, 0, 2.2);
  br(50, 52, Math.PI / 2 + .05, 22, 3, 1.6);
  S.neuron = svg(`<g filter="url(#b)" opacity=".4">${b}</g>` + b + core(50, 52, 2.6));
}
// 12 圆相：禅宗一笔画圆，故意不闭合——永远在成为、从不完成
{
  const p = [], N = 220; let L = [], R = [];
  for (let i = 0; i <= N; i++) { const t = i / N, a = -Math.PI * .38 + t * Math.PI * 1.82, r = 31 + Math.sin(t * 9) * .6, w = .5 + 4.2 * Math.sin(Math.PI * Math.min(1, t * 1.15)) ** .6 * (1 - t * .35) + (rnd() - .5) * .3; const x = 50 + Math.cos(a) * r, y = 51 + Math.sin(a) * r; L.push([x + Math.cos(a) * w, y + Math.sin(a) * w]); R.push([x - Math.cos(a) * w, y - Math.sin(a) * w]); }
  const d = P(L) + ' L' + R.reverse().map(([x, y]) => `${f(x)},${f(y)}`).join(' L') + 'Z';
  S.enso = svg(`<path d="${d}" fill="url(#cv)" opacity=".5" filter="url(#b)"/><path d="${d}" fill="url(#cvw)"/>`);
}
for (const [k, v] of Object.entries(S)) fs.writeFileSync(`${out}/${k}.svg`, v);
console.log(Object.keys(S).length, 'files');
