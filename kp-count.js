// Kasb Pro: простой счётчик. Сколько людей открыли каждое приложение, сколько уроков пройдено
// и экзаменов сдано. Никаких имён и телефонов: только название приложения и событие.
// Данные уходят на сервер Раиля (тот же, что у игры «Стальной двор»), сводка приходит ему в Telegram.
// Ваш телефон не считать: откройте kasbpro.uz/?me=1 (и в Telegram, и в браузере). Вернуть: ?me=0
(function(){
  if(window.__kpc)return; window.__kpc=1;
  var URL_HIT='https://45-130-148-137.sslip.io/khit';
  var parts=location.pathname.split('/').filter(function(s){return s&&s.indexOf('.')<0});
  if(parts[0]==='uz')parts.shift(); // kasbpro.uz/uz/ = та же главная
  var app=(parts.join('-')||'hub').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24)||'hub';
  var LS=window.localStorage;
  function get(k){try{return LS.getItem(k)}catch(e){return null}}
  function set(k,v){try{LS.setItem(k,v)}catch(e){}}
  try{var q=new URLSearchParams(location.search);if(q.get('me')==='1')set('kpc_me','1');if(q.get('me')==='0')LS.removeItem('kpc_me')}catch(e){}
  var me=get('kpc_me')==='1';
  function today(){return new Date(Date.now()+5*3600e3).toISOString().slice(0,10)} // дата по Ташкенту
  function src(){
    var tg=window.Telegram&&window.Telegram.WebApp;
    if(tg&&tg.initData)return 'tg';
    var r=document.referrer||'';
    if(!r)return 'direct';
    var h='';try{h=new URL(r).hostname}catch(e){}
    if(/kasbpro\.uz$/.test(h))return 'kp';
    if(/t\.me$|telegram/.test(h))return 'tg';
    if(/google\.|yandex\.|bing\.|duckduckgo/.test(h))return 'search';
    if(/instagram/.test(h))return 'ig';
    if(/facebook|fb\.com/.test(h))return 'fb';
    if(/youtube|youtu\.be/.test(h))return 'yt';
    return 'web';
  }
  function hit(e,extra){
    var p='e='+e+'&a='+encodeURIComponent(app)+(me?'&me=1':'')+(extra||'');
    var u=URL_HIT+'?'+p+'&t='+Date.now();
    try{if(navigator.sendBeacon&&navigator.sendBeacon(u))return}catch(e){}
    try{fetch(u,{mode:'no-cors',keepalive:true})}catch(e){}
  }
  // роботы открывают страницу и уходят, поэтому человек считается после первого касания, движения мыши,
  // колёсика или клавиши. load = «страницу открыли», open = «открыл человек»: разница видна в сводке как отсеянное
  var sent=false, wait=false, EV=['pointerdown','pointermove','touchstart','wheel','keydown','click'];
  function seen(){try{return sessionStorage.getItem('kpc_hum')==='1'}catch(e){return false}}
  function human(ev){if(!ev.isTrusted)return;try{sessionStorage.setItem('kpc_hum','1')}catch(e){}open()}
  function start(){
    if(me||(seen()&&!navigator.webdriver)){open();return}
    wait=true; hit('load','');
    if(!navigator.webdriver)EV.forEach(function(k){addEventListener(k,human,{capture:true,passive:true})});
  }
  // заход: u=1 — первый заход в это приложение сегодня, d=1 — первый заход сегодня на весь сайт,
  // n=1 — этот телефон впервые на Kasb Pro
  function open(){
    if(sent)return; sent=true;
    EV.forEach(function(k){removeEventListener(k,human,true)});
    var d=today(), extra='&s='+src()+(wait?'&c=1':'');
    if(get('kpc_a_'+app)!==d){set('kpc_a_'+app,d);extra+='&u=1'}
    if(get('kpc_day')!==d){set('kpc_day',d);extra+='&d=1'}
    if(!get('kpc_first')){set('kpc_first',d);extra+='&n=1'}
    hit('open',extra);
  }
  start();
  // уроки и экзамены: приложения хранят пройденное в <приставка>_done и <приставка>_grades (массивы);
  // в «O'qituvchi» каждый пробный тест пишется в oq_hist
  function len(v){try{var a=JSON.parse(v);return Array.isArray(a)?a.length:(a&&typeof a==='object'?Object.keys(a).length:0)}catch(e){return 0}}
  try{
    var orig=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
      var ev=null;
      try{
        if(this===LS&&typeof k==='string'&&k.indexOf('kpc_')!==0){
          if(k==='oq_hist')ev='exam';
          else if(/^[a-z]+_done$/.test(k)&&len(v)>len(LS.getItem(k)))ev='lesson';
          else if(/^[a-z]+_grades$/.test(k)&&len(v)>len(LS.getItem(k)))ev='exam';
        }
      }catch(e){}
      var r=orig.apply(this,arguments);
      if(ev&&sent)hit(ev,''); // урок без единого касания = робот
      return r;
    };
  }catch(e){}
})();
