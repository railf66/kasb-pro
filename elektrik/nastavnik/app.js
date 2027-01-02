// Зовёт виртуального наставника после сданного экзамена уровня и с главного экрана. Одинаков для всех профессий, своё лежит в CFG.
// Сам урок и экзамен не меняет: берёт готовый результат (S.ex, grades). Если файлы не загрузились, приложение работает как раньше.
// Тяжёлое (nastavnik.js, лицо, записи голоса) качается, только когда до него дошло дело. После правок поднимать ?v= в index.html профессии.
(function(){
if(typeof examRes!=='function'||typeof home!=='function'||typeof grades==='undefined')return;
const CFG={"prefix": "ep", "t": {"ru": {"call": "Позвать мастера", "h": "Подарки от Нурали-уста", "p": "Виртуальный мастер поздравит вас. Выберите уровень, который вы уже прошли.", "g": ["открытка", "резюме", "резюме и собеседование", "резюме и ситуации на работе", "полное резюме и плакат"], "lastNo": "резюме", "way": "Плакат «Мой путь» откроется, когда сдадите все пять экзаменов.", "wait": "Загружаю…", "bad": "Не загрузилось. Нажмите ещё раз"}, "uz": {"call": "Ustani chaqirish", "h": "Nurali ustadan sovg'alar", "p": "Virtual usta sizni tabriklaydi. O'zingiz tugatgan darajani tanlang.", "g": ["otkritka", "rezyume", "rezyume va ish suhbati", "rezyume va ishdagi vaziyatlar", "to'liq rezyume va plakat"], "lastNo": "rezyume", "way": "Beshala imtihonni topshirsangiz, «Mening yo'lim» plakati ochiladi.", "wait": "Yuklanyapti…", "bad": "Yuklanmadi. Yana bir marta bosing"}}};
const me=document.currentScript,BASE=me.src.replace(/[^/]*$/,''),V=(me.src.match(/[?&]v=([\w.-]+)/)||[])[1]||'1';
const T=CFG.t,ALL=GRADE_NUM.map((_,i)=>i),nm=(i,l)=>typeof gname==='function'?gname(i,l):UI[l].lv[i];
let got=null;
function load(){return got||(got=new Promise((ok,no)=>{
  if(window.Mentor&&window.NAST_DATA&&NAST_DATA.files){ok();return} // превью: всё уже на странице
  const c=document.createElement('link');c.rel='stylesheet';c.href=BASE+'nastavnik.css?v='+V;
  const s=document.createElement('script');s.src=BASE+'nastavnik.js?v='+V;
  let n=2;const one=()=>{if(--n)return;if(!window.Mentor||!window.NAST_DATA){no(Error('nastavnik'));return}window.NAST_DATA.base=BASE;window.NAST_DATA.v=V;ok()};
  c.onload=s.onload=one;c.onerror=s.onerror=()=>no(Error('nastavnik'));document.head.append(c,s)}).catch(e=>{got=null;throw e}))}
// свидетельство за уровень g: те же данные, что у кнопки «Получить свидетельство», род по выбору ученика
const upTo=g=>ALL.filter(i=>i<=g&&(i===g||grades.has(i))); // сданные уровни не выше этого
function cert(g,man){let x=null;const K=window.KasbCert,real=K.open,keep=grades;
  try{K.open=o=>{x=o};grades=new Set(upTo(g));openCert()}finally{K.open=real;grades=keep}
  const n=x.grade,pr=x.prof,did=x.did||{ru:`прошёл(ла) сокращённый курс подготовки ${n==='2'?'ко':'к'} ${n}-му разряду по профессии «${pr.ru}»`,uz:`«${pr.uz}» kasbi bo'yicha ${n}-razryadga tayyorlov qisqartirilgan kursini o'tdi`};
  x.did={...did,ru:did.ru.replace('прошёл(ла)',man?'прошёл':'прошла')};
  if(x.shareText)x.shareText={...x.shareText,ru:x.shareText.ru.replace('прошёл(ла)',man?'прошёл':'прошла')};
  x.lang=lang==='uz'?'uz':'ru';return x}
function meet(g){if(!window.KasbCert||Mentor.isOpen())return;
  const names=l=>ALL.map(i=>nm(i,l)),nx=ALL.slice(g+1).map(i=>byLv(i)[0])[0];
  try{Mentor.open({lang,g,num:GRADE_NUM[g],have:upTo(g),nums:[LESSONS.length,GRADE_NUM.length,LESSONS.reduce((n,x)=>n+x.quiz.length,0)+ALL.reduce((n,i)=>n+(window.KASB_EXN||examN)(i),0)],nameKey:CFG.prefix+'_certname',level:{ru:nm(g,'ru'),uz:nm(g,'uz')},levels:{ru:names('ru'),uz:names('uz')},
    preview:!!window.NAST_PREVIEW,cert:(n,man)=>KasbCert.draw(cert(g,man),n),openCert:(n,man)=>KasbCert.open(cert(g,man)),
    next:!nx||isPaid(nx)?null:()=>{S.tab=0;go('home');const e=document.querySelector(`[data-id="${nx.id}"]`);if(e)e.scrollIntoView({block:'center'})},
    onLang(l){lang=l;store.set('lang',l);document.documentElement.lang=l;render()}})}
  catch(e){const m=document.querySelector('.mn');if(m)m.remove();document.body.style.overflow='';document.body.classList.remove('mn-on')}}
// звук браузер разрешает только после нажатия, поэтому «будим» его прямо в обработчике
function call(b,g){if(window.Mentor&&window.NAST_DATA&&NAST_DATA.base)Mentor.unlock();const t=b.textContent;b.disabled=true;b.textContent=T[lang].wait;
  load().then(()=>{b.disabled=false;b.textContent=t;Mentor.unlock();meet(g)},()=>{b.disabled=false;b.textContent=T[lang].bad})}
const mk=(t,cls,g)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=t;b.onclick=()=>call(b,g);return b};
addEventListener('click',()=>{if((S.screen==='exam'||S.screen==='examRes')&&window.Mentor&&window.NAST_DATA&&NAST_DATA.base)Mentor.unlock()},true);

const exam0=exam;exam=function(){exam0();const E=S.ex;if(E&&E.qi>=E.qs.length-3)load().then(()=>{if(!E.face){E.face=true;if(!NAST_DATA.files)new Image().src=BASE+'face.'+(lang==='uz'?'uz':'ru')+'.webp?v='+V}},()=>{})};
const res0=examRes;examRes=function(){res0();const E=S.ex;if(!E||(E.pass===undefined?E.score<needEx(E.qs.length):!E.pass))return; // у строгого экзамена порог свой: E.pass
  const c=document.querySelector('#cert');if(c){c.before(mk(T[lang].call,'btn',E.g));c.classList.add('ghost')}
  if(E.met)return;E.met=true;const t0=Date.now();
  load().then(()=>setTimeout(()=>{if(S.screen==='examRes'&&S.ex===E&&Date.now()-t0<9000&&!document.querySelector('.kc-bg,.kq,#kp-fb,#kp-add'))meet(E.g)},Math.max(0,1300-(Date.now()-t0))),()=>{})};
// кто сдал уровни раньше, открывает подарки с главного экрана
const home0=home;home=function(){home0();if(!grades.size)store.set('waydate','');const card=S.tab===0&&document.querySelector('.lvcard');const have=ALL.filter(g=>grades.has(g));if(!card||!have.length)return;
  const t=T[lang],d=document.createElement('div');d.className='card';d.id='nast';const h=document.createElement('h3'),p=document.createElement('p');h.textContent=t.h;p.textContent=t.p;d.append(h,p);
  const full=have.length===ALL.length,last=ALL.length-1;
  have.forEach(g=>{const b=mk(nm(g,lang)+': '+(g===last&&!full?t.lastNo:t.g[g]),'btn ghost',g);b.style.marginTop='8px';d.append(b)});if(have.includes(last)&&!full){const w=document.createElement('p');w.style.marginTop='10px';w.textContent=t.way;d.append(w)}card.after(d)};
window.NAST_MEET=g=>load().then(()=>meet(g));
if(S.screen==='home'&&grades.size)render();
})();
