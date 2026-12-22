/* Kasb Pro: окно «Частые вопросы» (работа и учёба после курса). Тексты в faq/data.js.
   Подключение: <script src="../faq/data.js?v=…" defer></script><script src="../faq/faq.js?v=…" defer></script>
   KasbFAQ.button(app, lang) → HTML кнопки ('' если для приложения нет ответов); нажатие обрабатывается здесь.
   KasbFAQ.open(app, lang) → открыть окно. */
(function(){
const T={
 ru:{t:'Частые вопросы',s:n=>`${n} ${n%10===1&&n%100!==11?'ответ':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'ответа':'ответов'}: где искать работу, сколько просить, где учиться`,back:'‹ Назад',c:d=>`Проверено: ${d}. Законы и цены меняются, перед важным решением сверьтесь с официальным сайтом.`,
  fb:'Напишите нам',ask:'Есть вопрос, которого здесь нет?',why:'Мы собираем вопросы и добавляем ответы в этот список.',pre:'Вопрос: '},
 uz:{t:'Ko\'p so\'raladigan savollar',s:n=>`${n} ta javob: ishni qayerdan izlash, qancha so\'rash, qayerda o\'qish`,back:'‹ Orqaga',c:d=>`Tekshirilgan: ${d}. Qonun va narxlar o\'zgaradi, muhim qaror oldidan rasmiy saytda tekshiring.`,
  fb:'Bizga yozing',ask:'Bu yerda yo\'q savolingiz bormi?',why:'Savollarni yig\'ib, javoblarini shu ro\'yxatga qo\'shamiz.',pre:'Savol: '}};
const L=l=>l==='uz'?'uz':'ru';
const tr=(o,l)=>typeof o==='string'?o:o[l];
const D=()=>window.KASB_FAQ||{common:{},apps:{}};
const items=app=>(D().apps[app]||[]).map(x=>typeof x==='string'?D().common[x]:x).filter(Boolean);
function css(){if(document.getElementById('kq-css'))return;const s=document.createElement('style');s.id='kq-css';s.textContent=`
.kq-btn{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;font:inherit;color:var(--fg,#14202b);background:var(--surface,#fff);border:1px solid var(--line,#d5dbe2);border-radius:14px;padding:14px 16px;cursor:pointer}
.kq-btn .kq-i{font-size:24px;flex:none}.kq-btn .kq-x{flex:1;min-width:0}.kq-btn b{display:block;font-size:16px}.kq-btn .kq-x span{display:block;font-size:13px;color:var(--muted,#5b6876)}.kq-btn .kq-g{font-size:22px;color:var(--muted,#5b6876)}
body.kq-on #kp-tg,body.kq-on #kp-fb-btn{display:none!important}
.kq{position:fixed;inset:0;z-index:9990;overflow:auto;background:var(--bg,#eef1f4);color:var(--fg,#14202b);font:16px/1.5 var(--body,system-ui,sans-serif);-webkit-overflow-scrolling:touch}
.kq-h{background:var(--navy,#123047);color:var(--navy-fg,#fff);padding:14px 16px 18px}.kq-h>div,.kq-m{max-width:480px;margin:0 auto}
.kq-h button{background:none;border:0;color:inherit;font:inherit;font-size:15px;min-height:44px;padding:0;cursor:pointer}.kq-h h2{margin:2px 0 0;font-size:21px;line-height:1.25}
.kq-m{padding:16px 16px 48px;display:flex;flex-direction:column;gap:10px;box-sizing:border-box}
.kq details{background:var(--surface,#fff);border:1px solid var(--line,#d5dbe2);border-radius:14px}
.kq summary{list-style:none;cursor:pointer;padding:14px 16px;font-weight:600;display:flex;gap:12px;justify-content:space-between;align-items:center}.kq summary::-webkit-details-marker{display:none}
.kq summary::after{content:"+";font-size:22px;line-height:1;color:var(--muted,#5b6876);flex:none}.kq details[open] summary::after{content:"–"}
.kq .a{padding:0 16px 14px;font-size:15px}.kq .a p{margin:0 0 10px}.kq .a ul{margin:0 0 10px;padding-left:20px}.kq .a li{margin-bottom:6px}
.kq .l{display:flex;flex-wrap:wrap;gap:8px}.kq .l a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:10px;border:1px solid var(--line,#d5dbe2);color:inherit;font-size:14px;font-weight:600;text-decoration:none}
.kq .n{font-size:13px;color:var(--muted,#5b6876);margin:6px 0 0}.kq .q{background:var(--surface,#fff);border:2px solid var(--accent,#f2a516);border-radius:14px;padding:16px;margin-top:8px}.kq .q p{margin:4px 0 12px;font-size:14px;color:var(--muted,#5b6876)}.kq .f{width:100%;min-height:48px;border:0;border-radius:12px;background:var(--accent,#f2a516);color:var(--accent-ink,#2a1c00);font:inherit;font-weight:600;cursor:pointer}
.kq :focus-visible,.kq-btn:focus-visible{outline:3px solid var(--accent,#f2a516);outline-offset:2px}`;document.head.appendChild(s)}
function body(ps){let h='',ul=false;ps.forEach(p=>{const li=p.startsWith('• ');if(li&&!ul)h+='<ul>';if(!li&&ul)h+='</ul>';ul=li;h+=li?`<li>${p.slice(2)}</li>`:`<p>${p}</p>`});return h+(ul?'</ul>':'')}
function html(app,lang){const l=L(lang),t=T[l];
 return items(app).map(x=>`<details><summary>${tr(x.q,l)}</summary><div class="a">${body(x.a[l])}${x.links?`<div class="l">${x.links.map(k=>`<a href="${k[1]}" target="_blank" rel="noopener">${tr(k[0],l)}</a>`).join('')}</div>`:''}</div></details>`).join('')
  +`<div class="q"><b>${t.ask}</b><p>${t.why}</p><button class="f" type="button">💬 ${t.fb}</button></div><p class="n">${t.c(D().checked[l])}</p>`}
function button(app,lang){css();const n=items(app).length;if(!n)return '';const t=T[L(lang)];
 return `<button class="kq-btn" type="button" data-kq="${app}" data-kql="${L(lang)}"><span class="kq-i" aria-hidden="true">🧭</span><span class="kq-x"><b>${t.t}</b><span>${t.s(n)}</span></span><span class="kq-g" aria-hidden="true">›</span></button>`}
let shut=null;
function open(app,lang){css();if(shut)shut();const l=L(lang),t=T[l],w=document.createElement('div'),from=document.activeElement;w.className='kq';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label',t.t);
 w.innerHTML=`<div class="kq-h"><div><button type="button">${t.back}</button><h2>${t.t}</h2></div></div><div class="kq-m">${html(app,l)}</div>`;
 const bb=window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.initData&&window.Telegram.WebApp.BackButton;
 const key=e=>{if(e.key==='Escape')close()};
 const over=document.body.style.overflow;
 function close(){shut=null;w.remove();document.body.style.overflow=over;document.body.classList.remove('kq-on');document.removeEventListener('keydown',key);if(bb){bb.offClick(close);bb.hide()}if(from&&from.focus)from.focus()}
 shut=close;
 document.body.appendChild(w);document.body.style.overflow='hidden';document.body.classList.add('kq-on');document.addEventListener('keydown',key);if(bb){bb.onClick(close);bb.show()}
 const b=w.querySelector('.kq-h button');b.onclick=close;b.focus();
 const f=w.querySelector('.f');if(f)f.onclick=()=>{if(!window.KasbFeedback)return;try{if(!sessionStorage.getItem('kp_fb_draft'))sessionStorage.setItem('kp_fb_draft',t.pre)}catch(e){}close();window.KasbFeedback()}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kq]');if(b)open(b.dataset.kq,b.dataset.kql)});
window.KasbFAQ={button,open,html};
})();
