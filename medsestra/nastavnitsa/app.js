// Медсестра Pro: зовёт виртуальную наставницу после сданного экзамена уровня и с главного экрана.
// Сам урок и экзамен не меняет: берёт готовый результат (S.ex, grades). Если файлы не загрузились, приложение работает как раньше.
// Тяжёлое (nastavnitsa.js, лицо, записи голоса) качается, только когда до неё дошло дело. После правок поднимать ?v= в medsestra/index.html.
(function(){
if(typeof examRes!=='function'||typeof home!=='function'||typeof grades==='undefined')return;
const me=document.currentScript.src,BASE=me.replace(/[^/]*$/,''),V=(me.match(/[?&]v=([\w.-]+)/)||[])[1]||'1';
const T={ru:{call:'Позвать наставницу',h:'Подарки от Шифо-опы',p:'Виртуальная наставница поздравит вас. Выберите уровень, который вы уже прошли.',g:['1 уровень: открытка','2 уровень: резюме','3 уровень: полное резюме, собеседование, плакат'],g3:'3 уровень: резюме и собеседование',way:'Плакат «Мой путь» откроется, когда сдадите все три уровня.',wait:'Загружаю…',bad:'Не загрузилось. Нажмите ещё раз'},
 uz:{call:'Ustozni chaqirish',h:'Shifo opadan sovg\'alar',p:'Virtual ustoz sizni tabriklaydi. O\'zingiz tugatgan darajani tanlang.',g:['1-daraja: otkritka','2-daraja: rezyume','3-daraja: to\'liq rezyume, suhbatga tayyorgarlik, plakat'],g3:'3-daraja: rezyume va suhbatga tayyorgarlik',way:'Uchala daraja imtihonini topshirsangiz, «Mening yo\'lim» plakati ochiladi.',wait:'Yuklanyapti…',bad:'Yuklanmadi. Yana bir marta bosing'}};
let got=null;
function load(){return got||(got=new Promise((ok,no)=>{
  const c=document.createElement('link');c.rel='stylesheet';c.href=BASE+'nastavnitsa.css?v='+V;
  const s=document.createElement('script');s.src=BASE+'nastavnitsa.js?v='+V;
  let n=2;const one=()=>{if(--n)return;if(!window.Mentor||!window.NAST_DATA){no(Error('nastavnitsa'));return}window.NAST_DATA.base=BASE;window.NAST_DATA.v=V;ok()};
  c.onload=s.onload=one;c.onerror=s.onerror=()=>no(Error('nastavnitsa'));document.head.append(c,s)}).catch(e=>{got=null;throw e}))}
// свидетельство за уровень g: те же данные, что у кнопки «Получить свидетельство», род по выбору ученицы
const upTo=g=>[0,1,2].filter(i=>i<=g&&(i===g||grades.has(i))); // сданные уровни не выше этого
function cert(g,man){let x=null;const K=window.KasbCert,real=K.open,keep=grades;
  try{K.open=o=>{x=o};grades=new Set(upTo(g));openCert()}finally{K.open=real;grades=keep}
  const sub=s=>s.replace('прошёл(ла)',man?'прошёл':'прошла');
  if(x.did)x.did.ru=sub(x.did.ru);if(x.shareText)x.shareText.ru=sub(x.shareText.ru);
  if(man){for(const k of['did','shareText'])if(x[k])x[k].ru=x[k].ru.replace('Младшая медсестра','Младший медбрат');if(x.note)x.note.ru=x.note.ru.replace('Работать медсестрой','Работать медбратом')}
  // № 0342-17: действует ли сейчас, не подтверждено, в свидетельстве его не называем. № 0317-15 действует
  x.sources={ru:x.sources.ru.filter(s=>!/0342/.test(s)),uz:x.sources.uz.filter(s=>!/0342/.test(s))};
  x.lang=lang==='uz'?'uz':'ru';return x}
function meet(g){if(!window.KasbCert||Mentor.isOpen())return;
  const names=l=>GRADE_NUM.map((_,i)=>gname(i,l)),next=byLv(2)[0];
  try{Mentor.open({lang,g,have:upTo(g),nums:[LESSONS.length,GRADE_NUM.length,LESSONS.reduce((n,x)=>n+x.quiz.length,0)+GRADE_NUM.reduce((n,_,i)=>n+examN(i),0)],nameKey:'ms_certname',level:{ru:gname(g,'ru'),uz:gname(g,'uz')},levels:{ru:names('ru'),uz:names('uz')},
    cert:(n,man)=>KasbCert.draw(cert(g,man),n),openCert:(n,man)=>KasbCert.open(cert(g,man)),
    next:isPaid(next)?null:()=>{S.tab=0;go('home');const e=document.querySelector(`[data-id="${next.id}"]`);if(e)e.scrollIntoView({block:'center'})},
    onLang(l){lang=l;store.set('lang',l);document.documentElement.lang=l;render()}})}
  catch(e){const m=document.querySelector('.mn');if(m)m.remove();document.body.style.overflow='';document.body.classList.remove('mn-on')}}
// звук браузер разрешает только после нажатия, поэтому «будим» его прямо в обработчике
function call(b,g){if(window.Mentor&&window.NAST_DATA&&NAST_DATA.base)Mentor.unlock();const t=b.textContent;b.disabled=true;b.textContent=T[lang].wait;
  load().then(()=>{b.disabled=false;b.textContent=t;Mentor.unlock();meet(g)},()=>{b.disabled=false;b.textContent=T[lang].bad})}
const mk=(t,cls,g)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=t;b.onclick=()=>call(b,g);return b};
addEventListener('click',()=>{if((S.screen==='exam'||S.screen==='examRes')&&window.Mentor&&window.NAST_DATA&&NAST_DATA.base)Mentor.unlock()},true);

const exam0=exam;exam=function(){exam0();const E=S.ex;if(E&&E.qi>=E.qs.length-3)load().then(()=>{if(!E.face){E.face=true;new Image().src=BASE+'face.webp?v='+V}},()=>{})};
const res0=examRes;examRes=function(){res0();const E=S.ex;if(!E||E.score<needEx(E.qs.length))return;
  const c=document.querySelector('#cert');if(c){c.before(mk(T[lang].call,'btn',E.g));c.classList.add('ghost')}
  if(E.met)return;E.met=true;const t0=Date.now();
  load().then(()=>setTimeout(()=>{if(S.screen==='examRes'&&S.ex===E&&Date.now()-t0<9000&&!document.querySelector('.kc-bg,.kq,#kp-fb,#kp-add'))meet(E.g)},Math.max(0,1300-(Date.now()-t0))),()=>{})};
// кто сдал уровни раньше, открывает подарки с главного экрана
const home0=home;home=function(){home0();if(!grades.size)store.set('waydate',null);const card=S.tab===0&&document.querySelector('.lvcard');const have=[0,1,2].filter(g=>grades.has(g)&&g<GRADE_NUM.length);if(!card||!have.length)return;
  const t=T[lang],d=document.createElement('div');d.className='card';d.id='nast';const h=document.createElement('h3'),p=document.createElement('p');h.textContent=t.h;p.textContent=t.p;d.append(h,p);
  have.forEach(g=>{const b=mk(g===2&&have.length<3?t.g3:t.g[g],'btn ghost',g);b.style.marginTop='8px';d.append(b)});if(have.includes(2)&&have.length<3){const w=document.createElement('p');w.style.marginTop='10px';w.textContent=t.way;d.append(w)}card.after(d)};
if(S.screen==='home'&&grades.size)render();
})();
