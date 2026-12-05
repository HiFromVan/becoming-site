// becoming 定稿：宇宙之眼——瞳孔是一个旋涡星系（宇宙通过我们看见自己）
// 用法：node eye.mjs <brand目录> [public目录]
import fs from 'fs';
const [out, pub] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const f = n => +n.toFixed(2);
const P = p => 'M' + p.map(([x, y]) => `${f(x)},${f(y)}`).join(' L');
const mix = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const CY = '#6fdcff', VI = '#a07bff';
const EYE = 'M7,50 C24,26 76,26 93,50 C76,74 24,74 7,50 Z';
const defs = (ink = '#fff') => `<linearGradient id="lid" x1="7" y1="0" x2="93" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${CY}"/><stop offset=".5" stop-color="${ink}"/><stop offset="1" stop-color="${VI}"/></linearGradient>
<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
<radialGradient id="g"><stop offset="0" stop-color="${ink}"/><stop offset=".18" stop-color="${ink}" stop-opacity=".9"/><stop offset=".5" stop-color="#b9a8ff" stop-opacity=".4"/><stop offset="1" stop-color="#7fd8ff" stop-opacity="0"/></radialGradient>
<radialGradient id="iris"><stop offset="0" stop-color="#2a2f6a" stop-opacity=".9"/><stop offset=".7" stop-color="#151a3f" stop-opacity=".6"/><stop offset="1" stop-color="#151a3f" stop-opacity="0"/></radialGradient>
<clipPath id="in"><path d="${EYE}"/></clipPath>`;
const lid = (w, op = .45) => `<path d="${EYE}" fill="none" stroke="url(#lid)" stroke-width="${f(w * 2.6)}" opacity="${op}" filter="url(#b)" stroke-linejoin="round"/><path d="${EYE}" fill="none" stroke="url(#lid)" stroke-width="${w}" stroke-linejoin="round"/>`;
const core = (r, ink = '#fff') => `<circle cx="50" cy="50" r="${f(r * 3.4)}" fill="url(#g)"/><circle cx="50" cy="50" r="${f(r * .5)}" fill="${ink}"/>`;
// 精细版：星尘点组成的两条旋臂
const dusty = (R = 18, n = 150, ink = '#ffffff') => { let s = 1234, b = ''; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const arm of [0, Math.PI]) for (let i = 0; i < n; i++) { const t = (i / n) ** .85, th = arm + t * 3.4 * Math.PI, r = 2.2 + t * R, j = (rnd() - .5) * (.8 + t * 3.2);
    b += `<circle cx="${f(50 + Math.cos(th) * r + j)}" cy="${f(50 + Math.sin(th) * r * .94 + (rnd() - .5) * (.6 + t * 2.4))}" r="${f(.28 + rnd() * .55 * (1.2 - t * .5))}" fill="${mix(ink, arm ? VI : CY, Math.min(1, t * 1.25))}" opacity="${f(.55 + rnd() * .45)}"/>`; }
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.283, r = rnd() * R; b += `<circle cx="${f(50 + Math.cos(a) * r)}" cy="${f(50 + Math.sin(a) * r)}" r="${f(.2 + rnd() * .3)}" fill="${ink}" opacity="${f(.25 + rnd() * .4)}"/>`; }
  return b; };
// 简化版：两条锥形实心旋臂（小尺寸也能看清）
const arms = (R = 17, w0 = 2.6) => { let b = '';
  for (const arm of [0, Math.PI]) { const L = [], Rr = [], N = 80;
    for (let i = 0; i <= N; i++) { const t = i / N, th = arm + t * 2.9 * Math.PI, r = 2 + t * R, w = w0 * (1 - t) ** .7 + .25; const x = 50 + Math.cos(th) * r, y = 50 + Math.sin(th) * r; const nx = Math.cos(th), ny = Math.sin(th); L.push([x + nx * w / 2, y + ny * w / 2]); Rr.push([x - nx * w / 2, y - ny * w / 2]); }
    b += `<path d="${P(L)} L${Rr.reverse().map(([x, y]) => `${f(x)},${f(y)}`).join(' L')}Z" fill="${arm ? VI : CY}"/>`; }
  return b; };
const svg = (d, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${d}</defs>${b}</svg>`;
const detailed = `${lid(1.7)}<g clip-path="url(#in)"><circle cx="50" cy="50" r="22" fill="url(#iris)"/>${dusty()}</g>${core(2.6)}`;
const small = `${lid(4.2, .4)}<g clip-path="url(#in)">${arms()}</g>${core(3.2)}`;
let s = 99; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
let sky = ''; for (let i = 0; i < 46; i++) sky += `<circle cx="${f(rnd() * 100)}" cy="${f(rnd() * 100)}" r="${f(.15 + rnd() * .3)}" fill="#e2ecff" opacity="${f(.2 + rnd() * .5)}"/>`;
const files = {
  'mark.svg': svg(defs(), detailed),
  'mark-small.svg': svg(defs(), small),
  'mark-dark.svg': svg(defs('#14161c'), `${lid(1.7, .12)}<g clip-path="url(#in)">${dusty(18, 150, '#14161c')}</g>${core(2.6, '#14161c')}`),
  'app-icon.svg': svg(defs(), `<rect width="100" height="100" rx="22" fill="#05060b"/><g transform="translate(50 50) scale(.9) translate(-50 -50)">${small}</g>`),
  'avatar.svg': svg(defs() + `<radialGradient id="bg" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#121640"/><stop offset="1" stop-color="#04050a"/></radialGradient>`,
    `<rect width="100" height="100" fill="url(#bg)"/>${sky}<g transform="translate(50 50) scale(1.02) translate(-50 -50)">${lid(2.2)}<g clip-path="url(#in)"><circle cx="50" cy="50" r="22" fill="url(#iris)"/>${dusty(18, 170)}</g>${core(2.8)}</g>`),
};
for (const [k, v] of Object.entries(files)) fs.writeFileSync(`${out}/${k}`, v);
if (pub) { fs.writeFileSync(`${pub}/mark.svg`, files['mark-small.svg']); fs.writeFileSync(`${pub}/favicon.svg`, files['app-icon.svg']); }
console.log('ok');
