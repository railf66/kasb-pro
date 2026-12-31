// Стальной двор — онлайн-сервер. Без внешних библиотек: только Node.js.
// Комнаты до 8 игроков, матч 5 минут, затем следующая карта.
'use strict';
const http = require('http');
const crypto = require('crypto');
const ish = require('./ish.js'); // «Работа»: анкеты и вакансии kasbpro.uz/ish/

const PORT = +process.env.PORT || 8090;
const MAPS = ['sklad', 'gorod', 'zavod'];
const MATCH_SEC = +process.env.MATCH_SEC || 300, BREAK_SEC = 8, MAX_PLAYERS = 8, TICK_MS = 80, MAX_HP = 100;
const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

const rooms = new Map();
let nextRoom = 1, nextPlayer = 1;

function newRoom() {
  const r = { id: nextRoom++, players: new Map(), mi: 0, ends: Date.now() + MATCH_SEC * 1000, breakUntil: 0 };
  rooms.set(r.id, r); return r;
}
function pickRoom() {
  for (const r of rooms.values()) if (r.players.size < MAX_PLAYERS) return r;
  return newRoom();
}
const num = (v, lim = 1000) => (typeof v === 'number' && isFinite(v)) ? Math.max(-lim, Math.min(lim, v)) : 0;
const round2 = v => Math.round(v * 100) / 100;

// ---------- websocket (RFC 6455, minimal) ----------
function frame(str) {
  const data = Buffer.from(str);
  let head;
  if (data.length < 126) head = Buffer.from([0x81, data.length]);
  else if (data.length < 65536) { head = Buffer.alloc(4); head[0] = 0x81; head[1] = 126; head.writeUInt16BE(data.length, 2); }
  else { head = Buffer.alloc(10); head[0] = 0x81; head[1] = 127; head.writeBigUInt64BE(BigInt(data.length), 2); }
  return Buffer.concat([head, data]);
}
function send(p, obj) { if (!p.sock.destroyed) { try { p.sock.write(frame(JSON.stringify(obj))); } catch (e) {} } }
function broadcast(room, obj, except) {
  const f = frame(JSON.stringify(obj));
  for (const p of room.players.values()) if (p !== except && !p.sock.destroyed) { try { p.sock.write(f); } catch (e) {} }
}

