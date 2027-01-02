// Kasb Pro: платные уровни и оплата через Click. Подключается в каждом приложении сразу после KASB_HUB.
//
// ВЫКЛЮЧАТЕЛЬ: пока ON=false, на сайте всё бесплатно и ни кнопок, ни цен нет. Включать только по слову Раиля.
// Посмотреть заранее на своём телефоне: kasbpro.uz/santehnik/?oplata=test (выключить: ?oplata=off).
//
// Первый уровень каждой профессии бесплатный всегда. Один платёж открывает все остальные уровни этой профессии.
// Доступ держится на коде KP-XXXX-XXXX (сервер oplata-server/), имя и телефон не спрашиваем.
// Кто сдал экзамен профессии до запуска, получает код бесплатно при первом заходе после включения.
// Внутри Telegram цен и оплаты нет (правила Telegram о цифровых товарах): кнопка открывает сайт в браузере и переносит пройденные уроки.
(function(){
  var ON=false;
  var PRICE='30 000', API='https://oplata.45-130-148-137.sslip.io/api/';
  var PFX={elektrik:'ep',santehnik:'sp',medsestra:'ms',optik:'op',svarshik:'sv',holod:'hp',avtoelektrik:'ae',videonablyudenie:'vn',povar:'pv',slabotochnik:'sl',konditer:'kd',modeler:'mo',kafel:'kf',mebel:'mb',sadovnik:'sd',bank:'bk',qassob:'qs',telefon:'tf',avtomexanik:'am',buhgalter:'bh',tarbiyachi:'tb'};
  var parts=location.pathname.split('/').filter(Boolean), app=parts[0]||'', pfx=PFX[app];
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function del(k){try{localStorage.removeItem(k)}catch(e){}}
  function json(k,d){try{var v=JSON.parse(get(k));return v==null?d:v}catch(e){return d}}

  var q=new URLSearchParams(location.search);
  if(q.get('oplata')==='test')set('kp_pay_test','1');
  if(q.get('oplata')==='off')del('kp_pay_test');
  var test=!ON&&get('kp_pay_test')==='1';
  var P=window.KasbPay={on:!!pfx&&(ON||test),has:function(){return !!code()},open:function(){}};
  if(!P.on)return;

  function code(){return json('kp_access',{})[app]||''}
  function save(a,c){var o=json('kp_access',{});if(c)o[a]=c;else delete o[a];set('kp_access',JSON.stringify(o))}
  function dev(){var d=get('kp_dev');if(!/^[a-z0-9]{12,32}$/.test(d||'')){d='';var a=new Uint8Array(16);crypto.getRandomValues(a);for(var i=0;i<16;i++)d+=(a[i]%36).toString(36);set('kp_dev',d)}return d}
  function call(name,b){ // text/plain, чтобы браузер не делал лишний предварительный запрос
    b.dev=dev();
    return fetch(API+name,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error(j.error||'server');e.known=true;throw e}return j})});
  }
  // незавершённые заказы (до 6): если человек начал оплату дважды, не потеряем ни один платёж
  var OK='kp_order_'+app;
  function orders(){var a=json(OK,[]);return Array.isArray(a)?a:[]}
  function remember(o,t){var a=orders().filter(function(x){return x.o!==o});a.push({o:o,t:t,at:Date.now()});set(OK,JSON.stringify(a.slice(-6)))}
  function forget(o){var a=orders().filter(function(x){return x.o!==o});a.length?set(OK,JSON.stringify(a)):del(OK)}
  function clean(){q.delete('kpo');q.delete('oplata');var s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+(/^#kp=/.test(location.hash)?'':location.hash))}

  // ---------- что пришло в адресе ----------
  // #kp=… : пройденные уроки из Telegram. Остаётся после #, на сервер не уходит.
  var moved=/^#kp=([\w-]{1,6000})$/.exec(location.hash);
  if(moved){
    try{
      var m=JSON.parse(atob(moved[1].replace(/-/g,'+').replace(/_/g,'/')));
      var merge=function(k,a,ok){if(!Array.isArray(a))return;var o=json(pfx+k,[]);a.filter(ok).forEach(function(x){if(o.indexOf(x)<0)o.push(x)});set(pfx+k,JSON.stringify(o))};
      merge('_done',m.d,function(x){return /^[a-z]\d{1,2}$/.test(x)});
      merge('_grades',m.g,function(x){return Number.isInteger(x)&&x>=0&&x<8});
      if(/^KP-\w{4}-\w{4}$/.test(m.c||'')&&!code())save(app,m.c);
    }catch(e){}
    set('kp_gift_'+app,'1'); // подарок оформлен ещё в Telegram или его не было
  }
  // ?kpo=ЗАКАЗ.СЕКРЕТ : возврат со страницы Click
  var back=/^(K\w{7})\.([0-9a-f]{24})$/.exec(q.get('kpo')||'');
  if(back)remember(back[1],back[2]);
  if(back||moved||q.has('oplata')||q.has('kpo'))clean();

  var tg=window.Telegram&&window.Telegram.WebApp, inTg=!!(tg&&tg.initData);

  // ---------- подарок тем, кто сдал экзамен до запуска ----------
  var gift=false;
  if(ON&&!code()){
    var st=get('kp_gift_'+app); // нет = первый заход после включения; wait = подарок положен, код ещё не получен; 1 = решено
    if(!st){st=json(pfx+'_grades',[]).length?'wait':'1';set('kp_gift_'+app,st)}
    if(st==='wait'){gift=true;save(app,'gift');giftCode()}
  }else if(code()==='gift')giftCode();
  function giftCode(){call('gift',{app:app}).then(function(r){save(app,r.code);set('kp_gift_'+app,'1');paint()}).catch(function(){})}

  // раз в неделю сверяем код: после возврата денег доступ закрывается. Нет связи — ничего не меняем.
  (function(){
    var c=code();if(!c||c==='gift'||Date.now()-(+get('kp_chk_'+app)||0)<7*864e5)return;
    call('open',{code:c}).then(function(){set('kp_chk_'+app,Date.now())}).catch(function(e){if(e.known&&(e.message==='off'||e.message==='code'||e.message==='devices')){save(app,'');set('kp_why_'+app,e.message);location.reload()}});
  })();

  // ---------- тексты ----------
  function uz(){return (document.documentElement.lang||'ru').slice(0,2)==='uz'}
  var T={ru:{
    card:'Следующие уровни',cardP:'Один платёж открывает все уровни этой профессии. Первый уровень остаётся бесплатным.',cardB:'Открыть за '+PRICE+' сум',
    tgP:'Следующие уровни проходят на сайте kasbpro.uz. Ваши пройденные уроки перенесутся.',tgB:'Продолжить на сайте',
    title:'Все уровни этой профессии',li:['Все уроки, тесты и экзамены следующих уровней','Свидетельство Kasb Pro за каждый сданный уровень','Платите один раз, доступ без срока'],price:PRICE+' сум',once:'один раз, не подписка',
    pay:'Оплатить через Click',paying:'Открываю Click…',have:'У меня уже есть код',codeL:'Код доступа',codeB:'Открыть',help:'Вопрос по оплате? Напишите в',
    wait:'Проверяю оплату…',waitP:'Click подтверждает платёж, обычно это меньше минуты. Страницу можно закрыть: уровни откроются, когда вы вернётесь сюда.',again:'Проверить ещё раз',notYet:'Подтверждения пока нет. Если вы оплатили, подождите пару минут и проверьте ещё раз. Второй раз платить не нужно.',drop:'Я не оплачивал(а), вернуться к оплате',
    okT:'Готово, все уровни открыты!',okP:'Сохраните этот код. Он личный и открывает курс на 3 устройствах, например на телефоне и компьютере.',giftT:'Вам подарок: все уровни открыты!',giftP:'Вы сдали экзамен до запуска платных уровней, поэтому для вас эта профессия бесплатна. Сохраните код: он личный и открывает курс на 3 устройствах.',copy:'Скопировать код',copied:'Скопировано',go:'К урокам',mine:'Код доступа к курсу:',close:'Закрыть',
    e:{code:'Такого кода нет. Проверьте буквы и цифры.',off:'Этот код закрыт. Напишите в бот @kasbpro_uz_bot, разберёмся.',devices:'Этот код уже открыт на 3 устройствах, больше нельзя. Если код ваш и вы сменили телефон, напишите в бот @kasbpro_uz_bot и укажите код, мы поможем.',slow:'Слишком много попыток. Подождите минуту.',setup:'Оплата пока не подключена. Попробуйте позже.',other:'Код от другой профессии, там курс тоже открыт.',net:'Нет связи. Проверьте интернет и попробуйте ещё раз.'}
  },uz:{
    card:'Keyingi darajalar',cardP:'Bitta to\'lov shu kasbning barcha darajalarini ochadi. Birinchi daraja bepul qoladi.',cardB:PRICE+' so\'mga ochish',
    tgP:'Keyingi darajalar kasbpro.uz saytida o\'tiladi. O\'tgan darslaringiz ham ko\'chiriladi.',tgB:'Saytda davom etish',
    title:'Shu kasbning barcha darajalari',li:['Keyingi darajalarning barcha darslari, testlari va imtihonlari','Har bir topshirilgan daraja uchun Kasb Pro guvohnomasi','Bir marta to\'laysiz, muddati cheklanmagan'],price:PRICE+' so\'m',once:'bir marta, obuna emas',
    pay:'Click orqali to\'lash',paying:'Click ochilmoqda…',have:'Menda kod bor',codeL:'Kirish kodi',codeB:'Ochish',help:'To\'lov bo\'yicha savol bormi? Yozing:',
    wait:'To\'lov tekshirilmoqda…',waitP:'Click to\'lovni tasdiqlayapti, odatda bu bir daqiqadan kam. Sahifani yopsangiz ham bo\'ladi: qaytib kelganingizda darajalar ochiladi.',again:'Yana tekshirish',notYet:'Hozircha tasdiq yo\'q. To\'lagan bo\'lsangiz, bir-ikki daqiqa kutib, yana tekshiring. Ikkinchi marta to\'lash shart emas.',drop:'Men to\'lamadim, to\'lovga qaytish',
    okT:'Tayyor, barcha darajalar ochildi!',okP:'Bu kodni saqlab qo\'ying. U shaxsiy, kursni 3 ta qurilmada ochadi, masalan, telefon va kompyuterda.',giftT:'Sizga sovg\'a: barcha darajalar ochildi!',giftP:'Siz imtihonni pullik darajalar ishga tushishidan oldin topshirgansiz, shuning uchun bu kasb siz uchun bepul. Kodni saqlab qo\'ying: u shaxsiy va kursni 3 ta qurilmada ochadi.',copy:'Kodni nusxalash',copied:'Nusxalandi',go:'Darslarga',mine:'Kursga kirish kodi:',close:'Yopish',
    e:{code:'Bunday kod yo\'q. Harf va raqamlarni tekshiring.',off:'Bu kod yopilgan. @kasbpro_uz_bot botiga yozing, yordam beramiz.',devices:'Bu kod allaqachon 3 ta qurilmada ochilgan, ortiq mumkin emas. Kod sizniki bo\'lsa va telefoningizni almashtirgan bo\'lsangiz, @kasbpro_uz_bot botiga yozing va kodni ko\'rsating, yordam beramiz.',slow:'Urinishlar juda ko\'p. Bir daqiqa kuting.',setup:'To\'lov hali ulanmagan. Keyinroq urinib ko\'ring.',other:'Bu boshqa kasbning kodi, u yerda ham kurs ochildi.',net:'Aloqa yo\'q. Internetni tekshirib, yana urinib ko\'ring.'}
  }};
  function L(){return T[uz()?'uz':'ru']}
  function err(e){var x=L().e;return e&&e.known?(x[e.message]||x.net):x.net}
  var BOT='<a href="https://t.me/kasbpro_uz_bot" target="_blank" rel="noopener">@kasbpro_uz_bot</a>';

  // ---------- окно ----------
  var css='#kpay{position:fixed;inset:0;z-index:10000;background:rgba(8,16,24,.6);display:flex;align-items:flex-end;justify-content:center}'+
    '#kpay .w{background:var(--surface,#fff);color:var(--fg,#14212b);width:100%;max-width:480px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box;font-size:16px;line-height:1.45;outline:0}'+
    '@media(min-width:560px){#kpay{align-items:center}#kpay .w{border-radius:20px}}'+
    '#kpay h2{font-size:21px;line-height:1.25;margin:0 0 10px;padding-right:44px;text-transform:none;letter-spacing:0}#kpay p{margin:0 0 12px}#kpay ul{margin:0 0 14px;padding-left:20px}#kpay li{margin:5px 0}'+
    '#kpay .pr{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:0 0 14px}#kpay .pr b{font-size:28px}#kpay .pr span,#kpay .s{color:var(--muted,#5b6876);font-size:14px}'+
    '#kpay .btn{margin:0 0 10px}#kpay .x{float:right;width:44px;height:44px;margin:-8px -8px 0 0;border:0;background:none;color:inherit;font-size:26px;line-height:1;cursor:pointer}'+
    '#kpay input{width:100%;box-sizing:border-box;font:600 18px ui-monospace,monospace;letter-spacing:.05em;padding:13px;border-radius:12px;border:2px solid var(--line,#dfe5ea);background:var(--bg,#f3f5f7);color:inherit;margin:4px 0 10px;text-transform:uppercase}'+
    '#kpay .code{font:700 26px ui-monospace,monospace;letter-spacing:.06em;text-align:center;padding:14px;border-radius:12px;background:var(--bg,#f3f5f7);margin:0 0 12px;user-select:all}#kpay .er{color:var(--bad,#b42318);font-weight:600}#kpay a{color:inherit}'+
    '.kpcard{margin:0 0 12px;padding:14px}.kpcard p{margin:0 0 10px;font-size:15px}.kpmine{font-size:14px;color:var(--muted,#5b6876);text-align:center;margin:14px 0}.kpmine b{font-family:ui-monospace,monospace;color:var(--fg,inherit);user-select:all}[data-pay]{cursor:pointer}';
  function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}
  function $(s){return document.querySelector('#kpay '+s)}
  var last=null;
  function shut(){var w=document.getElementById('kpay');if(w){w.remove();if(last&&last.focus)last.focus()}}
  function win(html,title){
    if(!document.getElementById('kpay'))last=document.activeElement;
    shut();
    var w=el('<div id="kpay"><div class="w" role="dialog" aria-modal="true" aria-label="'+title+'" tabindex="-1"><button class="x" type="button" aria-label="'+L().close+'">×</button>'+html+'</div></div>');
    document.body.appendChild(w);
    w.onclick=function(e){if(e.target===w)shut()};$('.x').onclick=shut;$('.w').focus();
  }
  addEventListener('keydown',function(e){if(e.key==='Escape')shut()});

  function toSite(){
    var d={d:json(pfx+'_done',[]),g:json(pfx+'_grades',[])},c=code();if(/^KP-/.test(c))d.c=c;
    var h=btoa(JSON.stringify(d)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
    tg.openLink('https://kasbpro.uz/'+app+'/'+(test?'?oplata=test':'')+'#kp='+h);
  }
  function offer(){
    var t=L();
    if(inTg){win('<h2>'+t.card+'</h2><p>'+t.tgP+'</p><button class="btn" id="kgo" type="button">'+t.tgB+'</button>',t.card);$('#kgo').onclick=toSite;return}
    win('<h2>'+t.title+'</h2><ul>'+t.li.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><div class="pr"><b>'+t.price+'</b><span>'+t.once+'</span></div>'+
      '<button class="btn" id="kgo" type="button">'+t.pay+'</button><p class="er" id="ker" role="alert" hidden></p><button class="btn ghost" id="khave" type="button">'+t.have+'</button><p class="s">'+t.help+' '+BOT+'</p>',t.title);
    $('#kgo').onclick=function(){
      var b=this;b.disabled=true;b.textContent=t.paying;$('#ker').hidden=true;
      call('order',{app:app}).then(function(r){
        if(!/^https:\/\/my\.click\.uz\//.test(r.url))throw new Error('url');
        remember(r.order,r.token);location.href=r.url;
      }).catch(function(e){b.disabled=false;b.textContent=t.pay;$('#ker').textContent=err(e);$('#ker').hidden=false});
    };
    $('#khave').onclick=enter;
  }
  function enter(why){
    var t=L();
    win('<h2>'+t.have+'</h2><label for="kin">'+t.codeL+'</label><input id="kin" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KP-XXXX-XXXX"><p class="er" id="ker" role="alert" hidden></p><button class="btn" id="kgo" type="button">'+t.codeB+'</button><p class="s">'+t.help+' '+BOT+'</p>',t.have);
    var f=function(){
      var b=$('#kgo');b.disabled=true;$('#ker').hidden=true;
      call('open',{code:$('#kin').value}).then(function(r){save(r.app,r.code);if(r.app===app)location.reload();else{var e=new Error('other');e.known=true;throw e}})
        .catch(function(e){b.disabled=false;$('#ker').textContent=err(e);$('#ker').hidden=false});
    };
    if(typeof why==='string'&&t.e[why]){$('#ker').textContent=t.e[why];$('#ker').hidden=false}
    $('#kgo').onclick=f;$('#kin').onkeydown=function(e){if(e.key==='Enter')f()};$('#kin').focus();
  }
  function done(isGift){
    var t=L(),c=code();
    win('<h2>'+(isGift?t.giftT:t.okT)+'</h2><p>'+(isGift?t.giftP:t.okP)+'</p><div class="code">'+c+'</div><button class="btn" id="kcp" type="button">'+t.copy+'</button><button class="btn ghost" id="kgo" type="button">'+t.go+'</button>',t.okT);
    $('#kcp').onclick=function(){var b=this;try{navigator.clipboard.writeText(c).then(function(){b.textContent=t.copied},function(){})}catch(e){}};
    $('#kgo').onclick=shut;
  }

  // ---------- проверка оплаты после возврата ----------
  function check(n,loud){
    var list=orders();if(!list.length)return;
    Promise.all(list.map(function(o){
      return call('status',{order:o.o,token:o.t}).then(function(r){return r.state==='paid'?r.code:''})
        .catch(function(e){if(e.known&&(e.message==='order'||e.message==='off'||Date.now()-o.at>30*864e5))forget(o.o);return ''});
    })).then(function(codes){
      var c=codes.filter(Boolean)[0];
      if(c){save(app,c);del(OK);set('kp_chk_'+app,Date.now());set('kp_new_'+app,'1');location.reload();return}
      if(!loud)return;
      if(!orders().length)offer();else n>0?setTimeout(function(){check(n-1,true)},3000):notYet();
    });
  }
  function waiting(){var t=L();win('<h2>'+t.wait+'</h2><p>'+t.waitP+'</p>',t.wait);check(20,true)}
  function notYet(){
    var t=L();if(!document.getElementById('kpay'))return; // окно закрыли: не мешаем
    win('<h2>'+t.wait+'</h2><p>'+t.notYet+'</p><button class="btn" id="kgo" type="button">'+t.again+'</button><button class="btn ghost" id="kno" type="button">'+t.drop+'</button><p class="s">'+t.help+' '+BOT+'</p>',t.wait);
    $('#kgo').onclick=waiting;$('#kno').onclick=offer; // заказ не забываем: если деньги всё же придут, уровни откроются
  }
  P.open=function(){ // начал оплату меньше часа назад: сначала спросим, не оплачено ли уже
    var fresh=!inTg&&orders().some(function(o){return Date.now()-o.at<36e5});
    if(fresh){win('',L().wait);notYet()}else offer();
  };

  // ---------- вставка в приложение ----------
  function paint(){
    var home=document.querySelector('#app .level');if(!home)return;var t=L();
    if(!P.has()){
      document.querySelectorAll('[data-pay]').forEach(function(r){r.setAttribute('role','button');r.tabIndex=0});
      var row=document.querySelector('[data-pay]'),sec=row&&row.closest('.level');
      if(sec&&!document.querySelector('.kpcard'))sec.insertBefore(el('<div class="card kpcard"><p>'+(inTg?t.tgP:t.cardP)+'</p><button class="btn" type="button" data-kpopen>'+(inTg?t.tgB:t.cardB)+'</button></div>'),sec.querySelector('.list'));
    }else if(/^KP-/.test(code())&&!document.querySelector('.kpmine')){
      var r=document.querySelector('#reset');if(r)r.parentNode.insertBefore(el('<p class="kpmine">'+t.mine+' <b>'+code()+'</b></p>'),r);
    }
  }
  function onPay(e){
    if(P.has())return;
    var b=e.target.closest&&e.target.closest('[data-kpopen],[data-pay],#ng'); // #ng = «перейти к следующему уровню» после экзамена
    if(!b||(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' '))return;
    e.preventDefault();e.stopPropagation();last=b;
    if(inTg&&b.hasAttribute('data-kpopen'))toSite();else P.open();
  }
  addEventListener('click',onPay,true);addEventListener('keydown',onPay,true);

  function start(){
    var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
    var root=document.getElementById('app');if(root)new MutationObserver(paint).observe(root,{childList:true});
    paint();
    var why=get('kp_why_'+app);del('kp_why_'+app);
    if(why&&!code())enter(why); // доступ закрылся сам: объясняем, почему
    else if(get('kp_new_'+app)){del('kp_new_'+app);done(false)}
    else if(back&&!code())waiting();
    else if(!code())check(0,false); // оплатили и закрыли страницу раньше: тихо проверяем
    if(gift){var n=0,w=setInterval(function(){if(/^KP-/.test(code())){clearInterval(w);done(true)}else if(++n>20)clearInterval(w)},500)}
  }
  document.readyState==='loading'?addEventListener('DOMContentLoaded',start):start();
})();
