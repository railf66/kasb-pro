// Kasb Pro: приём оплаты через Click (SHOP API: Prepare и Complete) и выдача доступа к платным уровням.
// Без внешних библиотек, только Node.js 18+. Отдельная служба kp-oplata, игра и боты от неё не зависят.
//
// Как это работает:
//   1) сайт просит заказ (/api/order), получает номер и ссылку на оплату my.click.uz;
//   2) Click присылает Prepare (можно ли принять оплату) и Complete (деньги списаны);
//   3) после Complete создаётся код доступа KP-XXXX-XXXX, сайт забирает его по секрету заказа (/api/status);
//   4) по коду курс открывается и на другом телефоне (/api/open), до MAX_DEV устройств.
// Имён и телефонов покупателей здесь нет, хранятся только номера заказов, платежей и коды.
//
// Ключи Click лежат только на сервере в /etc/kp-oplata.env (пишет install.sh), в код и журнал они не попадают.
// Журнал /var/lib/kp-oplata/journal.jsonl: каждая строка — одно событие, по нему же состояние восстанавливается после перезапуска.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const E = process.env;
const PORT = +E.PORT || 8095;
const DIR = E.STATE_DIR || E.STATE_DIRECTORY || '/var/lib/kp-oplata';
const SERVICE_ID = (E.CLICK_SERVICE_ID || '').trim();
const MERCHANT_ID = (E.CLICK_MERCHANT_ID || '').trim();
const SECRET = (E.CLICK_SECRET_KEY || '').trim();
const ADMIN_KEY = (E.ADMIN_KEY || '').trim();
const SITE = E.SITE || 'https://kasbpro.uz';
const PRICE = +E.PRICE || 30000;
const TRIAL_PRICE = +E.TRIAL_PRICE || 1000; // пробная оплата самого Раиля со страницы /admin
const PAY_URL = 'https://my.click.uz/services/pay';
const MAX_DEV = 3; // телефон, компьютер и запас; другой браузер на том же телефоне тоже считается устройством
const DAY = 864e5;
const READY = !!(SERVICE_ID && MERCHANT_ID && SECRET);

// Профессии с платными уровнями (папки на сайте). Новую профессию добавить сюда и в oplata.js.
const APPS = ['elektrik', 'santehnik', 'medsestra', 'optik', 'svarshik', 'holod', 'avtoelektrik', 'videonablyudenie', 'povar',
  'slabotochnik', 'konditer', 'modeler', 'kafel', 'mebel', 'sadovnik', 'bank', 'qassob', 'telefon', 'avtomexanik', 'buhgalter', 'tarbiyachi'];

// ---------- журнал и состояние ----------
const db = { orders: new Map(), trans: new Map(), codes: new Map(), gifts: new Map(), seq: 0 };
fs.mkdirSync(DIR, { recursive: true });
const JOURNAL = path.join(DIR, 'journal.jsonl');