// ---------- visit counter: /hit from the game page, /stats for the owner ----------
// stored in /var/tmp (writable for the service user, survives restarts and reboots)
const fs = require('fs');
const STATS_FILE = process.env.STATS_FILE || '/var/tmp/sd-game-stats.json';
const STATS_KEY_SHA = '2e20b1773f9bcd536af494a2c2cd699f329c671af1c34726819a075ae7679e42';
const SRC_NAMES = { yt: 'YouTube', tg: 'Telegram', ig: 'Instagram', tt: 'TikTok', fb: 'Facebook', kp: 'kasbpro.uz', web: 'Другие сайты', direct: 'Прямой заход' };
let stats = { days: {} }, statsDirty = false;
try { stats = JSON.parse(fs.readFileSync(STATS_FILE, 'utf8')); if (!stats.days) stats.days = {}; } catch (e) {}
function saveStats() { if (!statsDirty) return; statsDirty = false; try { fs.writeFileSync(STATS_FILE + '.tmp', JSON.stringify(stats)); fs.renameSync(STATS_FILE + '.tmp', STATS_FILE); } catch (e) {} }
setInterval(saveStats, 20000);
const dayKey = (t = Date.now()) => new Date(t + 5 * 3600e3).toISOString().slice(0, 10); // Tashkent date
const ipHits = new Map();
setInterval(() => ipHits.clear(), 60000);
function countHit(q, ip) {
  const c = (ipHits.get(ip) || 0) + 1; ipHits.set(ip, c); if (c > 20) return; // flood guard per IP per minute
  const e = q.get('e') === 'play' ? 'play' : 'open';
  let src = String(q.get('src') || 'direct').toLowerCase().replace(/[^a-z]/g, '').slice(0, 8); if (!SRC_NAMES[src]) src = 'web';
  const uniq = q.get('u') === '1';
  const d = stats.days[dayKey()] || (stats.days[dayKey()] = { open: 0, uniq: 0, play: 0, src: {} });
  if (q.get('me') === '1') { // owner's own phone/computer: kept apart, not in the main numbers
    const m = d.me || (d.me = { open: 0, uniq: 0, play: 0 }); m[e]++; if (uniq && e === 'open') m.uniq++;
    statsDirty = true; return;
  }
  const s = d.src[src] || (d.src[src] = { open: 0, uniq: 0, play: 0 });
  d[e]++; s[e]++; if (uniq && e === 'open') { d.uniq++; s.uniq++; }
  const keys = Object.keys(stats.days).sort(); while (keys.length > 120) delete stats.days[keys.shift()];
  statsDirty = true;
}
function statsPage(online) {
  const esc = v => String(v).replace(/[<>&]/g, '');
  const days = Object.keys(stats.days).sort().reverse().slice(0, 30);
  const tot = { open: 0, uniq: 0, play: 0 }, totSrc = {};
  for (const k of Object.keys(stats.days)) { const d = stats.days[k]; tot.open += d.open; tot.uniq += d.uniq; tot.play += d.play; for (const s in d.src) { const t = totSrc[s] || (totSrc[s] = { open: 0, uniq: 0, play: 0 }); t.open += d.src[s].open; t.uniq += d.src[s].uniq; t.play += d.src[s].play; } }
  const today = stats.days[dayKey()] || { open: 0, uniq: 0, play: 0, src: {} };
  const yt = (d) => (d.src && d.src.yt) ? d.src.yt.uniq : 0;
  const srcRows = (src) => Object.keys(src).sort((a, b) => src[b].uniq - src[a].uniq).map(s => `<tr><td>${esc(SRC_NAMES[s] || s)}</td><td>${src[s].uniq}</td><td>${src[s].open}</td><td>${src[s].play}</td></tr>`).join('') || '<tr><td colspan=4>пока нет</td></tr>';
  const dayRows = days.map(k => { const d = stats.days[k]; return `<tr><td>${k.slice(8)}.${k.slice(5, 7)}</td><td>${d.uniq}</td><td>${d.open}</td><td>${d.play}</td><td>${yt(d)}</td></tr>`; }).join('') || '<tr><td colspan=5>пока нет</td></tr>';
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Стальной двор: статистика</title>
<style>body{font:15px system-ui,sans-serif;margin:0;padding:14px;background:#0b0f14;color:#e8edf2}h1{font-size:19px;margin:0 0 10px}h2{font-size:16px;margin:20px 0 6px}
.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.c{background:#18202a;border-radius:12px;padding:10px}.c b{display:block;font-size:26px}.c span{font-size:12px;opacity:.7}
table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:6px 4px;border-bottom:1px solid #253040;text-align:right}td:first-child,th:first-child{text-align:left}th{font-size:12px;opacity:.7;font-weight:600}
p{font-size:12px;opacity:.6}.me{margin-top:10px;background:#12301f;border-radius:12px;padding:10px;font-size:14px;line-height:1.5}.me a{display:inline-block;margin-top:8px;background:#22c55e;color:#04120a;font-weight:700;text-decoration:none;padding:8px 12px;border-radius:10px}</style></head><body>
<h1>Стальной двор · статистика</h1>
<div class="cards"><div class="c"><b>${today.uniq}</b><span>человек сегодня</span></div><div class="c"><b>${yt(today)}</b><span>из них с YouTube</span></div>
<div class="c"><b>${today.play}</b><span>начали играть сегодня</span></div><div class="c"><b>${online}</b><span>сейчас в онлайн-режиме</span></div></div>
<div class="me">${today.me ? `Ваши заходы сегодня: <b>${today.me.open}</b>, игр: <b>${today.me.play}</b>. Они <u>не входят</u> в цифры выше.` : 'Ваших заходов сегодня нет (или ваш телефон ещё не отмечен).'}<br><a href="https://kasbpro.uz/igra/?me=1">Это мой телефон — не считать меня</a></div>
<h2>Сегодня по источникам</h2><table><tr><th>Откуда</th><th>Людей</th><th>Заходов</th><th>Игр</th></tr>${srcRows(today.src)}</table>
<h2>По дням</h2><table><tr><th>День</th><th>Людей</th><th>Заходов</th><th>Игр</th><th>YouTube</th></tr>${dayRows}</table>
<h2>За всё время</h2><table><tr><th>Откуда</th><th>Людей</th><th>Заходов</th><th>Игр</th></tr>${srcRows(totSrc)}<tr><td><b>Всего</b></td><td><b>${tot.uniq}</b></td><td><b>${tot.open}</b></td><td><b>${tot.play}</b></td></tr></table>
<p>«Людей» — сколько разных телефонов/компьютеров открыли игру за день. «Заходов» — сколько раз открывали. «Игр» — сколько раз нажали «Играть». Ваши собственные заходы (с отмеченных телефонов и компьютеров) сюда не входят, они показаны отдельно в зелёной плашке. Заходы до 21.11 разделить нельзя. Время ташкентское. Обновите страницу, чтобы увидеть свежие цифры.</p>
</body></html>`;
}

// ---------- Kasb Pro counter: /khit from kp-count.js on kasbpro.uz, /kstats (page) and /kstats.txt (Telegram summary) ----------
const KSTATS_FILE = process.env.KSTATS_FILE || '/var/tmp/kp-stats.json';
// page token: made on the server at first start, never in the code; the link comes to Rail inside the Telegram summary
const KTOKEN_FILE = process.env.KTOKEN_FILE || '/var/tmp/kp-stats-token';
let KTOKEN = ''; try { KTOKEN = fs.readFileSync(KTOKEN_FILE, 'utf8').trim(); } catch (e) {}
if (!KTOKEN) { KTOKEN = crypto.randomBytes(18).toString('base64url'); try { fs.writeFileSync(KTOKEN_FILE, KTOKEN, { mode: 0o600 }); } catch (e) {} }
const KPUSH_HOOK = process.env.KPUSH_HOOK || 'https://hook.eu1.make.com/fgdywe3qdmb0xxrha71tbrihlvp5iy92'; // Make: «Kasb Pro — сводка счётчика» → Rail in Telegram
const KPUSH_HOUR = 21; // daily summary at 21:00 Tashkent
const KHOST = process.env.KHOST || '45-130-148-137.sslip.io';
const KAPP = { hub: 'Главная', ish: 'Работа', elektrik: 'Электрик', santehnik: 'Сантехник', medsestra: 'Медсестра', optik: 'Оптик', svarshik: 'Сварщик', holod: 'Холод', avtoelektrik: 'Автоэлектрик', videonablyudenie: 'Видеонаблюдение', povar: 'Повар', slabotochnik: 'Слаботочник', konditer: 'Кондитер', modeler: 'Модельер', kafel: 'Кафельщик', mebel: 'Мебельщик', sadovnik: 'Садовник', bank: 'Банк. кассир', qassob: 'Обвальщик мяса', telefon: 'Ремонт телефонов', buhgalter: 'Бухгалтер', avtomexanik: 'Автомеханик', tarbiyachi: 'Воспитатель', oqituvchi: "O'qituvchi", prava: 'Права', hunar: 'Hunar', prorab: 'Прораб', sputnik: 'Спутники', tortik: 'Тортик-студия' };
const KSRC = { tg: 'Telegram', search: 'Поиск Google/Яндекс', ig: 'Instagram', fb: 'Facebook', yt: 'YouTube', web: 'Другие сайты', direct: 'Прямой заход/закладка', kp: 'Внутри сайта' };
const kName = a => KAPP[a] || (a.endsWith('-igra') ? 'Игра ' + (KAPP[a.slice(0, -5)] || a.slice(0, -5)) : a);
let kst = { days: {} }, kstDirty = false;
try { kst = JSON.parse(fs.readFileSync(KSTATS_FILE, 'utf8')); if (!kst.days) kst.days = {}; } catch (e) {}
function saveKst() { if (!kstDirty) return; kstDirty = false; try { fs.writeFileSync(KSTATS_FILE + '.tmp', JSON.stringify(kst)); fs.renameSync(KSTATS_FILE + '.tmp', KSTATS_FILE); } catch (e) {} }
setInterval(saveKst, 20000);
process.on('SIGTERM', () => { saveKst(); saveStats(); process.exit(0); }); // ish.js сохраняет своё раньше: его обработчик подключён первым
const kIpHits = new Map();
setInterval(() => kIpHits.clear(), 60000);
const kDay = k => kst.days[k] || (kst.days[k] = { all: { uniq: 0, nw: 0 }, apps: {}, src: {}, me: { open: 0, lesson: 0, exam: 0 } });
// robots: search crawlers, link previews, headless browsers, scripts. (?<!cu): CUBOT is a phone brand
const BOT_UA = /(?<!cu)bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|inspectiontool|googleother|google-read-aloud|mediapartners|facebookexternalhit|preview|monitor|python|curl|wget|java\/|okhttp|axios|node-fetch|go-http/i;
const isBot = ua => !ua || BOT_UA.test(ua);
// load = page opened, open with c=1 = the same page got a human touch; the difference is what the filter dropped
const dropped = b => b ? Math.max(0, (b.load || 0) - (b.ok || 0)) : 0;
function countLoad(o, q, e, bot) { const b = o.bots || (o.bots = { load: 0, ok: 0 }); if (e === 'load') b.load++; else if (!bot && q.get('c') === '1') b.ok++; kstDirty = true; }
function countKHit(q, ip, bot) {
  const c = (kIpHits.get(ip) || 0) + 1; kIpHits.set(ip, c); if (c > 120) return; // flood guard per IP per minute
  const e = ['load', 'open', 'lesson', 'exam'].includes(q.get('e')) ? q.get('e') : null; if (!e) return;
  const a = String(q.get('a') || 'hub').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24) || 'hub';
  if (!KAPP[a] && !(a.endsWith('-igra') && KAPP[a.slice(0, -5)])) return; // only known pages
  const d = kDay(dayKey());
  if (q.get('me') === '1') { if (e === 'load') return; d.me[e]++; kstDirty = true; return; } // owner's own devices: kept apart
  if (e === 'load' || e === 'open') countLoad(d, q, e, bot);
  if (e === 'load' || bot) return;
  const ap = d.apps[a] || (d.apps[a] = { open: 0, uniq: 0, lesson: 0, exam: 0 });
  ap[e]++;
  if (e === 'open') {
    if (q.get('u') === '1') ap.uniq++;
    if (q.get('d') === '1') {
      d.all.uniq++;
      let s = String(q.get('s') || 'direct').replace(/[^a-z]/g, ''); if (!KSRC[s]) s = 'web';
      d.src[s] = (d.src[s] || 0) + 1;
    }
    if (q.get('n') === '1') d.all.nw++;
  }
  const keys = Object.keys(kst.days).sort(); while (keys.length > 400) delete kst.days[keys.shift()];
  kstDirty = true;
}
// ---------- Other sites (getyordamchi.uz, relax-mind.uz): /shit from count.js on each site; shown in the same summary ----------
const KSITE = { gy: 'getyordamchi.uz', rm: 'relax-mind.uz', cs: 'creastudio.uz' }; // cs also sends lesson / cert (finished lessons and whole courses)
const SPAGE = { '/': 'Главная', '/uz/': 'Главная UZ', '/taro/': 'Таро', '/privacy': 'Политика', '/privacy.html': 'Политика' };
function countSHit(q, ip, bot) {
  const c = (kIpHits.get(ip) || 0) + 1; kIpHits.set(ip, c); if (c > 120) return; // flood guard per IP per minute
  const site = String(q.get('site') || ''); if (!KSITE[site]) return;
  const e = ['load', 'open', 'click', 'lesson', 'cert'].includes(q.get('e')) ? q.get('e') : null; if (!e) return;
  const d = kDay(dayKey()), ss = d.sites || (d.sites = {});
  const x = ss[site] || (ss[site] = { uniq: 0, nw: 0, views: 0, clicks: 0, pages: {}, src: {}, me: 0 });
  if (q.get('me') === '1') { if (e === 'load') return; x.me++; kstDirty = true; return; } // owner's own devices: kept apart
  if (e === 'load' || e === 'open') countLoad(x, q, e, bot);
  if (e === 'load' || bot) return;
  if (e === 'click') { x.clicks++; kstDirty = true; return; }
  if (e === 'lesson' || e === 'cert') { x.les = (x.les || 0) + 1; if (e === 'cert') x.cert = (x.cert || 0) + 1; kstDirty = true; return; } // the last lesson of a course comes as cert
  x.views++;
  let pg = String(q.get('p') || '/').toLowerCase().replace(/[^a-z0-9/._-]/g, '').slice(0, 48) || '/';
  if (!x.pages[pg] && Object.keys(x.pages).length >= 40) pg = 'другие';
  x.pages[pg] = (x.pages[pg] || 0) + 1;
  if (q.get('d') === '1') { x.uniq++; let s = String(q.get('s') || 'direct').replace(/[^a-z]/g, ''); if (!KSRC[s]) s = 'web'; x.src[s] = (x.src[s] || 0) + 1; }
  if (q.get('n') === '1') x.nw++;
  kstDirty = true;
}
const sName = p => SPAGE[p] || p.replace(/^\/|\/$/g, '');
function sSum(site, keys) {
  const t = { uniq: 0, nw: 0, views: 0, clicks: 0, les: 0, cert: 0, pages: {}, src: {} };
  for (const k of keys) { const x = kst.days[k] && kst.days[k].sites && kst.days[k].sites[site]; if (!x) continue;
    t.les += x.les || 0; t.cert += x.cert || 0;
    t.uniq += x.uniq; t.nw += x.nw; t.views += x.views; t.clicks += x.clicks;
    for (const p in x.pages) t.pages[p] = (t.pages[p] || 0) + x.pages[p];
    for (const s in x.src) t.src[s] = (t.src[s] || 0) + x.src[s]; }
  return t;
}
const topList = (o, nm, n) => Object.keys(o).sort((a, b) => o[b] - o[a]).slice(0, n).map(k => `${nm(k)} ${o[k]}`).join(', ');
function sText() {
  const tk = dayKey(), w7 = lastDays(7);
  return Object.keys(KSITE).map(site => {
    const t = sSum(site, [tk]), w = sSum(site, w7), gy = site === 'gy', cs = site === 'cs';
    return `\n\n🌐 ${KSITE[site]} за ${ddmm(tk)}\n` +
      `Людей: ${t.uniq} (новых ${t.nw}), просмотров страниц: ${t.views}` + (gy ? `, нажали на бота/контакт: ${t.clicks}` : '') + '\n' + (cs ? `Пройдено уроков: ${t.les}, курсов целиком: ${t.cert}\n` : '') +
      (dropped(((kst.days[tk] || {}).sites || {})[site] && kst.days[tk].sites[site].bots) ? `Не посчитано (роботы и открытия без касания): ${dropped(kst.days[tk].sites[site].bots)}\n` : '') +
      (t.views ? `Страницы: ${topList(t.pages, sName, 6)}\nОткуда: ${topList(t.src, s => KSRC[s], 6) || 'нет данных'}\n` : '') +
      `За 7 дней: людей ${w.uniq}, новых ${w.nw}` + (gy ? `, нажали на бота ${w.clicks}` : '') + (cs ? `, уроков ${w.les}, курсов ${w.cert}` : '');
  }).join('');
}
function sPage() {
  const tk = dayKey(), days = Object.keys(kst.days).sort().reverse().slice(0, 30);
  return Object.keys(KSITE).map(site => {
    const t = sSum(site, [tk]), w = sSum(site, lastDays(7)), me = ((kst.days[tk] || {}).sites || {})[site];
    const rows = (o, nm) => Object.keys(o).sort((a, b) => o[b] - o[a]).map(k => `<tr><td>${nm(k)}</td><td>${o[k]}</td></tr>`).join('') || '<tr><td colspan=2>пока нет</td></tr>';
    const dayRows = days.map(k => { const x = sSum(site, [k]); return `<tr><td>${ddmm(k)}</td><td>${x.uniq}</td><td>${x.nw}</td><td>${x.views}</td><td>${x.clicks}</td></tr>`; }).join('');
    return `<h1 style="margin-top:28px">${KSITE[site]}</h1>
<div class="cards"><div class="c"><b>${t.uniq}</b><span>человек сегодня</span></div><div class="c"><b>${t.nw}</b><span>из них новых</span></div>
<div class="c"><b>${t.views}</b><span>просмотров страниц</span></div><div class="c"><b>${t.clicks}</b><span>нажали на бота/контакт</span></div>${site === 'cs' ? `<div class="c"><b>${t.les}</b><span>уроков пройдено (за 7 дней ${w.les})</span></div><div class="c"><b>${t.cert}</b><span>курсов целиком (за 7 дней ${w.cert})</span></div>` : ''}</div>
<div class="me">Ваши заходы сегодня: <b>${me ? me.me : 0}</b> (не входят в цифры).<br><a href="https://${KSITE[site]}/?me=1">Это мой телефон — не считать меня</a></div>
<h2>Сегодня: страницы</h2><table><tr><th>Страница</th><th>Просм.</th></tr>${rows(t.pages, sName)}</table>
<h2>Сегодня: откуда пришли</h2><table><tr><th>Откуда</th><th>Людей</th></tr>${rows(t.src, s => KSRC[s])}</table>
<h2>За 7 дней: страницы</h2><table><tr><th>Страница</th><th>Просм.</th></tr>${rows(w.pages, sName)}</table>
<h2>По дням</h2><table><tr><th>День</th><th>Людей</th><th>Новых</th><th>Просм.</th><th>Бот</th></tr>${dayRows}</table>`;
  }).join('') + '<p>Счёт этих сайтов идёт с 15.12.2026. «Нажали на бота/контакт» — нажатия на ссылки Telegram, WhatsApp, Instagram и телефон.</p>';
}
function kSum(keys) {
  const t = { uniq: 0, nw: 0, lesson: 0, exam: 0, apps: {} };
  for (const k of keys) { const d = kst.days[k]; if (!d) continue; t.uniq += d.all.uniq; t.nw += d.all.nw;
    for (const a in d.apps) { const x = d.apps[a], y = t.apps[a] || (t.apps[a] = { uniq: 0, lesson: 0, exam: 0 }); y.uniq += x.uniq; y.lesson += x.lesson; y.exam += x.exam; t.lesson += x.lesson; t.exam += x.exam; } }
  return t;
}
const lastDays = n => { const r = []; for (let i = 0; i < n; i++) r.push(dayKey(Date.now() - i * 864e5)); return r; };
const ddmm = k => k.slice(8) + '.' + k.slice(5, 7);
function kText() {
  const tk = dayKey(), d = kst.days[tk] || kDay(tk), w = kSum(lastDays(7)), all = kSum(Object.keys(kst.days));
  const first = Object.keys(kst.days).sort()[0] || tk;
  const appLines = Object.keys(d.apps).sort((a, b) => d.apps[b].uniq - d.apps[a].uniq || d.apps[b].lesson - d.apps[a].lesson)
    .map(a => `• ${kName(a)}: ${d.apps[a].uniq} чел.` + (d.apps[a].lesson ? `, уроков ${d.apps[a].lesson}` : '') + (d.apps[a].exam ? `, экзаменов ${d.apps[a].exam}` : '')).join('\n') || '• пока никого';
  const src = Object.keys(d.src).sort((a, b) => d.src[b] - d.src[a]).map(s => `${KSRC[s]} ${d.src[s]}`).join(', ') || 'нет данных';
  const td = kSum([tk]);
  return `📊 Kasb Pro за ${ddmm(tk)} (время Ташкента)\n\n` +
    `Людей на сайте: ${d.all.uniq} (новых ${d.all.nw}, вернулись ${Math.max(0, d.all.uniq - d.all.nw)})\n` +
    `Пройдено уроков: ${td.lesson}, сдано экзаменов: ${td.exam}\n` +
    (dropped(d.bots) ? `Не посчитано (роботы и открытия без касания): ${dropped(d.bots)}\n` : '') + '\n' +
    `По приложениям:\n${appLines}\n\nОткуда пришли: ${src}\n\n` +
    `За 7 дней: новых людей ${w.nw}, уроков ${w.lesson}, экзаменов ${w.exam}\n` +
    `С ${ddmm(first)} всего новых людей: ${all.nw}, уроков ${all.lesson}, экзаменов ${all.exam}\n\n` +
    (ish.paused ? '🤝 Работа: раздел на паузе' : `🤝 Работа: анкет ${ish.stats().workers}, вакансий ${ish.stats().jobs}, обменялись контактами за 90 дней: ${ish.stats().deals}`) + sText();
}
function kPage() {
  const tk = dayKey(), today = kst.days[tk] || kDay(tk);
  const days = Object.keys(kst.days).sort().reverse().slice(0, 30);
  const w = kSum(lastDays(7)), all = kSum(Object.keys(kst.days));
  const appRows = t => Object.keys(t.apps).sort((a, b) => t.apps[b].uniq - t.apps[a].uniq).map(a => `<tr><td>${kName(a)}</td><td>${t.apps[a].uniq}</td><td>${t.apps[a].lesson}</td><td>${t.apps[a].exam}</td></tr>`).join('') || '<tr><td colspan=4>пока нет</td></tr>';
  const dayRows = days.map(k => { const d = kst.days[k], s = kSum([k]); return `<tr><td>${ddmm(k)}</td><td>${d.all.uniq}</td><td>${d.all.nw}</td><td>${s.lesson}</td><td>${s.exam}</td></tr>`; }).join('') || '<tr><td colspan=5>пока нет</td></tr>';
  const srcRows = Object.keys(today.src).sort((a, b) => today.src[b] - today.src[a]).map(s => `<tr><td>${KSRC[s]}</td><td>${today.src[s]}</td></tr>`).join('') || '<tr><td colspan=2>пока нет</td></tr>';
  const td = kSum([tk]);
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Статистика: Kasb Pro и сайты</title>
<style>body{font:15px system-ui,sans-serif;margin:0;padding:14px;background:#0b0f14;color:#e8edf2}h1{font-size:19px;margin:0 0 10px}h2{font-size:16px;margin:20px 0 6px}
.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.c{background:#18202a;border-radius:12px;padding:10px}.c b{display:block;font-size:26px}.c span{font-size:12px;opacity:.7}
table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:6px 4px;border-bottom:1px solid #253040;text-align:right}td:first-child,th:first-child{text-align:left}th{font-size:12px;opacity:.7;font-weight:600}
p{font-size:12px;opacity:.6}.me{margin-top:10px;background:#12301f;border-radius:12px;padding:10px;font-size:14px;line-height:1.5}.me a{display:inline-block;margin-top:8px;background:#22c55e;color:#04120a;font-weight:700;text-decoration:none;padding:8px 12px;border-radius:10px}</style></head><body>
<h1>Kasb Pro · статистика</h1>
<div class="cards"><div class="c"><b>${today.all.uniq}</b><span>человек сегодня</span></div><div class="c"><b>${today.all.nw}</b><span>из них новых</span></div>
<div class="c"><b>${td.lesson}</b><span>уроков пройдено сегодня</span></div><div class="c"><b>${td.exam}</b><span>экзаменов сдано сегодня</span></div></div>
<div class="me">Ваши заходы сегодня: <b>${today.me.open}</b>, уроков: <b>${today.me.lesson}</b>. Они <u>не входят</u> в цифры.<br><a href="https://kasbpro.uz/?me=1">Это мой телефон — не считать меня</a></div>
<h2>Сегодня по приложениям</h2><table><tr><th>Приложение</th><th>Людей</th><th>Уроков</th><th>Экзам.</th></tr>${appRows(kSum([tk]))}</table>
<h2>Сегодня: откуда пришли</h2><table><tr><th>Откуда</th><th>Людей</th></tr>${srcRows}</table>
<h2>По дням</h2><table><tr><th>День</th><th>Людей</th><th>Новых</th><th>Уроков</th><th>Экзам.</th></tr>${dayRows}</table>
<h2>За 7 дней по приложениям</h2><table><tr><th>Приложение</th><th>Люде-дней</th><th>Уроков</th><th>Экзам.</th></tr>${appRows(w)}</table>
<h2>За всё время</h2><table><tr><th>Приложение</th><th>Люде-дней</th><th>Уроков</th><th>Экзам.</th></tr>${appRows(all)}<tr><td><b>Новых людей всего</b></td><td colspan=3><b>${all.nw}</b></td></tr></table>
<p>«Людей» — сколько разных телефонов/компьютеров открыли сайт или приложение за день. «Новых» — открыли Kasb Pro впервые. «Люде-дней» — сумма по дням (один человек 3 дня подряд = 3). Урок считается, когда пройден тест урока; экзамен — когда сдан экзамен разряда/уровня (в O'qituvchi — каждый пробный тест). Счёт идёт с 14.12.2026. С 31.12.2026 роботы не считаются: человек засчитывается после первого касания экрана, движения мыши или клавиши. Время ташкентское.</p>
${sPage()}
</body></html>`;
}
const kKeyOk = u => { const a = Buffer.from(String(u.searchParams.get('k') || '')), b = Buffer.from(KTOKEN); return a.length === b.length && crypto.timingSafeEqual(a, b); };
let kLastPush = 0;
function kPush(why) {
  if (Date.now() - kLastPush < 30000) return false; kLastPush = Date.now();
  const body = JSON.stringify({ text: kText() + (why === 'daily' ? '' : '\n\n(по запросу /stats)'), link: `https://${KHOST}/kstats?k=${KTOKEN}` });
  try {
    const r = require(KPUSH_HOOK.startsWith('https') ? 'https' : 'http').request(KPUSH_HOOK, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }, timeout: 15000 }, res => res.resume());
    r.on('error', () => {}); r.on('timeout', () => r.destroy()); r.end(body);
  } catch (e) {}
  return true;
}
setInterval(() => { // daily push once per Tashkent day, at or after KPUSH_HOUR
  const t = new Date(Date.now() + 5 * 3600e3), dk = dayKey();
  if (t.getUTCHours() >= KPUSH_HOUR && kst.pushed !== dk) { kst.pushed = dk; kstDirty = true; saveKst(); kPush('daily'); }
}, 60000);

const server = http.createServer((req, res) => {
  let n = 0; for (const r of rooms.values()) n += r.players.size;
  const u = new URL(req.url, 'http://x');
  if (ish.handle(req, res, u, String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim())) return;
  if (u.pathname === '/khit') {
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    countKHit(u.searchParams, ip, isBot(req.headers['user-agent']));
    res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' }); res.end(); return;
  }
  if (u.pathname === '/shit') {
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    countSHit(u.searchParams, ip, isBot(req.headers['user-agent']));
    res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' }); res.end(); return;
  }
  if (u.pathname === '/kpush') { // /stats in @kasbpro_uz_bot: send the summary to Rail now (goes only to Rail's chat)
    const ok = kPush('ask'); res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(ok ? 'ok\n' : 'wait\n'); return;
  }
  if (u.pathname === '/kstats' || u.pathname === '/kstats.txt') {
    if (!kKeyOk(u)) { res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Нет доступа\n'); return; }
    const txt = u.pathname === '/kstats.txt';
    res.writeHead(200, { 'Content-Type': (txt ? 'text/plain' : 'text/html') + '; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(txt ? kText() : kPage()); return;
  }
  if (u.pathname === '/hit') {
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    countHit(u.searchParams, ip);
    res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' }); res.end(); return;
  }
  if (u.pathname === '/stats') {
    const k = crypto.createHash('sha256').update(String(u.searchParams.get('k') || '')).digest('hex');
    if (k !== STATS_KEY_SHA) { res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Нет доступа\n'); return; }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(statsPage(n)); return;
  }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
  res.end('Стальной двор: сервер работает. Игроков онлайн: ' + n + '\n');
});

server.on('upgrade', (req, sock) => {
  const key = req.headers['sec-websocket-key'];
  if (!key || (req.headers.upgrade || '').toLowerCase() !== 'websocket') { sock.destroy(); return; }
  const accept = crypto.createHash('sha1').update(key + GUID).digest('base64');
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
  sock.setNoDelay(true);
  const p = { id: nextPlayer++, sock, room: null, name: 'Игрок', x: 0, y: 0, z: 0, yaw: 0, pitch: 0, w: 0, mv: 0, hp: MAX_HP, alive: true, kills: 0, deaths: 0, last: Date.now(), healAt: 0, msgs: 0, msgWin: Date.now() };
  let buf = Buffer.alloc(0);
  sock.on('data', chunk => {
    buf = Buffer.concat([buf, chunk]);
    if (buf.length > 65536) { sock.destroy(); return; }
    while (buf.length >= 2) {
      const op = buf[0] & 0x0f, masked = buf[1] & 0x80; let len = buf[1] & 0x7f, off = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { sock.destroy(); return; }
      if (!masked || len > 8192) { sock.destroy(); return; }
      if (buf.length < off + 4 + len) return;
      const mask = buf.slice(off, off + 4), data = Buffer.alloc(len);
      for (let i = 0; i < len; i++) data[i] = buf[off + 4 + i] ^ mask[i & 3];
      buf = buf.slice(off + 4 + len);
      if (op === 8) { sock.end(Buffer.from([0x88, 0])); return; }
      if (op === 9) { sock.write(Buffer.concat([Buffer.from([0x8a, data.length]), data])); continue; }
      if (op === 1) { let m; try { m = JSON.parse(data.toString()); } catch (e) { continue; } onMessage(p, m); }
    }
  });
  const bye = () => leave(p);
  sock.on('close', bye); sock.on('error', bye); sock.on('end', bye);
});

// ---------- game logic ----------
function snapshot(r) {
  return [...r.players.values()].map(q => [q.id, round2(q.x), round2(q.y), round2(q.z), round2(q.yaw), round2(q.pitch), q.w, q.alive ? 1 : 0, q.mv]);
}
function scores(r) { return [...r.players.values()].map(q => ({ id: q.id, n: q.name, k: q.kills, d: q.deaths })).sort((a, b) => b.k - a.k || a.d - b.d); }

function onMessage(p, m) {
  p.last = Date.now();
  if (p.last - p.msgWin > 1000) { p.msgWin = p.last; p.msgs = 0; }
  if (++p.msgs > 60) return; // flood guard
  const r = p.room;
  switch (m.t) {
    case 'join': {
      if (r) return;
      p.name = String(m.n || 'Игрок').replace(/[<>&"']/g, '').trim().slice(0, 16) || 'Игрок';
      const room = pickRoom(); p.room = room; room.players.set(p.id, p);
      send(p, { t: 'welcome', id: p.id, map: MAPS[room.mi], left: Math.max(0, room.ends - Date.now()), brk: room.breakUntil > Date.now(), players: [...room.players.values()].map(q => ({ id: q.id, n: q.name })), sc: scores(room) });
      broadcast(room, { t: 'pj', id: p.id, n: p.name }, p);
      break;
    }
    case 's': if (!r) return;
      p.x = num(m.x, 60); p.y = num(m.y, 10); p.z = num(m.z, 60); p.yaw = num(m.yaw, 100); p.pitch = num(m.p, 3); p.w = (m.w | 0) & 7; p.mv = m.mv ? 1 : 0;
      break;
    case 'shot': if (!r || !p.alive || !Array.isArray(m.a) || m.a.length !== 6) return;
      broadcast(r, { t: 'shot', id: p.id, a: m.a.map(v => round2(num(v, 200))), k: (m.k | 0) & 7 }, p);
      break;
    case 'proj': if (!r || !p.alive || !Array.isArray(m.a) || m.a.length !== 6) return;
      broadcast(r, { t: 'proj', id: p.id, a: m.a.map(v => round2(num(v, 200))), k: (m.k | 0) & 7 }, p);
      break;
    case 'hit': {
      if (!r || r.breakUntil > Date.now()) return;
      const v = r.players.get(m.v | 0);
      if (!v || !v.alive || (!p.alive && v !== p)) return;
      const d = Math.max(0, Math.min(250, num(m.d, 250)));
      v.hp -= d;
      send(v, { t: 'hp', hp: Math.max(0, Math.round(v.hp)), by: p.id });
      if (v.hp <= 0) {
        v.alive = false; v.deaths++; if (v !== p) p.kills++;
        broadcast(r, { t: 'kill', k: p.id, v: v.id, h: m.h ? 1 : 0, sc: scores(r) });
        setTimeout(() => { if (!r.players.has(v.id)) return; v.hp = MAX_HP; v.alive = true; broadcast(r, { t: 'resp', id: v.id }); }, 3000);
      }
      break;
    }
    case 'heal': if (!r || !p.alive || Date.now() < p.healAt) return;
      p.healAt = Date.now() + 8000; p.hp = Math.min(MAX_HP, p.hp + 40); send(p, { t: 'hp', hp: Math.round(p.hp), by: 0 });
      break;
  }
}
function leave(p) {
  const r = p.room; if (!r || !r.players.has(p.id)) return;
  r.players.delete(p.id); broadcast(r, { t: 'pl', id: p.id, sc: scores(r) });
  if (!r.players.size) rooms.delete(r.id);
  try { p.sock.destroy(); } catch (e) {}
}

setInterval(() => {
  const now = Date.now();
  for (const r of rooms.values()) {
    for (const p of r.players.values()) if (now - p.last > 15000) leave(p);
    if (!r.players.size) continue;
    if (!r.breakUntil && now > r.ends) {
      r.breakUntil = now + BREAK_SEC * 1000;
      broadcast(r, { t: 'end', sc: scores(r), next: MAPS[(r.mi + 1) % MAPS.length] });
    } else if (r.breakUntil && now > r.breakUntil) {
      r.breakUntil = 0; r.mi = (r.mi + 1) % MAPS.length; r.ends = now + MATCH_SEC * 1000;
      for (const p of r.players.values()) { p.kills = 0; p.deaths = 0; p.hp = MAX_HP; p.alive = true; }
      broadcast(r, { t: 'map', map: MAPS[r.mi], left: MATCH_SEC * 1000, sc: scores(r) });
    }
    broadcast(r, { t: 'st', p: snapshot(r) });
  }
}, TICK_MS);

server.listen(PORT, '127.0.0.1', () => console.log('Стальной двор: сервер на порту ' + PORT));
