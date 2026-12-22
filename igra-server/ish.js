// Kasb Pro «Работа» (kasbpro.uz/ish/): анкеты мастеров, вакансии и обмен контактами по согласию.
// Подключается из server.js. Без внешних библиотек.
//
// Кто пишет: страница присылает Telegram initData, подпись проверяется открытым ключом Telegram
// (Ed25519, «third-party validation»), поэтому токен бота на сервере не нужен.
// Телефоны и Telegram ID никогда не попадают в /ish/list: контакт получает только вторая сторона
// и только после согласия мастера.
// Сообщения в бот: сервер кладёт текст в очередь и сообщает Make только случайный номер, Make сам
// забирает текст по /ish/out?id=… и отправляет его от @kasbpro_uz_bot. Подделать сообщение через вебхук нельзя.
'use strict';
const fs = require('fs');
const crypto = require('crypto');

const FILE = process.env.ISH_FILE || '/var/tmp/kp-ish.json';
const HOOK = process.env.ISH_HOOK || 'https://hook.eu1.make.com/pnivxr9kl2j73vh4osmsl842glygj5fv'; // Make 9343108
const BOT_ID = '9221781352';
const TG_KEY = process.env.ISH_TG_KEY || 'e7bf03a2fa4602af4580703d88dda5bb59f32ed8b02a56c187fe7d34caed242d';
const ADMIN = process.env.ISH_ADMIN || '283846387';
const PAGE = 'https://kasbpro.uz/ish/';
// Пауза (22.12.2026, решение Раиля): до консультации с юристом о персональных данных ничего не принимаем и не храним.
// При запуске на паузе файл данных и его копия удаляются. Включить обратно: false и вернуть страницы (см. README).
const PAUSED = process.env.ISH_PAUSED ? process.env.ISH_PAUSED !== '0' : true;
// Бета: анкеты мастеров видит только Раиль, посторонним сервер их не отдаёт. Открыть всем: false здесь и BETA=false в ish/app.js.
const BETA = process.env.ISH_BETA ? process.env.ISH_BETA !== '0' : true;
const DAY = 864e5;
const WORKER_DAYS = 60, JOB_DAYS = 30, REQ_DAYS = 3;

const PROF = { // те же коды, что в ish/app.js
  elektrik: ['Электрик', 'Elektrik'], santehnik: ['Сантехник', 'Santexnik'], svarshik: ['Сварщик', 'Payvandchi'],
  kafel: ['Кафельщик', 'Kafelchi'], mebel: ['Мебельщик', 'Mebelchi'], holod: ['Мастер по кондиционерам', 'Konditsioner ustasi'],
  slabotochnik: ['Слаботочник', 'Slabotochnik'], videonablyudenie: ['Видеонаблюдение', 'Videokuzatuv'], optik: ['Монтажник оптики', 'Optika montajchisi'],
  sadovnik: ['Садовник', "Bog'bon"], medsestra: ['Медсестра / сиделка', 'Hamshira / parvarishchi'], avtoelektrik: ['Автоэлектрик', 'Avtoelektrik'],
  avtomexanik: ['Автомеханик', 'Avtomexanik'], povar: ['Повар', 'Oshpaz'], konditer: ['Кондитер', 'Qandolatchi'], qassob: ['Обвальщик мяса', 'Qassob'],
  modeler: ['Швея / модельер', 'Tikuvchi / modelyer'], telefon: ['Ремонт телефонов', 'Telefon ustasi'], bank: ['Банковский кассир', 'Bank kassiri'],
  buhgalter: ['Бухгалтер', 'Buxgalter'], oqituvchi: ['Учитель начальных классов', "Boshlang'ich sinf o'qituvchisi"],
};
const LEVELS = { medsestra: 1, bank: 1, buhgalter: 1 }; // уровни, а не разряды
const REGION = { tosh: ['Ташкент', 'Toshkent'], toshv: ['Ташкентская обл.', 'Toshkent viloyati'], and: ['Андижан', 'Andijon'], bux: ['Бухара', 'Buxoro'], far: ['Фергана', "Farg'ona"], jiz: ['Джизак', 'Jizzax'], nam: ['Наманган', 'Namangan'], nav: ['Навои', 'Navoiy'], qash: ['Кашкадарья', 'Qashqadaryo'], qor: ['Каракалпакстан', "Qoraqalpog'iston"], sam: ['Самарканд', 'Samarqand'], sir: ['Сырдарья', 'Sirdaryo'], sur: ['Сурхандарья', 'Surxondaryo'], xor: ['Хорезм', 'Xorazm'] };
const DISTRICT = ['bek', 'chil', 'mirob', 'mirz', 'olm', 'ser', 'shay', 'uch', 'yak', 'yan', 'yash', 'yangi'];
const EXP = ['0', '1', '3', '5'];

