// Draws the contribution streak card for the profile README (github.com/Prudhvipallav), in the same
// look as the other cards. Runs every night in GitHub Actions (.github/workflows/streak.yml), so the
// streak is never stale, and publishes the two SVGs to the `output` branch.
//
//   GITHUB_TOKEN=... node .github/scripts/streak.mjs [outDir]
//   CALENDAR_JSON=days.json node .github/scripts/streak.mjs [outDir]   -> draw from a saved list of days, no API
//
// The numbers come from GitHub's own contribution calendar, so they match the green squares on the
// profile. Private contributions count too, as long as "Private contributions" is on in the profile settings.
import fs from 'node:fs';
import path from 'node:path';

const LOGIN = process.env.LOGIN || 'Prudhvipallav';
const OUT = path.resolve(process.argv[2] || 'dist');
const STATIC = process.argv.includes('--static'); // no animation, for previews

const THEME = {
  light: { paper: '#F3F5F2', ink: '#14181B', ink2: '#48524D', ink3: '#737D78', rule: '#D2D8D2', empty: '#E3E8E3',
    heat: ['#B5E1D9', '#6CC5B6', '#1FA191', '#00756B'], streak: '#D99C00', ring: '#D6432B' },
  dark: { paper: '#0D1117', ink: '#E6EBE8', ink2: '#A9B3AE', ink3: '#74807A', rule: '#2A3440', empty: '#161D25',
    heat: ['#0F3F3A', '#16695F', '#21A090', '#33C4B4'], streak: '#F0BC39', ring: '#FF7058' }
};
const LEVEL = { FIRST_QUARTILE: 0, SECOND_QUARTILE: 1, THIRD_QUARTILE: 2, FOURTH_QUARTILE: 3 };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- the calendar, every year since the account was made ---------- */
async function gql(query, variables) {
  const r = await fetch('https://api.github.com/graphql', {
    method: 'POST', body: JSON.stringify({ query, variables }),
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'User-Agent': 'profile-streak' }
  });
  const j = await r.json();
  if (!r.ok || j.errors) throw new Error(`GitHub GraphQL ${r.status}: ${JSON.stringify(j.errors || j).slice(0, 300)}`);
  return j.data;
}

async function calendar() {
  if (process.env.CALENDAR_JSON) return JSON.parse(fs.readFileSync(process.env.CALENDAR_JSON, 'utf8'));
  if (!process.env.GITHUB_TOKEN) throw new Error('Set GITHUB_TOKEN (in Actions it is there already).');
  const { user } = await gql('query($l:String!){user(login:$l){createdAt}}', { l: LOGIN });
  const now = new Date();
  const days = new Map();
  for (let y = new Date(user.createdAt).getUTCFullYear(); y <= now.getUTCFullYear(); y++) {
    const from = new Date(Date.UTC(y, 0, 1)), to = y === now.getUTCFullYear() ? now : new Date(Date.UTC(y, 11, 31, 23, 59, 59));
    const d = await gql(`query($l:String!,$f:DateTime!,$t:DateTime!){user(login:$l){contributionsCollection(from:$f,to:$t){
      contributionCalendar{weeks{contributionDays{date contributionCount contributionLevel}}}}}}`, { l: LOGIN, f: from.toISOString(), t: to.toISOString() });
    for (const w of d.user.contributionsCollection.contributionCalendar.weeks)
      for (const c of w.contributionDays) days.set(c.date, { date: c.date, count: c.contributionCount, level: c.contributionLevel });
  }
  return [...days.values()].sort((a, b) => a.date.localeCompare(b.date));
}

