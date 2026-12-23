// Kasb Pro в обычном браузере (не внутри Telegram):
// 1) внизу страницы приложения обычная ссылка на бота в Telegram;
// 2) предложение добавить Kasb Pro на главный экран телефона, чтобы сайт открывался как приложение.
// Имя файла осталось от старой плашки «Удобнее в Telegram»: его подключают все приложения.
(function(){
  var tg=window.Telegram&&window.Telegram.WebApp;
  if(tg&&tg.initData)return; // внутри Telegram ничего не показываем
  var OWN=!!window.KASB_BOT; // у «Прораб Pro» свой бот, на главный экран Kasb Pro его не предлагаем
  var BOT=window.KASB_BOT||'kasbpro_uz_bot';
  var seg=location.pathname.split('/').filter(Boolean)[0]||'';
  var HUB=!OWN&&(seg===''||seg==='uz'||seg==='index.html');
  var app=OWN?'site':(seg.replace(/[^a-z]/g,'')||'site');
  var T={
    ru:{bot:'Бот Kasb Pro в Telegram',own:'Открыть бот в Telegram',add:'Добавить на главный экран',bar:'Добавьте Kasb Pro на главный экран',btn:'Добавить',close:'Закрыть',ok:'Понятно',
      title:'Kasb Pro как приложение',lead:'На экране телефона появится значок Kasb Pro. Сайт будет открываться с него, как приложение.',
      ios:['Нажмите «Поделиться» {share} внизу или вверху экрана. Если этой кнопки нет, сначала нажмите «•••».','Прокрутите список и выберите «На экран „Домой“».','Нажмите «Добавить».'],
      iosNote:'Результаты уроков, пройденных в браузере, в значок не переносятся. Дальше занимайтесь через него.',
      android:['Откройте меню браузера: «⋮» или «≡».','Выберите «Добавить на главный экран» или «Установить приложение».','Подтвердите добавление.']},
    uz:{bot:'Kasb Pro Telegram boti',own:'Botni Telegramda ochish',add:'Asosiy ekranga qo\'shish',bar:'Kasb Pro\'ni asosiy ekranga qo\'shing',btn:'Qo\'shish',close:'Yopish',ok:'Tushunarli',
      title:'Kasb Pro ilova kabi',lead:'Telefon ekranida Kasb Pro belgisi paydo bo\'ladi. Sayt undan ilova kabi ochiladi.',
      ios:['Ekranning pastida yoki tepasida «Поделиться» (Share) {share} tugmasini bosing. Tugma ko\'rinmasa, avval «•••» ni bosing.','Ro\'yxatdan «На экран „Домой“» (Add to Home Screen) ni tanlang.','«Добавить» (Add) ni bosing.'],
      iosNote:'Brauzerda o\'tilgan darslar natijalari belgiga ko\'chmaydi. Keyingi darslarni shu belgi orqali o\'ting.',
      android:['Brauzer menyusini oching: «⋮» yoki «≡».','«Asosiy ekranga qo\'shish» («Добавить на главный экран») yoki «Ilovani o\'rnatish» ni tanlang.','Qo\'shishni tasdiqlang.']}
  };
  function L(){return (document.documentElement.lang||'ru').slice(0,2)==='uz'?'uz':'ru'}
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}

  var ua=navigator.userAgent;
  var IOS=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  var ANDROID=/Android/.test(ua);
  // встроенные браузеры (Instagram, Facebook, Telegram) не умеют добавлять на экран
  var INAPP=/Instagram|FBAN|FBAV|FB_IAB|; wv\)/.test(ua)||!!window.TelegramWebviewProxy||(IOS&&!/Safari\//.test(ua));
  var STANDALONE=navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
  if(STANDALONE)set('kp_inst','1');
  var prompt=null; // системное окно установки (Chrome, Яндекс, Samsung на Android; Chrome и Edge на компьютере)
  var DAY=864e5;

  function canAdd(){return !OWN&&!STANDALONE&&!INAPP&&(!!prompt||((IOS||ANDROID)&&get('kp_inst')!=='1'))}

  // манифест и значок: на главной они уже есть в <head>, в приложения добавляем отсюда
  function head(rel,href){
    if(document.querySelector('link[rel="'+rel+'"]'))return;
    var l=document.createElement('link');l.rel=rel;l.href=href;document.head.appendChild(l);
  }
  if(!OWN){
    var saved=(get('ep_lang')||'').indexOf('uz')>=0;
    head('manifest',saved?'/manifest-uz.webmanifest':'/manifest.webmanifest');
    head('apple-touch-icon','/icons/apple-touch-icon.png');
  }

  var SHARE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
  var css='#kp-tg{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9999;display:flex;align-items:center;gap:10px;max-width:520px;margin:0 auto;box-sizing:border-box;min-height:54px;padding:7px 4px 7px 10px;border-radius:14px;background:#123047;color:#f4f7fa;font:600 14px/1.25 system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.14)}'+
    '#kp-tg img{width:36px;height:36px;border-radius:9px;flex:none}#kp-tg span{flex:1}'+
    '#kp-tg .add{border:0;border-radius:10px;padding:10px 12px;background:#f2a516;color:#2a1c00;font:700 14px system-ui,sans-serif;cursor:pointer}'+
    '#kp-tg .x{border:0;background:none;color:inherit;font-size:22px;line-height:1;padding:9px 10px;cursor:pointer}'+
    'body:has(#kp-tg){padding-bottom:80px}'+
    '#kp-foot{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 72px calc(20px + env(safe-area-inset-bottom));font:600 14px/1.3 system-ui,sans-serif;text-align:center}'+
    '#kp-foot a,#kp-foot button{border:0;background:none;color:var(--muted,#5b6876);font:inherit;text-decoration:underline;text-underline-offset:3px;padding:10px 6px;cursor:pointer}'+
    'body:has(.nav) #kp-foot,body:has(.dock) #kp-foot{padding-bottom:calc(96px + env(safe-area-inset-bottom))}'+
    'body.kq-on #kp-foot{display:none}[data-kp-install][hidden],#kp-foot [hidden]{display:none!important}'+
    '#kp-add{position:fixed;inset:0;z-index:10000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.5);font:16px/1.45 system-ui,sans-serif}'+
    '#kp-add .box{width:100%;max-width:520px;max-height:92vh;overflow:auto;box-sizing:border-box;background:#fff;color:#14202b;border-radius:18px 18px 0 0;padding:20px 18px calc(18px + env(safe-area-inset-bottom))}'+
    '#kp-add h3{margin:0 0 8px;font-size:19px}#kp-add p{margin:0;font-size:15px;opacity:.85}#kp-add ol{margin:14px 0;padding-left:24px}#kp-add li{margin:8px 0}#kp-add .n{font-size:13px}'+
    '#kp-add .ok{display:block;width:100%;margin-top:16px;border:0;border-radius:12px;padding:14px;background:#f2a516;color:#2a1c00;font:700 16px system-ui,sans-serif;cursor:pointer}'+
    '@media(min-width:600px){#kp-add{align-items:center}#kp-add .box{border-radius:18px}}'+
    '@media(prefers-color-scheme:dark){#kp-add .box{background:#1c2733;color:#e8eef3}}';

  var foot=null,bar=null;
  function closeBar(days){if(bar){bar.remove();bar=null}if(days)set('kp_add_until',String(Date.now()+days*DAY))}

  function guide(){
    if(document.getElementById('kp-add'))return;
    var t=T[L()],w=document.createElement('div');
    w.id='kp-add';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label',t.title);
    w.innerHTML='<div class="box"><h3>'+t.title+'</h3><p>'+t.lead+'</p><ol>'+(IOS?t.ios:t.android).map(function(s){return '<li>'+s.replace('{share}',SHARE)+'</li>'}).join('')+'</ol>'+(IOS?'<p class="n">'+t.iosNote+'</p>':'')+'<button type="button" class="ok">'+t.ok+'</button></div>';
    function close(){w.remove();document.removeEventListener('keydown',key)}
    function key(e){if(e.key==='Escape')close()}
    w.onclick=function(e){if(e.target===w)close()};
    w.querySelector('.ok').onclick=close;
    document.addEventListener('keydown',key);
    document.body.appendChild(w);w.querySelector('.ok').focus();
  }
  function add(){
    closeBar(60);
    if(!prompt){guide();return}
    var p=prompt;prompt=null; // одно событие можно использовать один раз
    p.prompt();
    p.userChoice.then(function(r){if(r&&r.outcome==='accepted')set('kp_inst','1');sync()});
  }

  function sync(){
    var t=T[L()],ok=canAdd(),i;
    var own=document.querySelectorAll('[data-kp-install]');
    for(i=0;i<own.length;i++){own[i].hidden=!ok;own[i].textContent=t.add}
    if(foot)foot.querySelector('a').textContent=OWN?t.own:t.bot;
    if(bar){
      if(!ok){closeBar();return}
      bar.querySelector('span').textContent=t.bar;bar.querySelector('.add').textContent=t.btn;bar.querySelector('.x').setAttribute('aria-label',t.close);
    }
  }
  // Полоса внизу: только на телефоне. Крестик или «Добавить» убирают её на 60 дней,
  // а если её три дня просто не замечают, тоже больше не показываем 60 дней.
  function showBar(){
    if(bar||!canAdd()||!(IOS||ANDROID)||Number(get('kp_add_until')||0)>Date.now())return;
    var today=new Date().toISOString().slice(0,10),seen=(get('kp_add_seen')||'').split(',').filter(Boolean);
    if(seen.indexOf(today)<0)seen.push(today);
    if(seen.length>3){set('kp_add_seen','');set('kp_add_until',String(Date.now()+60*DAY));return}
    set('kp_add_seen',seen.join(','));
    bar=document.createElement('div');bar.id='kp-tg'; // id прежний: под него в приложениях уже сдвинуты кнопки
    bar.innerHTML='<img src="/icons/icon-192.png" alt="" width="36" height="36"><span></span><button type="button" class="add"></button><button type="button" class="x">×</button>';
    bar.querySelector('.add').onclick=add;
    bar.querySelector('.x').onclick=function(){closeBar(60)};
    document.body.appendChild(bar);sync();
  }
  function init(){
    var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
    if(!HUB){
      foot=document.createElement('div');foot.id='kp-foot';
      foot.innerHTML='<button type="button" data-kp-install hidden></button><a target="_blank" rel="noopener" href="https://t.me/'+BOT+'?start='+app+'"></a>';
      document.body.appendChild(foot);
    }
    var b=document.querySelectorAll('[data-kp-install]');
    for(var i=0;i<b.length;i++)b[i].addEventListener('click',add);
    sync();
    new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    setTimeout(showBar,2500);
  }
  if(!OWN){
    window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();prompt=e;sync()});
    window.addEventListener('appinstalled',function(){set('kp_inst','1');prompt=null;closeBar();sync()});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