let db = { workers: {}, jobs: {}, reqs: {}, out: {}, hidden: {} }, dirty = false, saved = 0;
function load(f) { const x = JSON.parse(fs.readFileSync(f, 'utf8')); if (!x.workers) throw new Error('bad'); return x; }
if (PAUSED) { for (const f of [FILE, FILE + '.bak', FILE + '.tmp']) try { fs.unlinkSync(f); } catch (e) {} }
else try { db = Object.assign(db, load(FILE)); } catch (e) { try { db = Object.assign(db, load(FILE + '.bak')); } catch (e2) {} }
function save(force) {
  if (PAUSED) return;
  if (!dirty && !force) return;
  try {
    const s = JSON.stringify(db);
    fs.writeFileSync(FILE + '.tmp', s, { mode: 0o600 }); fs.renameSync(FILE + '.tmp', FILE);
    if (Date.now() - saved > DAY / 2) { fs.writeFileSync(FILE + '.bak', s, { mode: 0o600 }); saved = Date.now(); }
    dirty = false;
  } catch (e) { console.error('ish save', e.message); }
}

const newId = (n = 5) => { let s = ''; const a = 'abcdefghjkmnpqrstuvwxyz23456789'; for (const b of crypto.randomBytes(n)) s += a[b % a.length]; return s; };
const freeId = o => { let i; do i = newId(6); while (o[i]); return i; };
const line = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const para = (v, n) => String(v == null ? '' : v).replace(/\r/g, '').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
const phone = v => { let d = String(v || '').replace(/\D/g, ''); if (d.length === 9) d = '998' + d; return /^998\d{9}$/.test(d) ? '+' + d : ''; };
// в открытом тексте не должно быть телефонов, ссылок и @имён: контакт только по согласию
// (суммы вроде «5 000 000» или «3000000-5000000» телефоном не считаются)
const noMoney = t => t.replace(/\b\d{1,3}(?:[ .]\d{3})*[ .]000\b/g, ' сум ').replace(/\b\d+0{5}\b/g, ' сум ');
const hasContact = t => /(\d[\s().-]*){9,}/.test(noMoney(t)) || /@[a-z0-9_]{4,}/i.test(t) || /(https?:|www\.|t\.me|\b[a-z0-9-]+\.(uz|ru|com|me|org|net)\b)/i.test(t);

// ---------- Telegram ----------
const pub = crypto.createPublicKey({ key: Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), Buffer.from(TG_KEY, 'hex')]), format: 'der', type: 'spki' });
function auth(init) {
  try {
    if (typeof init !== 'string' || init.length > 4096) return null;
    const p = new URLSearchParams(init), sig = p.get('signature'); if (!sig) return null;
    const at = +p.get('auth_date') * 1000; if (!(at > Date.now() - DAY) || at > Date.now() + 3e5) return null;
    const lines = []; p.forEach((v, k) => { if (k !== 'hash' && k !== 'signature') lines.push(k + '=' + v); });
    if (!crypto.verify(null, Buffer.from(BOT_ID + ':WebAppData\n' + lines.sort().join('\n')), pub, Buffer.from(sig, 'base64url'))) return null;
    const u = JSON.parse(p.get('user') || 'null'); if (!u || !Number.isSafeInteger(u.id)) return null;
    return { id: String(u.id), user: /^\w{4,32}$/.test(u.username || '') ? u.username : '' };
  } catch (e) { return null; }
}

