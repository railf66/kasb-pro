/* Строгий экзамен Электрик Pro. Подключается одной строкой после основного скрипта index.html, вопросы из voprosy.js.
   20 своих вопросов на разряд, варианты перемешаны, верно или нет видно только в конце, пересдача через час.
   Уже сданные экзамены не трогает: список grades только пополняется. */
(function(){
const KEEP=17,PAUSE=60*60*1000;
const TX={
ru:{sub:(k,n)=>`Нужно ${k} верных из ${n}. Результат покажем в конце.`,ans:(a,n)=>`Отвечено: ${a} из ${n}`,prev:'Назад',next:'Дальше',end:'Закончить экзамен',
 left:n=>`Без ответа: ${n}. Вернуться к ним`,fail:(k,n)=>`Нужно ${k} верных из ${n}. Повторите уроки, в которых были ошибки.`,
 wait:m=>`Пересдать можно через ${m} мин`,home:k=>`Экзамен на ${k} вопросов`,rev:'Разбор ошибок',your:'Ваш ответ',ok:'Верно',all:'Все ответы верные!',
 hid:'Верные ответы покажем, когда сдадите экзамен. Сейчас видно, в каких вопросах ошибка.'},
uz:{sub:(k,n)=>`${n} tadan ${k} ta to'g'ri javob kerak. Natija oxirida ko'rinadi.`,ans:(a,n)=>`Javob berildi: ${n} tadan ${a} ta`,prev:'Orqaga',next:'Keyingisi',end:'Imtihonni tugatish',
 left:n=>`Javobsiz: ${n} ta. Ularga qaytish`,fail:(k,n)=>`${n} tadan ${k} ta to'g'ri javob kerak. Xato bo'lgan darslarni takrorlang.`,
 wait:m=>`${m} daqiqadan keyin qayta topshirish mumkin`,home:k=>`${k} savolli imtihon`,rev:'Xatolar tahlili',your:'Javobingiz',ok:"To'g'ri",all:"Barcha javoblar to'g'ri!",
 hid:"To'g'ri javoblar imtihondan o'tganingizda ko'rinadi. Hozir qaysi savollarda xato borligi ko'rsatilgan."}};
const T=()=>TX[lang]||TX.ru;
const q=it=>{const x=EKZ[S.ex.g][it.i];return lang==='uz'?{l:x[0],q:x[4],o:x[5],e:x[6]}:{l:x[0],q:x[1],o:x[2],e:x[3]}};
const css=document.createElement('style');css.textContent='.opt.pick{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}.ekn{display:flex;gap:10px}.ekn .btn{flex:1}.ekr{border-top:1px solid var(--line);padding:12px 0;text-align:left}.ekr p{margin:0 0 6px}.ekr .badc,.ekr .okc{font-weight:700}.btn[disabled]{opacity:.55;cursor:default}';document.head.appendChild(css);
let mem={};const fails=()=>store.get('exfail',null)||mem; // mem: если браузер не даёт хранить
const leftMin=g=>{const d=(+fails()[g]||0)+PAUSE-Date.now();return d>0&&d<=PAUSE?Math.ceil(d/60000):0};
// надпись на главной: 20 вопросов вместо «два на урок»
['ru','uz'].forEach(l=>{const f=GX[l].exam;GX[l].exam=(n,k)=>f(n,EKZ[GRADE_NUM.indexOf(n)]?EKZ[GRADE_NUM.indexOf(n)].length:k)});
window.KASB_EXN=g=>EKZ[g]?EKZ[g].length:0; // для плаката «Мой путь»: сколько вопросов пройдено
let tick;window.KASB_EXFREE=()=>{mem={};store.set('exfail',{})}; // снять паузу: только для превью и проверок
window.startExam=function(g){
  if(!EKZ[g])return;
  const m=leftMin(g);S.ex={g,qs:m?[]:shuf(EKZ[g].map((_,i)=>({i,ord:shuf([0,1,2,3]),p:null}))),qi:0,score:0,miss:new Set(),wait:!!m};
  S.ex.pass=false;go(m?'examRes':'exam')};
window.exam=function(){
  const L=U(),E=S.ex,it=E.qs[E.qi],Q=q(it),N=E.qs.length,a=E.qs.filter(x=>x.p!==null).length,last=E.qi===N-1,free=N-a;
  app.innerHTML=header(`<div class="row"><button class="back" id="back" type="button">${L.all}</button>${langSw()}</div><h1 class="ttl">${G().exT(GRADE_NUM[E.g])}</h1><p>${T().sub(KEEP,N)}</p>`)+`<main class="wrap">${E.qi===0?KRB():''}
   <div class="progress"><div class="q-top"><span>${L.qn(E.qi+1,N)}</span><span>${T().ans(a,N)}</span></div><div class="meter"><i style="width:${a/N*100}%"></i></div></div>
   <p class="q">${Q.q}</p><div class="opts">${it.ord.map(k=>`<button class="opt${it.p===k?' pick':''}" type="button" data-k="${k}" aria-pressed="${it.p===k}">${Q.o[k]}</button>`).join('')}</div>
   <div class="ekn">${E.qi?`<button class="btn ghost" id="prev" type="button">${T().prev}</button>`:''}${last?`<button class="btn" id="end" type="button"${free===1&&it.p===null?' disabled':''}>${free&&!(free===1&&it.p===null)?T().left(free):T().end}</button>`:`<button class="btn" id="next" type="button"${it.p===null?' disabled':''}>${T().next}</button>`}</div></main>`;
  $('#back').onclick=()=>go('home');
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{it.p=+b.dataset.k;render()});
  const p=$('#prev');if(p)p.onclick=()=>{E.qi--;go('exam')};
  const n=$('#next');if(n)n.onclick=()=>{E.qi++;go('exam')};
  const e=$('#end');if(e)e.onclick=()=>{
    const f=E.qs.findIndex(x=>x.p===null);if(f>=0){E.qi=f;go('exam');return}
    E.score=E.qs.filter(x=>x.p===0).length;E.miss=new Set(E.qs.filter(x=>x.p!==0).map(x=>EKZ[E.g][x.i][0]));
    E.pass=E.score>=KEEP;const o=fails();if(E.pass){grades.add(E.g);store.set('grades',[...grades]);delete o[E.g]}else o[E.g]=Date.now();mem=o;store.set('exfail',o);go('examRes')}};
window.examRes=function(){
  clearTimeout(tick);
  const L=U(),Gx=G(),E=S.ex,N=EKZ[E.g].length,pass=!!E.pass,num=GRADE_NUM[E.g],ng=E.g+1<GRADE_NUM.length?E.g+1:null,m=leftMin(E.g);
  const miss=LESSONS.filter(x=>E.miss.has(x.id)),bad=E.qs.filter(x=>x.p!==0);
  app.innerHTML=header(`<div class="row"><div><h1>${L.res}</h1><p>${Gx.exT(num)}</p></div>${langSw()}</div>`)+`<main class="wrap"><div class="card result">
   ${pass?`<div class="bigmedal">${medal(num,96)}</div>`:''}${E.wait?'':`<div class="score">${E.score} / ${N}</div>`}<h3>${pass?Gx.exPass(num):E.wait?T().wait(m):L.failT}</h3>
   ${pass?KRB():`<p class="expl">${T().fail(KEEP,N)}</p>`}
   ${miss.length?`<p class="expl"><b>${Gx.reread}</b></p><div class="list">${miss.map(x=>`<button class="item open" type="button" data-id="${x.id}"><span class="tx"><b>${tr(x.t)}</b></span><span class="go">›</span></button>`).join('')}</div>`:''}</div>
   ${pass?`<button class="btn" id="cert" type="button">${Gx.getCert}</button>${faqBtn()}`:`<button class="btn" id="retry" type="button"${m?' disabled':''}>${m?T().wait(m):L.retry}</button>`}
   ${bad.length?`<details class="card"><summary><b>${T().rev}: ${bad.length}</b></summary>${pass?'':`<p class="expl">${T().hid}</p>`}${bad.map(x=>{const Q=q(x);return `<div class="ekr"><p><b>${Q.q}</b></p><p><span class="badc">${T().your}:</span> ${Q.o[x.p]}</p>${pass?`<p><span class="okc">${T().ok}:</span> ${Q.o[0]}</p><p>${Q.e}</p>`:''}</div>`}).join('')}</details>`:pass?`<p class="expl">${T().all}</p>`:''}
   ${pass&&ng!==null?`<button class="btn ghost" id="ng" type="button">${Gx.nextG(GRADE_NUM[ng])}</button>`:''}
   <button class="btn ghost" id="home" type="button">${L.home}</button></main>`;
  $('#home').onclick=()=>go('home');
  document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{S.id=b.dataset.id;go('lesson')});
  const r=$('#retry');if(r)r.onclick=()=>startExam(E.g);
  const c=$('#cert');if(c)c.onclick=openCert;
  const g=$('#ng');if(g)g.onclick=()=>{S.id=byLv(ng)[0].id;go('lesson')};
  if(!pass&&m)tick=setTimeout(()=>{if(S.screen==='examRes')render()},30000)};
if(S.screen==='home')render();
})();
