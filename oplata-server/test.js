// Проверка приёма оплаты на придуманных запросах и придуманном ключе: node oplata-server/test.js
'use strict';
const { spawn } = require('child_process'), crypto = require('crypto'), fs = require('fs'), os = require('os'), path = require('path');
const PORT = 18095, KEY = 'pridumannyj-klyuch', SVC = '118784', U = 'http://127.0.0.1:' + PORT, ADM = 'pridumannyj-klyuch-stranicy';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kpo-'));
let proc, n = 0, bad = 0, tid = 5000, log = '';
const eq = (name, a, b) => { n++; const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) bad++; console.log((ok ? 'ok   ' : 'СБОЙ ') + name + (ok ? '' : `: ${JSON.stringify(a)} вместо ${JSON.stringify(b)}`)); };
async function up(env) {
  proc = spawn(process.execPath, [path.join(__dirname, 'server.js')], { env: Object.assign({ PATH: process.env.PATH, PORT, STATE_DIR: dir, CLICK_SERVICE_ID: SVC, CLICK_MERCHANT_ID: '777', CLICK_SECRET_KEY: KEY, ADMIN_KEY: ADM }, env) });
  proc.stdout.on('data', d => log += d); proc.stderr.on('data', d => log += d);
  for (let i = 0; i < 50; i++) { try { await fetch(U + '/'); return; } catch (e) { await new Promise(r => setTimeout(r, 60)); } } throw new Error('не запустился ' + log);
}
const down = sig => new Promise(r => { proc.on('exit', r); proc.kill(sig || 'SIGKILL'); });
const api = async (p, b, ip, h) => { const r = await fetch(U + p, { method: 'POST', headers: Object.assign({ 'Content-Type': 'text/plain', 'X-Forwarded-For': ip || '10.0.0.' + (n % 200) }, h), body: JSON.stringify(b) }); return Object.assign({ st: r.status }, await r.json()); };
const md5 = s => crypto.createHash('md5').update(s).digest('hex');
async function click(kind, o) { // как Click: форма, подпись по документации
  const p = Object.assign({ click_trans_id: String(++tid), service_id: SVC, click_paydoc_id: String(tid + 9000), merchant_trans_id: '', amount: '30000', action: kind === 'prepare' ? '0' : '1', error: '0', error_note: 'Success', sign_time: '2027-01-02 12:00:00' }, o);
  const key = p.key || KEY; delete p.key;
  if (!p.sign_string) p.sign_string = md5(p.click_trans_id + p.service_id + key + p.merchant_trans_id + (kind === 'complete' ? p.merchant_prepare_id : '') + p.amount + p.action + p.sign_time);
  for (const k in p) if (p[k] === undefined) delete p[k];
  return (await fetch(U + '/click/' + kind, { method: 'POST', body: new URLSearchParams(p) })).json();
}
const order = async app => api('/api/order', { app: app || 'santehnik' });
const DEV = i => 'telefon00000' + i;