// ---------- сообщения в бот ----------
function ping(id) {
  try {
    const b = JSON.stringify({ id }), m = require(HOOK.startsWith('https') ? 'https' : 'http');
    const r = m.request(HOOK, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(b) }, timeout: 15000 }, x => x.resume());
    r.on('error', () => {}); r.on('timeout', () => r.destroy()); r.end(b);
  } catch (e) {}
}
function say(chat, text, btn, path) {
  const id = crypto.randomBytes(16).toString('hex');
  db.out[id] = { chat: String(chat), text: text.slice(0, 3500), markup: JSON.stringify({ inline_keyboard: [[{ text: btn, web_app: { url: PAGE + (path || '') } }]] }), at: Date.now(), n: 1 };
  dirty = true; save(); ping(id);
}
const L = (x, ru, uz) => x && x.lang === 'uz' ? uz : ru;
const pName = (p, lang) => PROF[p][lang === 'uz' ? 1 : 0];
const place = (x, lang) => REGION[x.region][lang === 'uz' ? 1 : 0];
const examText = (w, lang) => !w.grades.length ? '' : lang === 'uz'
  ? `Kasb Pro ilovasidagi imtihon: ${w.grades.join(', ')}-${LEVELS[w.prof] ? 'daraja' : 'razryadga tayyorgarlik'}`
  : `Экзамен в приложении Kasb Pro: ${LEVELS[w.prof] ? 'уровень' : 'подготовка к разряду'} ${w.grades.join(', ')}`;
const contact = x => x.phone + (x.user ? ', @' + x.user : '');

// ---------- что видят все ----------
const live = (x, days) => !db.hidden[x.tg] && !x.off && x.at > Date.now() - days * DAY;
const pubW = w => ({ id: w.id, name: w.name, prof: w.prof, region: w.region, district: w.district, exp: w.exp, dip: w.dip, grades: w.grades, about: w.about, at: w.at });
const pubJ = j => ({ id: j.id, name: j.name, prof: j.prof, region: j.region, district: j.district, kind: j.kind, pay: j.pay, text: j.text, at: j.at });
function list() {
  const by = (a, b) => b.at - a.at;
  return { workers: Object.values(db.workers).filter(w => live(w, WORKER_DAYS)).sort(by).slice(0, 500).map(pubW), jobs: Object.values(db.jobs).filter(j => live(j, JOB_DAYS)).sort(by).slice(0, 500).map(pubJ) };
}
const openList = () => BETA ? { workers: [], jobs: list().jobs } : list();
const jobById = id => Object.prototype.hasOwnProperty.call(db.jobs, String(id)) ? db.jobs[id] : null;
const reqById = id => Object.prototype.hasOwnProperty.call(db.reqs, String(id)) ? db.reqs[id] : null;
const workerById = id => Object.values(db.workers).find(w => w.id === id);

function mine(u) {
  const w = db.workers[u.id], reqs = Object.values(db.reqs).sort((a, b) => b.at - a.at);
  return {
    ok: 1, admin: u.id === ADMIN ? 1 : undefined, all: u.id === ADMIN ? list().workers : undefined,
    worker: w ? Object.assign(pubW(w), { phone: w.phone, notify: w.notify, live: live(w, WORKER_DAYS) }) : null,
    jobs: Object.values(db.jobs).filter(j => j.tg === u.id && !j.off).map(j => Object.assign(pubJ(j), { live: live(j, JOB_DAYS) })),
    inbox: reqs.filter(r => r.to === u.id && r.kind === 'ask').slice(0, 30).map(r => ({ id: r.id, name: r.name, text: r.text, at: r.at, st: r.st, contact: r.st === 'yes' ? contact(r) : undefined })),
    sent: reqs.filter(r => r.from === u.id && r.kind === 'ask').slice(0, 30).map(r => ({ id: r.id, name: r.toName, prof: r.prof, at: r.at, st: r.st, contact: r.st === 'yes' ? r.toContact : undefined })),
  };
}