/* ---------- streaks ---------- */
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
function streaks(days) {
  const by = new Map(days.map((d) => [d.date, d.count]));
  const today = days[days.length - 1].date;
  // a day with nothing yet doesn't break the streak until it's over
  let end = by.get(today) ? today : iso(Date.parse(today) - DAY);
  let current = 0, start = null;
  for (let t = Date.parse(end); by.get(iso(t)) > 0; t -= DAY) { current++; start = iso(t); }
  let best = { len: 0 }, run = 0, runStart = null;
  for (const d of days) {
    if (d.count > 0) { if (!run) runStart = d.date; run++; if (run > best.len) best = { len: run, from: runStart, to: d.date }; }
    else run = 0;
  }
  const yearAgo = iso(Date.parse(today) - 364 * DAY);
  const total = days.filter((d) => d.date >= yearAgo).reduce((a, d) => a + d.count, 0);
  const active = days.filter((d) => d.date >= yearAgo && d.count > 0).length;
  return { today, current, start: current ? start : null, end: current ? end : null, best, total, active };
}

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pretty = (d, year) => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${MON[m - 1]}${year ? ' ' + y : ''}`; };
const range = (a, b) => (a === b ? pretty(a, true) : `${pretty(a, a.slice(0, 4) !== b.slice(0, 4))} – ${pretty(b, true)}`);

/* ---------- fonts: tiny subsets, embedded (images on GitHub can't load web fonts) ---------- */
const CHARS = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('') + '·–—';
async function font(family, weight) {
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@${weight}&text=${encodeURIComponent(CHARS)}`;
  const css = await (await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36' } })).text();
  const m = css.match(/url\((https:[^)]+)\)\s*format\('([\w-]+)'\)/);
  if (!m) throw new Error(`No font file for ${family} ${weight}`);
  const data = Buffer.from(await (await fetch(m[1])).arrayBuffer()).toString('base64');
  return `@font-face{font-family:'${family}';font-weight:${weight};src:url(data:font/${m[2]};base64,${data}) format('${m[2]}');}`;
}

/* ---------- the card ---------- */
const W = 900, H = 170, WEEKS = 26, CELL = 12, GAP = 4;
function card(t, fonts, days, s) {
  // the last 26 weeks, Sunday to Saturday, like GitHub's own graph
  const by = new Map(days.map((d) => [d.date, d]));
  const last = Date.parse(s.today), dow = new Date(last).getUTCDay();
  const first = last - (dow + (WEEKS - 1) * 7) * DAY;
  const gx = W - 6 - (WEEKS * (CELL + GAP) - GAP), gy = 44;
  const inStreak = (d) => s.current && d >= s.start && d <= s.end;
  let cells = '';
  for (let w = 0; w < WEEKS; w++) for (let r = 0; r < 7; r++) {
    const t0 = first + (w * 7 + r) * DAY;
    if (t0 > last) continue;
    const date = iso(t0), d = by.get(date) || { count: 0, level: 'NONE' };
    const fill = d.count === 0 ? t.empty : inStreak(date) ? t.streak : t.heat[LEVEL[d.level] ?? 0];
    cells += `<rect class="c" style="animation-delay:${(0.35 + w * 0.035).toFixed(3)}s" x="${gx + w * (CELL + GAP)}" y="${gy + r * (CELL + GAP)}" width="${CELL}" height="${CELL}" rx="3" fill="${fill}"><title>${esc(pretty(date, true))}: ${d.count}</title></rect>`;
  }
  const tx = gx + Math.floor((last - first) / DAY / 7) * (CELL + GAP), ty = gy + dow * (CELL + GAP);
  const ring = s.current ? `<rect class="ring" x="${tx - 3}" y="${ty - 3}" width="${CELL + 6}" height="${CELL + 6}" rx="5" fill="none" stroke="${t.ring}" stroke-width="2"/>` : '';
  // month names over the graph, where a month starts
  let months = '', seen = -1, lastW = -9;
  for (let w = 0; w < WEEKS; w++) {
    const m = new Date(first + w * 7 * DAY + 6 * DAY).getUTCMonth();
    if (m === seen) continue;
    seen = m;
    if (w - lastW < 3 || w > WEEKS - 2) continue; // no squeezed labels
    if (w === 0 && new Date(first + 20 * DAY).getUTCMonth() !== m) continue; // month that ends in the first weeks
    months += `<text class="mo" x="${gx + w * (CELL + GAP)}" y="${gy - 8}">${MON[m]}</text>`; lastW = w;
  }

  const num = (v) => v.toLocaleString('en-US');
  const roll = (n, i) => {
    const steps = [0, 0.18, 0.4, 0.62, 0.8, 0.93, 1].map((f) => Math.round(n * f));
    const vals = steps.filter((v, j) => j === 0 || v !== steps[j - 1]);
    const k = vals.length - 1;
    const inner = vals.map((v, j) => `<text x="0" y="${j * 44 + 38}">${num(v)}</text>`).join('');
    return STATIC ? `<text x="0" y="38">${num(n)}</text>` :
      `<g class="roll" style="--k:${k};animation-delay:${0.25 + i * 0.15}s;transform:translateY(${-k * 44}px)">${inner}</g>`;
  };
  const col = [
    { n: s.current, label: 'day streak', sub: s.current ? `since ${pretty(s.start)}` : 'next one starts today', c: t.streak },
    { n: s.best.len, label: 'longest streak', sub: s.best.len ? range(s.best.from, s.best.to) : '', c: t.ring },
    { n: s.total, label: 'contributions', sub: `on ${s.active} days, last 12 months`, c: t.heat[2] }
  ].map((x, i) => {
    const X = 6 + i * 150;
    return `<g transform="translate(${X} 42)"><clipPath id="k${i}"><rect width="146" height="44"/></clipPath><g class="num" clip-path="url(#k${i})">${roll(x.n, i)}</g></g>` +
      `<rect class="bar" style="animation-delay:${0.4 + i * 0.15}s" x="${X}" y="94" width="40" height="5" rx="2.5" fill="${x.c}"/>` +
      `<text class="lbl" x="${X}" y="118">${esc(x.label.toUpperCase())}</text><text class="sub" x="${X}" y="136">${esc(x.sub)}</text>`;
  }).join('');
  const legend = [t.empty, ...t.heat].map((c, i) => `<rect x="${gx + 40 + i * 16}" y="${H - 14}" width="${CELL}" height="${CELL}" rx="3" fill="${c}"/>`).join('');

  const motion = STATIC ? '' : `
.roll{animation:roll 1.5s cubic-bezier(.16,.84,.24,1) both}
@keyframes roll{from{transform:translateY(0)}}
.bar{transform-box:fill-box;transform-origin:left;animation:grow .9s cubic-bezier(.2,.8,.2,1) both}
@keyframes grow{from{transform:scaleX(0)}}
.c{transform-box:fill-box;transform-origin:center;animation:pop .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes pop{from{opacity:0;transform:scale(.3)}}
.ring{animation:pulse 2.2s 1.6s ease-in-out infinite both}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.roll,.bar,.c,.ring{animation:none}}`;
  const alt = `${s.current}-day contribution streak${s.current ? ' since ' + pretty(s.start, true) : ''}. Longest streak ${s.best.len} days. ${s.total} contributions in the last 12 months.`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(alt)}">