(async () => {
  await up();
  // обычная оплата
  let o = await order(); const u = new URL(o.url);
  eq('ссылка ведёт в Click', [u.origin + u.pathname, u.searchParams.get('service_id'), u.searchParams.get('merchant_id'), u.searchParams.get('amount'), u.searchParams.get('transaction_param') === o.order], ['https://my.click.uz/services/pay', SVC, '777', '30000.00', true]);
  eq('ключа в ссылке нет', o.url.includes(KEY), false);
  eq('до оплаты доступа нет', (await api('/api/status', { order: o.order, token: o.token, dev: DEV(1) })).state, 'wait');
  const T = { click_trans_id: '4242', merchant_trans_id: o.order };
  const p1 = await click('prepare', T);
  eq('Prepare принят', [p1.error, p1.click_trans_id, p1.merchant_trans_id === o.order, p1.merchant_prepare_id > 0], [0, 4242, true, true]);
  eq('повтор Prepare даёт тот же номер', (await click('prepare', T)).merchant_prepare_id, p1.merchant_prepare_id);
  const C = Object.assign({ merchant_prepare_id: String(p1.merchant_prepare_id) }, T);
  eq('Complete с чужой подписью', (await click('complete', Object.assign({}, C, { key: 'drugoj' }))).error, -1);
  eq('Complete с другой суммой', (await click('complete', Object.assign({}, C, { amount: '1000' }))).error, -2);
  eq('Complete с чужим номером Prepare', (await click('complete', Object.assign({}, C, { merchant_prepare_id: '999' }))).error, -6);
  eq('после неверных запросов доступа нет', (await api('/api/status', { order: o.order, token: o.token, dev: DEV(1) })).state, 'wait');
  const [c1, c2, c3] = await Promise.all([click('complete', C), click('complete', C), click('complete', C)]);
  eq('три одинаковых Complete сразу: принят один', [c1.error, c2.error, c3.error].sort(), [-4, -4, 0]);
  const s1 = await api('/api/status', { order: o.order, token: o.token, dev: DEV(1) });
  eq('доступ открыт, код выдан', [s1.state, s1.app, /^KP-\w{4}-\w{4}$/.test(s1.code)], ['paid', 'santehnik', true]);
  eq('оплаченный заказ второй раз не принимается', (await click('prepare', { merchant_trans_id: o.order })).error, -4);
  eq('чужой секрет заказа не подходит', (await api('/api/status', { order: o.order, token: 'x', dev: DEV(1) })).st, 404);
  // ошибки по документации
  eq('Prepare: подпись', (await click('prepare', { merchant_trans_id: o.order, key: 'x' })).error, -1);
  let o2 = await order('bank');
  eq('Prepare: сумма', (await click('prepare', { merchant_trans_id: o2.order, amount: '29999' })).error, -2);
  eq('Prepare: сумма 30000.00 подходит', (await click('prepare', { merchant_trans_id: o2.order, amount: '30000.00' })).error, 0);
  eq('Prepare: действие', (await click('prepare', { merchant_trans_id: o2.order, action: '5' })).error, -3);
  eq('Prepare: нет заказа', (await click('prepare', { merchant_trans_id: 'K0000000' })).error, -5);
  eq('Prepare: неполный запрос', (await click('prepare', { merchant_trans_id: o2.order, sign_time: undefined, sign_string: 'x' })).error, -8);
  eq('Prepare: чужой сервис', (await click('prepare', { merchant_trans_id: o2.order, service_id: '118785' })).error, -8);
  // отмена и новая попытка по тому же заказу
  const a = await click('prepare', { merchant_trans_id: o2.order, click_trans_id: '71' }), A = { merchant_trans_id: o2.order, click_trans_id: '71', merchant_prepare_id: String(a.merchant_prepare_id) };
  eq('Click отменил платёж', (await click('complete', Object.assign({ error: '-5017' }, A))).error, -9);
  eq('отменённый платёж не оживает', (await click('complete', A)).error, -9);
  eq('после отмены доступа нет', (await api('/api/status', { order: o2.order, token: o2.token, dev: DEV(1) })).state, 'wait');
  const b1 = await click('prepare', { merchant_trans_id: o2.order, click_trans_id: '72' }), b2 = await click('prepare', { merchant_trans_id: o2.order, click_trans_id: '73' });
  eq('новая попытка проходит', (await click('complete', { merchant_trans_id: o2.order, click_trans_id: '72', merchant_prepare_id: String(b1.merchant_prepare_id) })).error, 0);
  eq('второй платёж за тот же заказ не принят', (await click('complete', { merchant_trans_id: o2.order, click_trans_id: '73', merchant_prepare_id: String(b2.merchant_prepare_id) })).error, -4);
  // коды
  eq('код на другом телефоне, маленькими буквами и без чёрточек', (await api('/api/open', { code: s1.code.toLowerCase().replace(/-/g, ' '), dev: DEV(2) })).app, 'santehnik');
  eq('третье устройство открывается', (await api('/api/open', { code: s1.code, dev: DEV(3) })).st, 200);
  eq('четвёртое устройство не открывается', (await api('/api/open', { code: s1.code, dev: DEV(6) })).error, 'devices');
  eq('прежний телефон открывается', (await api('/api/open', { code: s1.code, dev: DEV(2) })).st, 200);
  eq('придуманный код', (await api('/api/open', { code: 'KP-AAAA-AAAA', dev: DEV(1) })).error, 'code');
  let k; for (let i = 0; i < 12; i++) k = await api('/api/open', { code: 'KP-AAAA-AAA' + (i % 8 + 2), dev: DEV(1) }, '9.9.9.9');
  eq('подбор кодов останавливается', k.error, 'slow');
  const g1 = await api('/api/gift', { app: 'povar', dev: DEV(1) }), g2 = await api('/api/gift', { app: 'povar', dev: DEV(1) });
  eq('подарок: один код на телефон', [g1.st, g1.code === g2.code], [200, true]);
  eq('неизвестная профессия', (await order('kosmonavt')).error, 'app');
  // страница Раиля
  const H = { 'X-Admin-Key': ADM };
  eq('страница без ключа закрыта', (await api('/admin/list', {}, '8.8.8.8')).error, 'key');
  const l = await api('/admin/list', {}, '', H);
  eq('видны оба платежа и двойной', [l.paid, l.sum, l.pays.filter(x => x.state === 'double').length, l.gifts], [2, 60000, 1, 1]);
  eq('без ключа устройства не сбросить', (await api('/admin/free', { code: s1.code }, '8.8.8.9')).error, 'key');
  await api('/admin/free', { code: s1.code }, '', H);
  eq('после сброса новый телефон открывается', (await api('/api/open', { code: s1.code, dev: DEV(6) })).st, 200);
  eq('лимит после сброса снова работает', [(await api('/api/open', { code: s1.code, dev: DEV(1) })).st, (await api('/api/open', { code: s1.code, dev: DEV(2) })).st, (await api('/api/open', { code: s1.code, dev: DEV(3) })).error], [200, 200, 'devices']);
  await api('/admin/off', { code: s1.code, off: true }, '', H);
  eq('закрытый код не открывается', (await api('/api/open', { code: s1.code, dev: DEV(2) })).error, 'off');
  const h = await api('/admin/issue', { app: 'kafel', note: 'проверка' }, '', H);
  eq('код вручную работает', (await api('/api/open', { code: h.code, dev: DEV(1) })).app, 'kafel');
  const tr = new URL((await api('/admin/trial', { app: 'kafel' }, '', H)).url);
  eq('пробная оплата на 1000', tr.searchParams.get('amount'), '1000.00');
  eq('пробный заказ за 1000 принимается', (await click('prepare', { merchant_trans_id: tr.searchParams.get('transaction_param'), amount: '1000' })).error, 0);
  // выключили посреди работы
  const o3 = await order('optik'), p3 = await click('prepare', { merchant_trans_id: o3.order, click_trans_id: '90' });
  await down('SIGKILL'); fs.appendFileSync(path.join(dir, 'journal.jsonl'), '{"at":1,"ev":"pai'); await up();
  eq('после сбоя платёж завершается', (await click('complete', { merchant_trans_id: o3.order, click_trans_id: '90', merchant_prepare_id: String(p3.merchant_prepare_id) })).error, 0);
  eq('после сбоя оплаченный повтор узнаётся', (await click('complete', C)).error, -4);
  const l2 = await api('/admin/list', {}, '', H);
  eq('после сбоя всё на месте', [l2.paid, l2.gifts, l2.codes.find(x => x.code === s1.code).off], [3, 1, true]);
  eq('ключа нет в журналах', [fs.readFileSync(path.join(dir, 'journal.jsonl'), 'utf8').includes(KEY), log.includes(KEY)], [false, false]);
  await down(); await up({ CLICK_SECRET_KEY: '' });
  eq('без ключей оплата не начинается', (await order()).error, 'setup');
  eq('без ключей Click ничего не откроет', (await click('prepare', { merchant_trans_id: o3.order, key: '' })).error, -8);
  await down(); fs.rmSync(dir, { recursive: true });
  console.log(`\nПроверок: ${n}, сбоев: ${bad}`); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e, log); proc && proc.kill(); process.exit(1); });