const err = e => ({ ok: 0, err: e });
const dayCount = (o, f) => Object.values(o).filter(x => f(x) && x.at > Date.now() - DAY).length;
function base(b) { // общие поля анкеты и вакансии
  const o = { name: line(b.name, 40), prof: String(b.prof), region: String(b.region), district: '', phone: phone(b.phone), lang: b.lang === 'uz' ? 'uz' : 'ru' };
  if (!Object.prototype.hasOwnProperty.call(PROF, o.prof)) return err('prof');
  if (!Object.prototype.hasOwnProperty.call(REGION, o.region)) return err('region');
  if (o.region === 'tosh' && DISTRICT.includes(b.district)) o.district = b.district;
  if (o.name.length < 2) return err('name');
  if (hasContact(o.name)) return err('contact');
  if (!o.phone) return err('phone');
  if (b.agree !== true) return err('agree');
  return o;
}

const api = {
  me: u => mine(u),
  worker(u, b) {
    const o = base(b); if (o.err) return o;
    o.about = para(b.about, 400); if (hasContact(o.about)) return err('contact');
    o.exp = EXP.includes(String(b.exp)) ? String(b.exp) : '0'; o.dip = b.dip === true; o.notify = b.notify !== false;
    o.grades = Array.isArray(b.grades) ? [...new Set(b.grades.map(String).filter(g => /^[1-6]$/.test(g)))].sort() : [];
    const old = db.workers[u.id];
    db.workers[u.id] = Object.assign(o, { id: old ? old.id : freeId({}), tg: u.id, user: u.user, at: Date.now(), made: old ? old.made : Date.now(), seen: old ? old.seen : 0, seenDay: old ? old.seenDay : '' });
    dirty = true;
    if (!old) say(ADMIN, `🙋 Новая анкета на kasbpro.uz/ish\n\n${o.name}, ${pName(o.prof)}, ${place(o)}\n${o.about}\n\nВсего анкет: ${list().workers.length}`, 'Открыть анкету', '?w=' + db.workers[u.id].id);
    return mine(u);
  },
  workerDel(u) { // удаляем всё, что человек о себе написал
    delete db.workers[u.id];
    for (const r of Object.values(db.reqs)) if (r.to === u.id) { if (r.st === 'new') closeReq(r, 'no'); r.toContact = ''; r.toName = '—'; }
    dirty = true; return mine(u);
  },
  job(u, b) {
    if (db.hidden[u.id]) return err('limit');
    const o = base(b); if (o.err) return o;
    o.text = para(b.text, 600); o.pay = line(b.pay, 60); o.kind = b.kind === 'once' ? 'once' : 'full';
    if (o.text.length < 10) return err('text');
    if (hasContact(o.text) || (/@|https?:|t\.me/i.test(o.pay))) return err('contact');
    if (Object.values(db.jobs).filter(j => j.tg === u.id && live(j, JOB_DAYS)).length >= 5 || dayCount(db.jobs, j => j.tg === u.id) >= 5) return err('limit');
    const j = Object.assign(o, { id: freeId(db.jobs), tg: u.id, user: u.user, at: Date.now() });
    db.jobs[j.id] = j; dirty = true;
    say(ADMIN, `📋 Новая вакансия на kasbpro.uz/ish\n\n${pName(j.prof)}, ${place(j)}\n${j.text}\n${j.pay}\n\nРаботодатель: ${j.name}`, 'Открыть вакансию', '?j=' + j.id);
    // подходящим мастерам: та же профессия и область, не больше 3 вакансий в день каждому
    const today = new Date(Date.now() + 5 * 36e5).toISOString().slice(0, 10); let n = 0;
    for (const w of Object.values(db.workers)) {
      if (n >= 30) break;
      if (w.prof !== j.prof || w.region !== j.region || !w.notify || w.tg === u.id || !live(w, WORKER_DAYS)) continue;
      if (w.seenDay !== today) { w.seenDay = today; w.seen = 0; } if (w.seen >= 3) continue; w.seen++; n++;
      say(w.tg, L(w, `📋 Новая вакансия: ${pName(j.prof, 'ru')}, ${place(j, 'ru')}\n\n${j.text}${j.pay ? '\n\nОплата: ' + j.pay : ''}`, `📋 Yangi vakansiya: ${pName(j.prof, 'uz')}, ${place(j, 'uz')}\n\n${j.text}${j.pay ? '\n\nTo\'lov: ' + j.pay : ''}`), L(w, 'Посмотреть и откликнуться', "Ko'rish va javob berish"), '?j=' + j.id);
    }
    return mine(u);
  },
  jobDel(u, b) { const j = jobById(b.id); if (j && j.tg === u.id) { delete db.jobs[j.id]; dirty = true; } return mine(u); },
  ask(u, b) { // работодатель → мастер
    if (BETA && u.id !== ADMIN) return err('gone');
    if (db.hidden[u.id]) return err('limit');
    const w = workerById(String(b.id)); if (!w || !live(w, WORKER_DAYS)) return err('gone');
    if (w.tg === u.id) return err('self');
    const name = line(b.name, 40), text = para(b.text, 500), ph = phone(b.phone);
    if (name.length < 2) return err('name'); if (text.length < 10) return err('text'); if (!ph) return err('phone'); if (b.agree !== true) return err('agree');
    if (hasContact(text) || hasContact(name)) return err('contact');
    if (Object.values(db.reqs).some(r => r.kind === 'ask' && r.from === u.id && r.to === w.tg && r.st === 'new')) return err('dup');
    if (dayCount(db.reqs, r => r.from === u.id) >= 10 || dayCount(db.reqs, r => r.to === w.tg) >= 15) return err('limit');
    const r = { id: freeId(db.reqs), kind: 'ask', from: u.id, to: w.tg, toName: w.name, prof: w.prof, name, text, phone: ph, user: u.user, lang: b.lang === 'uz' ? 'uz' : 'ru', at: Date.now(), st: 'new' };
    db.reqs[r.id] = r; dirty = true;
    say(w.tg, L(w, `🤝 Вам предлагают работу\n\n${name}: ${text}\n\nВаш телефон пока не показан. Если согласны, нажмите кнопку: вы обменяетесь контактами.`, `🤝 Sizga ish taklif qilishmoqda\n\n${name}: ${text}\n\nTelefoningiz hali ko'rsatilmadi. Rozi bo'lsangiz, tugmani bosing: kontaktlar almashinadi.`), L(w, 'Ответить', 'Javob berish'), '?r=' + r.id);
    return mine(u);
  },
  answer(u, b) {
    const r = reqById(b.id); if (!r || r.to !== u.id || r.kind !== 'ask') return err('gone');
    if (r.st !== 'new') return mine(u);
    const w = db.workers[u.id]; if (!w) return err('gone');
    closeReq(r, b.yes === true ? 'yes' : 'no', w); return mine(u);
  },
  apply(u, b) { // мастер → вакансия: нажимая кнопку, он сам отдаёт свой телефон этому работодателю
    const j = jobById(b.id), w = db.workers[u.id];
    if (!w) return err('noworker'); if (db.hidden[u.id]) return err('limit');
    if (!j || !live(j, JOB_DAYS)) return err('gone'); if (j.tg === u.id) return err('self');
    if (Object.values(db.reqs).some(r => r.kind === 'apply' && r.from === u.id && r.job === j.id)) return err('dup');
    if (dayCount(db.reqs, r => r.from === u.id) >= 10) return err('limit');
    const r = { id: freeId(db.reqs), kind: 'apply', from: u.id, to: j.tg, job: j.id, at: Date.now(), st: 'yes' };
    db.reqs[r.id] = r; dirty = true;
    const f = lg => [`${w.name}, ${pName(w.prof, lg)}, ${place(w, lg)}`, examText(w, lg), w.about, (lg === 'uz' ? 'Telefon: ' : 'Телефон: ') + contact(w)].filter(Boolean).join('\n');
    say(j.tg, L(j, `🙋 Отклик на вашу вакансию «${pName(j.prof, 'ru')}»\n\n${f('ru')}\n\nKasb Pro не проверяет анкеты: спросите об опыте и попросите документы.`, `🙋 «${pName(j.prof, 'uz')}» vakansiyangizga javob\n\n${f('uz')}\n\nKasb Pro anketalarni tekshirmaydi: tajribasini so'rang va hujjatlarini ko'ring.`), L(j, 'Мои вакансии', 'Vakansiyalarim'), '?my=1');
    return mine(u);
  },
  report(u, b) {
    const x = b.kind === 'w' ? workerById(String(b.id)) : jobById(b.id); if (!x) return err('gone');
    const k = 'c' + u.id, t = Date.now(); x.rep = x.rep || {}; if (x.rep[k]) return { ok: 1 };
    if (dayCount(db.reqs, r => r.from === u.id && r.kind === 'rep') >= 5) return err('limit');
    db.reqs[freeId(db.reqs)] = { kind: 'rep', from: u.id, to: '', at: t, st: 'yes' }; x.rep[k] = t; dirty = true;
    say(ADMIN, `⚠️ Жалоба на ${b.kind === 'w' ? 'анкету' : 'вакансию'}: ${x.name}\n${x.about || x.text || ''}\n\nПричина: ${para(b.text, 300) || 'не указана'}`, 'Открыть и решить', (b.kind === 'w' ? '?w=' : '?j=') + x.id);
    return { ok: 1 };
  },
  hide(u, b) { // только Раиль: убрать человека со страницы целиком (анкету и вакансии)
    if (u.id !== ADMIN) return err('auth');
    const x = b.kind === 'w' ? workerById(String(b.id)) : jobById(b.id); if (!x) return err('gone');
    db.hidden[x.tg] = Date.now(); dirty = true; return mine(u);
  },
};
function closeReq(r, st, w) {
  r.st = st; dirty = true; const pn = pName(r.prof, r.lang);
  if (st === 'yes') {
    r.toContact = contact(w);
    say(r.from, L(r, `✅ ${w.name} (${pn}) согласен(на) на разговор.\n\nТелефон: ${contact(w)}\n${examText(w, 'ru')}\n\nKasb Pro не проверяет анкеты: спросите об опыте и попросите документы.`, `✅ ${w.name} (${pn}) suhbatga rozi.\n\nTelefon: ${contact(w)}\n${examText(w, 'uz')}\n\nKasb Pro anketalarni tekshirmaydi: tajribasini so'rang va hujjatlarini ko'ring.`), L(r, 'Мои запросы', "So'rovlarim"), '?my=1');
    say(w.tg, L(w, `✅ Контакт работодателя\n\n${r.name}: ${contact(r)}\n\nНикогда не платите за трудоустройство заранее.`, `✅ Ish beruvchi kontakti\n\n${r.name}: ${contact(r)}\n\nIshga joylashish uchun hech qachon oldindan pul to'lamang.`), L(w, 'Мои предложения', 'Takliflarim'), '?my=1');
  } else say(r.from, L(r, `${r.toName} (${pn}) сейчас не может взяться. Посмотрите других мастеров или оставьте вакансию.`, `${r.toName} (${pn}) hozir ololmaydi. Boshqa ustalarni ko'ring yoki vakansiya qoldiring.`), L(r, 'Другие мастера', 'Boshqa ustalar'), '?p=' + r.prof);
}