function apply(ev) {
  const o = ev.order && db.orders.get(ev.order);
  switch (ev.ev) {
    case 'order': db.orders.set(ev.order, { id: ev.order, token: ev.token, app: ev.app, amount: ev.amount, trial: !!ev.trial, at: ev.at, state: 'new', code: '' }); break;
    case 'prepare':
      db.seq = Math.max(db.seq, ev.pid);
      db.trans.set(ev.pid, { pid: ev.pid, click: ev.click, doc: ev.doc, order: ev.order, state: 'prepared', at: ev.at });
      break;
    case 'paid': {
      const t = db.trans.get(ev.pid); if (t) { t.state = 'paid'; t.paidAt = ev.at; }
      if (o) { o.state = 'paid'; o.code = ev.code; o.pid = ev.pid; }
      db.codes.set(ev.code, { code: ev.code, app: ev.app, src: 'click', order: ev.order, at: ev.at, devs: [], off: false });
      break;
    }
    case 'double': { const t = db.trans.get(ev.pid); if (t) t.state = 'double'; break; }
    case 'cancel': { const t = db.trans.get(ev.pid); if (t) t.state = 'cancelled'; break; }
    case 'code': db.codes.set(ev.code, { code: ev.code, app: ev.app, src: ev.src, note: ev.note || '', at: ev.at, devs: ev.dev ? [ev.dev] : [], off: false });
      if (ev.src === 'gift' && ev.dev) db.gifts.set(ev.app + ' ' + ev.dev, ev.code); break;
    case 'dev': { const c = db.codes.get(ev.code); if (c && !c.devs.includes(ev.dev)) c.devs.push(ev.dev); break; }
    case 'free': { const c = db.codes.get(ev.code); if (c) c.devs = []; break; }
    case 'off': { const c = db.codes.get(ev.code); if (c) c.off = !!ev.off; break; }
  }
}
// строка сразу пишется на диск (fsync): ответ Click уходит только после того, как событие сохранено
function readJournal() {
  let s; try { s = fs.readFileSync(JOURNAL, 'utf8'); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
  const good = s.slice(0, s.lastIndexOf('\n') + 1);
  for (const [i, l] of good.split('\n').entries()) { if (!l) continue; let ev; try { ev = JSON.parse(l); } catch (e) { throw new Error('journal.jsonl: испорчена строка ' + (i + 1)); } apply(ev); }
  if (good.length !== s.length) { // сбой питания посреди записи: недописанный хвост откладываем, он никому не был подтверждён
    fs.writeFileSync(JOURNAL + '.tail-' + Date.now(), s.slice(good.length)); fs.truncateSync(JOURNAL, Buffer.byteLength(good));
  }
}
readJournal();
const jfd = fs.openSync(JOURNAL, 'a', 0o600);
function write(ev) {
  ev = Object.assign({ at: Date.now() }, ev);
  fs.writeSync(jfd, JSON.stringify(ev) + '\n'); fs.fsyncSync(jfd); apply(ev); return ev;
}

// ---------- мелочи ----------
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // без 0/O и 1/I; длина 32, поэтому остаток от деления не искажает случайность
const rnd = n => Array.from(crypto.randomBytes(n), b => ABC[b % 32]).join('');
function newCode() { let c; do { const r = rnd(8); c = 'KP-' + r.slice(0, 4) + '-' + r.slice(4); } while (db.codes.has(c)); return c; }
function newOrder() { let i; do i = 'K' + rnd(7); while (db.orders.has(i)); return i; }
const normCode = v => { let s = String(v || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); if (s.length === 10 && s.startsWith('KP')) s = s.slice(2); return s.length === 8 ? 'KP-' + s.slice(0, 4) + '-' + s.slice(4) : ''; };
const same = (a, b) => { const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest(); return crypto.timingSafeEqual(x, y); };
const md5 = s => crypto.createHash('md5').update(s, 'utf8').digest('hex');
const isDev = v => /^[a-z0-9]{12,32}$/.test(v || '');

function payUrl(o) {
  const back = `${SITE}/${o.app}/?kpo=${o.id}.${o.token}`;
  return PAY_URL + '?' + new URLSearchParams({ service_id: SERVICE_ID, merchant_id: MERCHANT_ID, amount: o.amount.toFixed(2), transaction_param: o.id, return_url: back });
}

// ---------- Click SHOP API ----------
// Коды ошибок из документации Click: -1 подпись, -2 сумма, -3 действие, -4 уже оплачено, -5 нет заказа, -6 нет транзакции, -8 неполный запрос, -9 отменено
const NOTE = { 0: 'Success', '-1': 'SIGN CHECK FAILED!', '-2': 'Incorrect parameter amount', '-3': 'Action not found', '-4': 'Already paid', '-5': 'Order does not exist', '-6': 'Transaction does not exist', '-8': 'Error in request from click', '-9': 'Transaction cancelled' };

function click(kind, p) {
  const S = k => p[k] == null ? '' : String(p[k]);
  const res = (error, extra) => Object.assign({ click_trans_id: /^\d{1,15}$/.test(S('click_trans_id')) ? +S('click_trans_id') : S('click_trans_id'), merchant_trans_id: S('merchant_trans_id') }, extra, { error, error_note: NOTE[error] });
  const need = ['click_trans_id', 'service_id', 'merchant_trans_id', 'amount', 'action', 'sign_time', 'sign_string', 'error'];
  if (kind === 'complete') need.push('merchant_prepare_id');
  if (!READY || need.some(k => S(k) === '')) return res(-8);
  const sign = md5(S('click_trans_id') + S('service_id') + SECRET + S('merchant_trans_id') + (kind === 'complete' ? S('merchant_prepare_id') : '') + S('amount') + S('action') + S('sign_time'));
  if (!same(sign, S('sign_string').toLowerCase())) return res(-1);
  // ниже запрос точно от Click: подпись знает только он
  if (S('service_id') !== SERVICE_ID) return res(-8);
  if (S('action') !== (kind === 'prepare' ? '0' : '1')) return res(-3);
  const o = db.orders.get(S('merchant_trans_id'));
  if (!o) return res(-5);
  const sumOk = Math.abs(Number(S('amount')) - o.amount) < 0.01;
  const ct = S('click_trans_id');

  if (kind === 'prepare') {
    if (o.state === 'paid') return res(-4);
    if (!sumOk) return res(-2);
    if (Number(S('error')) < 0) return res(-9);
    for (const t of db.trans.values()) if (t.click === ct && t.order === o.id) return t.state === 'cancelled' ? res(-9) : res(0, { merchant_prepare_id: t.pid }); // повтор того же запроса
    const pid = db.seq + 1;
    write({ ev: 'prepare', order: o.id, pid, click: ct, doc: S('click_paydoc_id') });
    return res(0, { merchant_prepare_id: pid });
  }

  const t = db.trans.get(Number(S('merchant_prepare_id')));
  if (!t || t.order !== o.id || t.click !== ct) return res(-6);
  const ok = { merchant_confirm_id: t.pid };
  if (t.state === 'paid' || t.state === 'double') return res(-4, ok);
  if (t.state === 'cancelled') return res(-9, ok);
  if (Number(S('error')) < 0) { write({ ev: 'cancel', order: o.id, pid: t.pid, err: S('error') }); return res(-9, ok); }
  if (!sumOk) return res(-2, ok);
  if (o.state === 'paid') { write({ ev: 'double', order: o.id, pid: t.pid }); return res(-4, ok); } // второй платёж за тот же заказ: видно в /admin, деньги надо вернуть
  write({ ev: 'paid', order: o.id, pid: t.pid, app: o.app, code: newCode() });
  return res(0, ok);
}

// ---------- для сайта ----------
const hits = new Map(); setInterval(() => hits.clear(), 60000).unref();
function tooMany(ip, what, max) { const k = what + ip, n = (hits.get(k) || 0) + 1; hits.set(k, n); return n > max; }

function makeOrder(app, trial) {
  const ev = { ev: 'order', order: newOrder(), token: crypto.randomBytes(12).toString('hex'), app, amount: trial ? TRIAL_PRICE : PRICE };
  if (trial) ev.trial = 1;
  write(ev); return db.orders.get(ev.order);
}
function openCode(code, dev) {
  const c = db.codes.get(code);
  if (!c) return [404, { error: 'code' }];
  if (c.off) return [403, { error: 'off' }];
  if (!c.devs.includes(dev)) { if (c.devs.length >= MAX_DEV) return [403, { error: 'devices' }]; write({ ev: 'dev', code, dev }); }
  return [200, { app: c.app, code }];
}
function api(name, b, ip) {
  if (name === 'order') {
    if (!READY) return [503, { error: 'setup' }];
    if (!APPS.includes(b.app)) return [400, { error: 'app' }];
    if (tooMany(ip, 'o', 10)) return [429, { error: 'slow' }];
    const o = makeOrder(b.app); return [200, { order: o.id, token: o.token, amount: o.amount, url: payUrl(o) }];
  }
  if (name === 'status') {
    if (tooMany(ip, 's', 60)) return [429, { error: 'slow' }];
    const o = db.orders.get(String(b.order || '')); if (!o || !same(o.token, b.token || '')) return [404, { error: 'order' }];
    if (o.state !== 'paid') return [200, { state: 'wait', app: o.app }];
    if (isDev(b.dev)) { const [st, r] = openCode(o.code, b.dev); if (st !== 200) return [st, r]; }
    return [200, { state: 'paid', app: o.app, code: o.code }];
  }
  if (name === 'open') {
    if (tooMany(ip, 'c', 10)) return [429, { error: 'slow' }];
    if (!isDev(b.dev)) return [400, { error: 'dev' }];
    return openCode(normCode(b.code), b.dev);
  }
  if (name === 'gift') { // экзамен сдан до запуска: код бесплатно, один на телефон и профессию
    if (!APPS.includes(b.app) || !isDev(b.dev)) return [400, { error: 'app' }];
    const had = db.gifts.get(b.app + ' ' + b.dev); if (had) return [200, { app: b.app, code: had }];
    if (tooMany(ip, 'g', 21)) return [429, { error: 'slow' }];
    const code = newCode(); write({ ev: 'code', code, app: b.app, src: 'gift', dev: b.dev }); return [200, { app: b.app, code }];
  }
  return [404, { error: 'path' }];
}

// ---------- страница Раиля ----------
function adminApi(name, b) {
  if (name === 'list') {
    const pays = [...db.trans.values()].filter(t => t.state !== 'prepared').slice(-300).reverse().map(t => { const o = db.orders.get(t.order) || {}; return { at: t.paidAt || t.at, doc: t.doc, state: t.state, order: t.order, app: o.app, amount: o.amount, trial: o.trial, code: t.state === 'paid' ? o.code : '' }; });
    const all = [...db.codes.values()];
    const sum = [...db.trans.values()].filter(t => t.state === 'paid').reduce((a, t) => a + (db.orders.get(t.order) || { amount: 0 }).amount, 0);
    return [200, { ready: READY, service: SERVICE_ID, maxDev: MAX_DEV, price: PRICE, trialPrice: TRIAL_PRICE, apps: APPS, sum, paid: pays.filter(x => x.state === 'paid').length, gifts: all.filter(c => c.src === 'gift').length, pays,
      codes: all.slice(-300).reverse().map(c => ({ code: c.code, app: c.app, src: c.src, note: c.note || '', at: c.at, devs: c.devs.length, off: c.off })) }];
  }
  if (name === 'off') { const code = normCode(b.code); if (!db.codes.has(code)) return [404, { error: 'code' }]; write({ ev: 'off', code, off: !!b.off }); return [200, { ok: 1 }]; }
  if (name === 'free') { const code = normCode(b.code); if (!db.codes.has(code)) return [404, { error: 'code' }]; write({ ev: 'free', code }); return [200, { ok: 1 }]; } // забыть устройства: честный покупатель сменил телефон
  if (name === 'issue') { if (!APPS.includes(b.app)) return [400, { error: 'app' }]; const code = newCode(); write({ ev: 'code', code, app: b.app, src: 'hand', note: String(b.note || '').slice(0, 80) }); return [200, { code }]; }
  if (name === 'trial') { if (!READY) return [503, { error: 'setup' }]; if (!APPS.includes(b.app)) return [400, { error: 'app' }]; return [200, { url: payUrl(makeOrder(b.app, true)) }]; }
  return [404, { error: 'path' }];
}
let ADMIN_HTML = ''; try { ADMIN_HTML = fs.readFileSync(path.join(__dirname, 'admin.html'), 'utf8'); } catch (e) {}

// ---------- http ----------
function readBody(req) {
  return new Promise((ok, no) => { let s = '', n = 0; req.on('data', d => { n += d.length; if (n > 16384) { no(new Error('big')); req.destroy(); } else s += d; }); req.on('end', () => ok(s)); req.on('error', no); });
}
function parse(req, s) {
  if (/json/.test(req.headers['content-type'] || '') || s[0] === '{') { const o = JSON.parse(s || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; }
  return Object.fromEntries(new URLSearchParams(s));
}
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',').pop().trim(); // последний адрес добавил наш Caddy
  const send = (st, o) => { res.writeHead(st, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(o)); };
  try {
    if (u.pathname.startsWith('/api/')) { res.setHeader('Access-Control-Allow-Origin', SITE); res.setHeader('Vary', 'Origin'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type'); }
    if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Max-Age': '86400' }); return res.end(); }
    if (req.method === 'GET') {
      if (u.pathname === '/') return send(200, { ok: 1, service: 'kp-oplata', ready: READY });
      if (u.pathname === '/admin' && ADMIN_HTML) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' }); return res.end(ADMIN_HTML); }
      return send(404, { error: 'path' });
    }
    if (req.method !== 'POST') return send(405, { error: 'method' });
    const m = /^\/(click|api|admin)\/([a-z]+)$/.exec(u.pathname); if (!m) return send(404, { error: 'path' });
    if (m[1] === 'admin') {
      if (tooMany(ip, 'a', 60)) return send(429, { error: 'slow' });
      if (ADMIN_KEY.length < 16 || !same(req.headers['x-admin-key'] || '', ADMIN_KEY)) { if (tooMany(ip, 'b', 8)) return send(429, { error: 'slow' }); return send(401, { error: 'key' }); }
    }
    let b; try { b = parse(req, await readBody(req)); } catch (e) { return send(400, { error: 'body' }); }
    if (m[1] === 'click') {
      if (m[2] !== 'prepare' && m[2] !== 'complete') return send(404, { error: 'path' });
      const r = click(m[2], b);
      // в журнал службы (journalctl -u kp-oplata): без подписи и ключей
      console.log(JSON.stringify({ click: m[2], trans: String(b.click_trans_id || '').slice(0, 24), order: String(b.merchant_trans_id || '').slice(0, 24), amount: String(b.amount || '').slice(0, 16), in: String(b.error || '').slice(0, 8), out: r.error }));
      return send(200, r);
    }
    const [st, r] = m[1] === 'api' ? api(m[2], b, ip) : adminApi(m[2], b);
    return send(st, r);
  } catch (e) { console.error('error', e.message); if (!res.headersSent) send(500, { error: 'server' }); }
});
server.listen(PORT, '127.0.0.1', () => console.log('kp-oplata on ' + PORT + (READY ? '' : ' (ключи Click ещё не вписаны)')));