<title>${esc(alt)}</title>
<style>${fonts}
text{font-family:'Overpass','Segoe UI',Helvetica,Arial,sans-serif;fill:${t.ink}}
.head{font:700 11.5px 'Overpass Mono',ui-monospace,Consolas,monospace;letter-spacing:1.6px}
.note{font:600 12px 'Overpass','Segoe UI',sans-serif;fill:${t.ink3}}
.num text{font:900 40px 'Overpass','Segoe UI',sans-serif;letter-spacing:-1px}
.lbl{font:700 11px 'Overpass Mono',ui-monospace,Consolas,monospace;letter-spacing:1.2px;fill:${t.ink2}}
.sub{font:600 12px 'Overpass','Segoe UI',sans-serif;fill:${t.ink3}}
.mo,.key{font:700 10px 'Overpass Mono',ui-monospace,Consolas,monospace;letter-spacing:1px;fill:${t.ink3}}${motion}
</style>
<rect width="${W}" height="${H}" fill="${t.paper}"/>
<rect width="${W}" height="2" fill="${t.ink}"/><rect y="${H - 1}" width="${W}" height="1" fill="${t.rule}"/>
<text class="head" x="6" y="22">CONTRIBUTION STREAK</text>
<text class="note" x="${W - 6}" y="22" text-anchor="end">Updated ${esc(pretty(s.today, true))} · from GitHub's contribution graph</text>
${col}
${months}${cells}${ring}
<text class="key" x="${gx}" y="${H - 4}">LESS</text>${legend}<text class="key" x="${gx + 40 + 5 * 16 + 4}" y="${H - 4}">MORE</text>
<text class="key" x="${W - 6}" y="${H - 4}" text-anchor="end">GOLD = CURRENT STREAK</text>
</svg>
`;
}

/* ---------- write ---------- */
const days = await calendar();
const s = streaks(days);
const [f900, f600, fmono] = await Promise.all([font('Overpass', 900), font('Overpass', 600), font('Overpass Mono', 700)]);
fs.mkdirSync(OUT, { recursive: true });
for (const [name, t] of Object.entries(THEME)) fs.writeFileSync(path.join(OUT, `streak-${name}.svg`), card(t, f900 + f600 + fmono, days, s));
console.log(`Streak ${s.current} (since ${s.start}), longest ${s.best.len} (${s.best.from} to ${s.best.to}), ${s.total} contributions on ${s.active} days in 12 months`);