// ---------- уборка: раз в минуту ----------
let lastTouch = Date.now();
function sweep() {
  const t = Date.now();
  for (const id in db.out) { const o = db.out[id];
    if (t - o.at > DAY || (o.got && t - o.got > 36e5)) { delete db.out[id]; dirty = true; }
    else if (!o.got && o.n < 6 && t - o.at > o.n * 12e4) { o.n++; ping(id); } }
  for (const w of Object.values(db.workers)) {
    const age = t - w.at;
    if (age > WORKER_DAYS * DAY && !w.told) { w.told = t; dirty = true; if (!db.hidden[w.tg]) say(w.tg, L(w, 'Ваша анкета на kasbpro.uz/ish скрыта: прошло 60 дней. Ещё ищете работу? Откройте и сохраните анкету снова.', "kasbpro.uz/ish dagi anketangiz yashirildi: 60 kun o'tdi. Hali ish qidiryapsizmi? Oching va anketani qayta saqlang."), L(w, 'Открыть анкету', 'Anketani ochish'), '?my=1'); }
    if (age > (WORKER_DAYS + 60) * DAY) { delete db.workers[w.tg]; dirty = true; }
  }
  for (const id in db.jobs) if (t - db.jobs[id].at > (JOB_DAYS + 30) * DAY) { delete db.jobs[id]; dirty = true; }
  for (const id in db.reqs) { const r = db.reqs[id];
    if (r.kind === 'ask' && r.st === 'new' && t - r.at > REQ_DAYS * DAY) closeReq(r, 'late');
    if (t - r.at > 90 * DAY) { delete db.reqs[id]; dirty = true; } }
  if (t - lastTouch > DAY) { lastTouch = t; saved = 0; save(true); } // файл в /var/tmp обновляем каждый день, чтобы система его не удалила как старый
  save();
}
setInterval(sweep, +process.env.ISH_SWEEP_MS || 60000);
process.on('SIGTERM', () => save());

