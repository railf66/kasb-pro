// Kasb Pro: окошко «Пожелания». Текст уходит Раилю в Telegram через Make (сценарий «Kasb Pro — пожелания с сайта»).
// На главной: кнопка с атрибутом data-kp-fb. В приложениях: маленькая круглая кнопка 💬 в углу.
(function(){
  // счётчик посещений и уроков (kp-count.js) подключается отсюда, чтобы был во всех приложениях с «Пожеланиями»
  if(!window.__kpc){var kc=document.createElement('script');kc.src='/kp-count.js';kc.defer=true;document.head.appendChild(kc)}
  var HOOK='https://hook.eu1.make.com/3wlehy4owvje6954yuua2k3vo9yegks4';
  var T={
    ru:{btn:'Пожелания',title:'Пожелания и ошибки',lead:'Kasb Pro создан для самообразования. Помогите сделать его лучше: напишите, какой урок добавить, где ошибка или вашу идею.',hint:'Нажмите на пример и допишите:',chips:[['📚 Добавьте урок','Добавьте урок про '],['🐞 Нашёл ошибку','Нашёл ошибку: '],['👎 Не понравилось','Мне не понравилось: '],['💡 Идея','Было бы удобно, если бы ']],ph:'Напишите здесь своими словами…',finish:'Допишите фразу: что именно добавить, где ошибка или какая идея?',contact:'Ваше имя или @telegram для ответа (по желанию)',send:'Отправить',sending:'Отправляем…',ok:'Спасибо! Сообщение отправлено.',err:'Не получилось отправить. Проверьте интернет и попробуйте ещё раз.',empty:'Напишите хотя бы пару слов.',short:'Напишите чуть подробнее: что именно добавить или что не так? Если всё верно, нажмите «Отправить» ещё раз.',close:'Закрыть',tgnote:'📩 Хотите получить ответ? После отправки появится кнопка «Получить ответ в Telegram».',tgok:'Чтобы мы могли ответить, откройте наш бот в Telegram и нажмите «Start». Ответ придёт туда.',tgbtn:'📩 Получить ответ в Telegram',later:'Не нужно, закрыть'},
    uz:{btn:'Takliflar',title:'Taklif va xatolar',lead:'Kasb Pro mustaqil o\'rganish uchun yaratilgan. Uni yaxshilashga yordam bering: qaysi dars qo\'shish kerak, qayerda xato bor yoki g\'oyangizni yozing.',hint:'Namunani bosing va davom ettiring:',chips:[['📚 Dars qo\'shing','Shu mavzuda dars qo\'shing: '],['🐞 Xato topdim','Xato topdim: '],['👎 Yoqmadi','Menga yoqmadi: '],['💡 G\'oya','Qulay bo\'lardi, agar ']],ph:'Shu yerga o\'z so\'zlaringiz bilan yozing…',finish:'Gapni oxiriga yetkazing: aynan nima qo\'shish kerak, qayerda xato yoki qanday g\'oya?',contact:'Javob uchun ismingiz yoki @telegram (ixtiyoriy)',send:'Yuborish',sending:'Yuborilmoqda…',ok:'Rahmat! Xabar yuborildi.',err:'Yuborib bo\'lmadi. Internetni tekshirib, qayta urinib ko\'ring.',empty:'Kamida bir-ikki so\'z yozing.',short:'Batafsilroq yozing: aynan nima qo\'shish kerak yoki nima noto\'g\'ri? Hammasi to\'g\'ri bo\'lsa, «Yuborish»ni yana bir bor bosing.',close:'Yopish',tgnote:'📩 Javob olishni xohlaysizmi? Yuborgandan keyin «Telegramda javob olish» tugmasi chiqadi.',tgok:'Sizga javob berishimiz uchun Telegramda botimizni oching va «Start»ni bosing. Javob o\'sha yerga keladi.',tgbtn:'📩 Telegramda javob olish',later:'Kerak emas, yopish'}
  };
  function L(){return (document.documentElement.lang||'ru').slice(0,2)==='uz'?'uz':'ru'}
  var BOT='https://t.me/kasbpro_uz_bot?start=fb_';
  function tgId(){try{var u=window.Telegram.WebApp.initDataUnsafe.user;return u&&u.id?String(u.id):''}catch(e){return ''}}
  function newId(){var a='abcdefghjkmnpqrstuvwxyz23456789',r='';for(var i=0;i<6;i++)r+=a.charAt(Math.floor(Math.random()*a.length));return r}
  function tgUser(){try{var u=window.Telegram.WebApp.initDataUnsafe.user;if(!u)return '';return [u.first_name,u.last_name].filter(Boolean).join(' ')+(u.username?' @'+u.username:'')+' (id '+u.id+')'}catch(e){return ''}}
  var css='#kp-fb-btn{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:9998;width:52px;height:52px;border-radius:50%;border:0;background:#f5a524;color:#1b1b1b;font-size:24px;box-shadow:0 4px 16px rgba(0,0,0,.28);cursor:pointer}'+
    'body.kp-has-tg #kp-fb-btn{bottom:calc(84px + env(safe-area-inset-bottom))}'+
    '#kp-fb{position:fixed;inset:0;z-index:10000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.5);font:16px/1.4 system-ui,sans-serif}'+
    '#kp-fb .box{width:100%;max-width:520px;margin:0 auto;background:#fff;color:#14202b;border-radius:18px 18px 0 0;padding:20px 16px calc(16px + env(safe-area-inset-bottom));box-sizing:border-box;display:flex;flex-direction:column;gap:10px}'+
    '@media(min-width:600px){#kp-fb{align-items:center}#kp-fb .box{border-radius:18px}}'+
    '@media(prefers-color-scheme:dark){#kp-fb .box{background:#1c2733;color:#e8eef3}#kp-fb textarea,#kp-fb input{background:#263443;color:#e8eef3;border-color:#3a4b5c}}'+
    '#kp-fb h3{margin:0;font-size:19px;display:flex;justify-content:space-between;align-items:center}'+
    '#kp-fb h3 button{border:0;background:none;color:inherit;font-size:26px;line-height:1;cursor:pointer;padding:0 4px}'+
    '#kp-fb p{margin:0;opacity:.8;font-size:14px}'+
    '#kp-fb textarea,#kp-fb input{width:100%;box-sizing:border-box;border:1px solid #cfd8e0;border-radius:12px;padding:12px;font:inherit;background:#f7f9fb;color:inherit}'+
    '#kp-fb textarea{min-height:120px;resize:vertical}'+
    // некоторые мобильные браузеры красят поле при фокусе в белый, а текст оставляют светлым: задаём цвета жёстко для обеих тем
    '#kp-fb textarea,#kp-fb input,#kp-fb textarea:focus,#kp-fb input:focus{-webkit-appearance:none;appearance:none;background:#f7f9fb!important;color:#14202b!important;-webkit-text-fill-color:#14202b!important;caret-color:#14202b;color-scheme:light}'+
    '#kp-fb textarea::placeholder,#kp-fb input::placeholder{color:#6b7a88!important;-webkit-text-fill-color:#6b7a88!important;opacity:1}'+
    '@media(prefers-color-scheme:dark){#kp-fb textarea,#kp-fb input,#kp-fb textarea:focus,#kp-fb input:focus{background:#263443!important;color:#f1f5f9!important;-webkit-text-fill-color:#f1f5f9!important;caret-color:#f1f5f9;color-scheme:dark}#kp-fb textarea::placeholder,#kp-fb input::placeholder{color:#9fb0c0!important;-webkit-text-fill-color:#9fb0c0!important}}'+
    '#kp-fb textarea:focus,#kp-fb input:focus{outline:2px solid #f5a524;outline-offset:1px}'+
    '#kp-fb .send{border:0;border-radius:12px;padding:14px;background:#f5a524;color:#1b1b1b;font:700 16px system-ui,sans-serif;cursor:pointer}'+
    '#kp-fb .send:disabled{opacity:.6}'+
    '#kp-fb .hint{font-size:13px;opacity:.75;margin:2px 0 -4px}'+
    '#kp-fb .chips{display:flex;flex-wrap:wrap;gap:8px}'+
    '#kp-fb .chips button{border:1px solid #f5a524;background:rgba(245,165,36,.12);color:inherit;border-radius:18px;padding:8px 12px;font:14px system-ui,sans-serif;cursor:pointer}'+
    '#kp-fb .tgnote{font-size:13px;opacity:.8;margin:0}'+
    '#kp-fb .tgdone{display:flex;flex-direction:column;gap:10px}'+
    '#kp-fb .tgdone p{opacity:1;font-size:15px}'+
    '#kp-fb .tgbtn{display:block;text-align:center;text-decoration:none;border-radius:12px;padding:15px;background:#2aabee;color:#fff;font:700 17px system-ui,sans-serif}'+
    '#kp-fb .later{border:0;background:none;color:inherit;opacity:.7;font:14px system-ui,sans-serif;padding:6px;cursor:pointer;text-decoration:underline}'+
    '#kp-fb .msg{font-size:14px;min-height:1em}#kp-fb .msg.ok{color:#1f9d55;font-weight:700}#kp-fb .msg.bad{color:#d64545}';
  function open(){
    if(document.getElementById('kp-fb'))return;
    var t=T[L()];
    var w=document.createElement('div');w.id='kp-fb';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
    w.innerHTML='<div class="box"><h3><span></span><button type="button" class="x">×</button></h3><p class="lead"></p><p class="hint"></p><div class="chips"></div><textarea maxlength="3000"></textarea><input type="text" maxlength="120" autocomplete="name"><p class="tgnote"></p><button type="button" class="send"></button><div class="msg" aria-live="polite"></div></div>';
    w.querySelector('h3 span').textContent=t.title;
    w.querySelector('.x').setAttribute('aria-label',t.close);
    w.querySelector('.lead').textContent=t.lead;
    w.querySelector('.hint').textContent=t.hint;
    // вне Telegram-приложения бот, скорее всего, не запущен: подсказать, что ответ можно получить в Telegram
    var inTg=!!tgId(),note=w.querySelector('.tgnote');
    if(inTg)note.remove();else note.textContent=t.tgnote;
    var ta=w.querySelector('textarea'),inp=w.querySelector('input'),b=w.querySelector('.send'),m=w.querySelector('.msg');
    ta.placeholder=t.ph;inp.placeholder=t.contact;b.textContent=t.send;
    try{ta.value=sessionStorage.getItem('kp_fb_draft')||''}catch(e){}
    ta.oninput=function(){warned=false;try{sessionStorage.setItem('kp_fb_draft',ta.value)}catch(e){}};
    var warned=false,ch=w.querySelector('.chips');
    t.chips.forEach(function(c){
      var cb=document.createElement('button');cb.type='button';cb.textContent=c[0];
      cb.onclick=function(){
        var cur=ta.value.trim();
        ta.value=cur?cur+'\n'+c[1]:c[1];
        ta.oninput();ta.focus();try{ta.setSelectionRange(ta.value.length,ta.value.length)}catch(e){}
      };
      ch.appendChild(cb);
    });
    function close(){w.remove()}
    w.querySelector('.x').onclick=close;
    w.onclick=function(e){if(e.target===w)close()};
    document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k)}});
    b.onclick=function(){
      var txt=ta.value.trim();
      if(txt.length<2){m.className='msg bad';m.textContent=t.empty;ta.focus();return}
      // только кнопка-пример без продолжения (или её название): попросить дописать, не отправлять
      var bare=function(x){return x.toLowerCase().replace(/[^a-zа-яёʻ'ʼ‘’ўқғҳ]+/gi,' ').replace(/['ʻʼ‘’]/g,'').trim()};
      var leftover=txt.split('\n').map(function(line){
        var l=bare(line);
        [T.ru,T.uz].forEach(function(tt){tt.chips.forEach(function(c){var p=bare(c[1]),n=bare(c[0]);if(l===n)l='';else if(p&&l.indexOf(p)===0)l=l.slice(p.length).trim()})});
        return l}).join(' ').trim();
      if(leftover.length<2){m.className='msg bad';m.textContent=t.finish;ta.focus();try{ta.setSelectionRange(ta.value.length,ta.value.length)}catch(e){}return}
      // одно короткое слово (например, название профессии): попросить написать подробнее, второе нажатие отправляет
      if(!warned&&txt.length<15&&!/\s/.test(txt)){warned=true;m.className='msg bad';m.textContent=t.short;ta.focus();return}
      b.disabled=true;b.textContent=t.sending;m.className='msg';m.textContent='';
      var fid=newId();
      var body=new URLSearchParams({text:txt,contact:inp.value.trim(),who:tgUser(),tgid:tgId(),fid:fid,lang:L(),page:location.pathname+location.search});
      fetch(HOOK,{method:'POST',mode:'no-cors',body:body}).then(function(){
        try{sessionStorage.removeItem('kp_fb_draft')}catch(e){}
        if(inTg){ta.value='';inp.value='';m.className='msg ok';m.textContent=t.ok;b.textContent=t.send;b.disabled=false;setTimeout(close,2200);return}
        // открыт не из Telegram: Telegram не даёт боту писать первым, поэтому просим открыть бот (код fb_… связывает человека с пожеланием)
        var box=w.querySelector('.box'),h=box.querySelector('h3');
        while(h.nextSibling)box.removeChild(h.nextSibling);
        var d=document.createElement('div');d.className='tgdone';
        d.innerHTML='<div class="msg ok"></div><p></p><a class="tgbtn" target="_blank" rel="noopener"></a><button type="button" class="later"></button>';
        d.querySelector('.msg').textContent=t.ok;d.querySelector('p').textContent=t.tgok;
        var a=d.querySelector('.tgbtn');a.href=BOT+fid;a.textContent=t.tgbtn;a.onclick=function(){setTimeout(close,600)};
        var lt=d.querySelector('.later');lt.textContent=t.later;lt.onclick=close;
        box.appendChild(d);a.focus();
      }).catch(function(){m.className='msg bad';m.textContent=t.err;b.textContent=t.send;b.disabled=false});
    };
    document.body.appendChild(w);ta.focus();
  }
  function init(){
    var s=document.createElement('style');s.id='kp-fb-css';s.textContent=css;document.head.appendChild(s);
    var own=document.querySelectorAll('[data-kp-fb]');
    for(var i=0;i<own.length;i++)own[i].addEventListener('click',function(e){e.preventDefault();open()});
    if(!own.length&&!window.KASB_NO_FB){
      var fb=document.createElement('button');fb.type='button';fb.id='kp-fb-btn';fb.textContent='💬';
      fb.setAttribute('aria-label',T[L()].btn);fb.title=T[L()].btn;fb.onclick=open;
      document.body.appendChild(fb);
      // поднять кнопку, если внизу показана полоса «Добавьте на главный экран» (tg.js)
      setTimeout(function(){if(document.getElementById('kp-tg'))document.body.classList.add('kp-has-tg')},50);
      new MutationObserver(function(){document.body.classList.toggle('kp-has-tg',!!document.getElementById('kp-tg'))}).observe(document.body,{childList:true});
    }
    window.KasbFeedback=open;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