// ---------- HTTP ----------
const hits = new Map(); setInterval(() => hits.clear(), 60000);
function handle(req, res, u, ip) {
  if (!u.pathname.startsWith('/ish/')) return false;
  const cmd = u.pathname.slice(5), o = req.headers.origin;
  const send = (code, x) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(o || '') && process.env.ISH_DEV ? o : 'https://kasbpro.uz', Vary: 'Origin' }); res.end(JSON.stringify(x)); };
  if (cmd === 'out') { const m = db.out[String(u.searchParams.get('id'))]; if (!m || !/^[0-9a-f]{32}$/.test(u.searchParams.get('id'))) { send(404, {}); return true; } if (!m.got) { m.got = Date.now(); dirty = true; } send(200, { chat: m.chat, text: m.text, markup: m.markup }); return true; }
  if (PAUSED) { send(200, cmd === 'list' && req.method === 'GET' ? { workers: [], jobs: [] } : err('paused')); return true; }
  const c = (hits.get(ip) || 0) + 1; hits.set(ip, c); if (c > 90) { send(429, err('limit')); return true; }
  if (cmd === 'list' && req.method === 'GET') { send(200, openList()); return true; }
  if (req.method !== 'POST' || !Object.prototype.hasOwnProperty.call(api, cmd)) { send(404, err('gone')); return true; }
  let size = 0; const parts = [];
  req.on('data', d => { size += d.length; if (size > 16384) { req.destroy(); return; } parts.push(d); });
  req.on('end', () => {
    let b; try { b = JSON.parse(Buffer.concat(parts).toString('utf8')); } catch (e) { b = null; }
    if (!b || typeof b !== 'object') { send(400, err('bad')); return; }
    const who = auth(b.init); if (!who) { send(401, err('auth')); return; }
    try { const r = api[cmd](who, b); save(); send(200, r); } catch (e) { console.error('ish', cmd, e); send(500, err('bad')); }
  });
  return true;
}
module.exports = { handle, paused: PAUSED, stats: () => { const l = list(); return { workers: l.workers.length, jobs: l.jobs.length, deals: Object.values(db.reqs).filter(r => r.st === 'yes' && r.kind !== 'rep').length }; } };
