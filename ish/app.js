// Kasb Pro «Работа»: анкеты мастеров и вакансии. Сервер: igra-server/ish.js, сообщения в бот: Make 9343108.
(function(){
'use strict';
// Бета: собираем анкеты мастеров. Список анкет видит только Раиль (сервер отдаёт его в me.all), остальные видят свою. Кнопка «Ищу мастера» скрыта, вкладка «Вакансии» видна, только если вакансии есть.
// Когда анкет наберётся 20–30 и зовём работодателей: BETA=false здесь и в igra-server/ish.js, вернуть кнопку в меню бота (Make 8517556, модуль 4).
var BETA=true;
var API=window.ISH_API||'https://45-130-148-137.sslip.io/ish/', BOT='https://t.me/kasbpro_uz_bot?start=ish_';
// код: [рус, узб, приставка прогресса в localStorage, номера разрядов/уровней по порядку, 1 = уровни]
var P={
 elektrik:['Электрик','Elektrik','ep','23456'],santehnik:['Сантехник','Santexnik','sp','2345'],svarshik:['Сварщик','Payvandchi','sv','2345'],
 kafel:['Кафельщик','Kafelchi','kf','2345'],mebel:['Мебельщик','Mebelchi','mb','2345'],holod:['Мастер по кондиционерам','Konditsioner ustasi','hp','2345'],
 slabotochnik:['Слаботочник','Slabotochnik','sl','3456'],videonablyudenie:['Видеонаблюдение','Videokuzatuv','vn','3456'],optik:['Монтажник оптики','Optika montajchisi','op','3456'],sadovnik:['Садовник','Bog\'bon','sd','3456'],
 medsestra:['Медсестра / сиделка','Hamshira / parvarishchi','ms','123',1],
 avtoelektrik:['Автоэлектрик','Avtoelektrik','ae','2345'],avtomexanik:['Автомеханик','Avtomexanik','am','2345'],
 povar:['Повар','Oshpaz','pv','2345'],konditer:['Кондитер','Qandolatchi','kd','2345'],qassob:['Обвальщик мяса','Qassob','qs','2345'],
 modeler:['Швея / модельер','Tikuvchi / modelyer','mo','2345'],telefon:['Ремонт телефонов','Telefon ustasi','tf','2345'],
 bank:['Банковский кассир','Bank kassiri','bk','123',1],buhgalter:['Бухгалтер','Buxgalter','bh','123',1],oqituvchi:['Учитель начальных классов','Boshlang\'ich sinf o\'qituvchisi','','']};
var GROUPS=[['Стройка и ремонт','Qurilish va ta\'mir',['elektrik','santehnik','svarshik','kafel','mebel','holod','slabotochnik','videonablyudenie','optik','sadovnik']],
 ['Медицина и уход','Tibbiyot va parvarish',['medsestra']],['Авто','Avto',['avtoelektrik','avtomexanik']],['Кухня и продукты','Oshxona va oziq-ovqat',['povar','konditer','qassob']],
 ['Другие','Boshqalar',['modeler','telefon','bank','buhgalter','oqituvchi']]];
var R={tosh:['Ташкент','Toshkent'],toshv:['Ташкентская обл.','Toshkent viloyati'],and:['Андижан','Andijon'],bux:['Бухара','Buxoro'],far:['Фергана','Farg\'ona'],jiz:['Джизак','Jizzax'],nam:['Наманган','Namangan'],nav:['Навои','Navoiy'],qash:['Кашкадарья','Qashqadaryo'],qor:['Каракалпакстан','Qoraqalpog\'iston'],sam:['Самарканд','Samarqand'],sir:['Сырдарья','Sirdaryo'],sur:['Сурхандарья','Surxondaryo'],xor:['Хорезм','Xorazm']};
var D={bek:['Бектемир','Bektemir'],chil:['Чиланзар','Chilonzor'],mirob:['Мирабад','Mirobod'],mirz:['Мирзо-Улугбек','Mirzo Ulug\'bek'],olm:['Алмазар','Olmazor'],ser:['Сергели','Sergeli'],shay:['Шайхантахур','Shayxontohur'],uch:['Учтепа','Uchtepa'],yak:['Яккасарай','Yakkasaroy'],yan:['Янгихаёт','Yangihayot'],yash:['Яшнабад','Yashnobod'],yangi:['Юнусабад','Yunusobod']};
var T={
ru:{h1:'Работа и мастера',lead:'Оставьте анкету мастера, чтобы работодатели могли вас найти. Бесплатно, по всему Узбекистану.',beta:'Бета-версия',betat:'Раздел для тех, кто прошёл курс в Kasb Pro, и для мастеров с опытом. Если вам есть 18 лет, оставьте анкету. Сейчас мы собираем анкеты, потом пригласим работодателей. Если кто-то из них заинтересуется вами, бот напишет вам, и с вашего согласия мы вас свяжем. Другие посетители вашу анкету сейчас не видят.',iw:'Ищу работу',ij:'Ищу мастера',
 tw:'Мастера',tj:'Вакансии',tm:'Моё',allp:'Все профессии',allr:'Весь Узбекистан',fp:'Профессия',fr:'Где',
 exp:{0:'без опыта',1:'опыт до 3 лет',3:'опыт 3–5 лет',5:'опыт больше 5 лет'},exam:function(g,l){return 'Сдан экзамен в приложении: '+(l?'уровень ':'подготовка к разряду ')+g},
 dip:'Есть диплом или удостоверение (со слов мастера)',once:'Разовая работа',full:'Постоянная работа',
 now:'Загружаем…',neterr:'Не получилось загрузить. Проверьте интернет.',again:'Попробовать ещё раз',
 ewb:'Анкет здесь пока нет. Ваша может стать первой.',ew:'Здесь пока нет анкет. Оставьте вакансию: когда появится подходящий мастер, он её увидит.',ej:'Здесь пока нет вакансий. Заполните анкету, и бот пришлёт подходящую вакансию.',
 back:'‹ Назад',callw:'Предложить работу',apply:'Откликнуться',report:'Пожаловаться',repq:'Что не так? Напишите коротко.',repok:'Спасибо, проверим.',hide:'Скрыть этого человека (админ)',hideq:'Скрыть анкету и все вакансии этого человека?',
 needtg:'Продолжение откроется в Telegram, в боте Kasb Pro. Так мы знаем, что пишет настоящий человек, и ответ придёт туда же.',opentg:'Открыть в Telegram',
 fw:'Анкета мастера',fj:'Новая вакансия',fa:'Предложить работу',name:'Имя',namej:'Ваше имя или название фирмы',prof:'Профессия',profj:'Кто нужен',region:'Город или область',dist:'Район',distany:'Любой район',expl:'Опыт работы',
 about:'О себе',abouth:'Что умеете, где работали, когда можете выйти. Телефон здесь не пишите.',aboutp:'Например: меняю смесители и трубы, есть свой инструмент',
 phone:'Телефон',phonew:'На странице не показывается. Работодатель увидит его, только если вы согласитесь или сами откликнетесь.',phonej:'На странице не показывается. Его получит мастер, который согласится с вами говорить.',
 dipl:'У меня есть диплом или удостоверение по этой профессии',medn:'В клинику берут только с дипломом медколледжа. Без диплома подойдёт уход за больными и пожилыми на дому.',
 exn:'Экзамен по этой профессии на этом телефоне пока не сдан. Анкету можно сохранить и так, но с экзаменом она заметнее.',exgo:'Пройти уроки и экзамен',exy:'Добавим в анкету: ',
 notify:'Присылать мне подходящие вакансии в бот',agw:'Мне есть 18 лет. Сейчас анкету видит только команда Kasb Pro. Согласен(на), что после запуска раздела имя, профессия, район, опыт и рассказ о себе будут видны на этой странице, а телефон получит работодатель, с которым я соглашусь говорить.',
 agj:'Мне есть 18 лет. Согласен(на), что вакансия и имя будут видны всем, а телефон получат мастера, которые согласятся со мной говорить.',aga:'Согласен(на), что мастер увидит моё имя и сообщение, а если согласится говорить, то и телефон.',
 savew:'Сохранить анкету',savej:'Опубликовать вакансию',senda:'Отправить мастеру',wait:'Отправляем…',
 text:'Что нужно сделать',textj:'Опишите работу, график и где это. Телефон здесь не пишите.',textp:'Например: заменить проводку в двухкомнатной квартире',pay:'Оплата',payp:'Например: 300 000 сум в день',kind:'Какая работа',
 okw:'Анкета сохранена. Сейчас бета-версия: собираем анкеты и потом пригласим работодателей. Когда вам предложат работу, бот пришлёт сообщение.',okj:'Вакансия опубликована. Отклики придут в бот.',oka:'Отправлено. Если мастер согласится, бот пришлёт его телефон.',okap:'Отклик отправлен. Работодатель получил вашу анкету и телефон.',
 apq:'Работодатель получит вашу анкету и телефон. Отправить отклик?',needw:'Сначала заполните анкету: её увидит работодатель.',
 myw:'Моя анкета',edit:'Изменить',del:'Удалить анкету',delq:'Удалить анкету вместе с телефоном?',myj:'Мои вакансии',delj:'Закрыть вакансию',deljq:'Закрыть вакансию?',inb:'Вам предлагают работу',snt:'Кому я писал(а)',
 yes:'Согласиться и обменяться телефонами',no:'Не могу',st:{new:'Ждём ответа',yes:'Мастер согласен',no:'Мастер отказался',late:'Мастер не ответил'},sti:{yes:'Вы согласились',no:'Вы отказались',late:'Срок ответа прошёл'},
 off:'Скрыта с общей страницы. Сохраните её снова, чтобы показать.',nomy:'Здесь появятся ваша анкета, вакансии и ответы.',nomytg:'Ваша анкета, вакансии и ответы хранятся в Telegram.',
 how:'Как это работает',h:['Телефоны на странице не видны. Контакт передаётся, только когда мастер согласен.','Экзамен в Kasb Pro показывает, что человек прошёл уроки и готовится к официальному экзамену. Это не диплом и не официальный разряд.','Kasb Pro не проверяет анкеты и вакансии и не участвует в расчётах. Спросите об опыте и попросите документы.','Никогда не платите заранее за трудоустройство.'],
 fb:'Сообщить об ошибке или предложить идею',e:{name:'Напишите имя.',prof:'Выберите профессию.',region:'Выберите город или область.',phone:'Проверьте телефон: нужен номер Узбекистана, например 90 123 45 67.',agree:'Поставьте галочку согласия.',text:'Опишите работу чуть подробнее.',contact:'Уберите из текста телефон, ссылку или @имя: контакт передаётся отдельно, после согласия.',limit:'Слишком много обращений за день. Попробуйте завтра.',gone:'Этого объявления уже нет.',self:'Это ваше собственное объявление.',dup:'Вы уже отправляли. Дождитесь ответа в боте.',auth:'Telegram не подтвердил вход. Закройте страницу и откройте её снова из бота.',noworker:'Сначала заполните анкету.',bad:'Не получилось отправить. Проверьте интернет и попробуйте ещё раз.'}},
uz:{h1:'Ish va ustalar',lead:'Ish beruvchilar sizni topishi uchun usta anketasini qoldiring. Bepul, butun O\'zbekiston bo\'ylab.',beta:'Beta-versiya',betat:'Bo\'lim Kasb Pro kursini tugatganlar va tajribali ustalar uchun. 18 yoshga to\'lgan bo\'lsangiz, anketa qoldiring. Hozir anketalarni yig\'yapmiz, keyin ish beruvchilarni taklif qilamiz. Ulardan biri sizga qiziqsa, bot sizga yozadi va roziligingiz bilan sizni bog\'laymiz. Hozir boshqa odamlar anketangizni ko\'rmaydi.',iw:'Ish qidiryapman',ij:'Usta kerak',
 tw:'Ustalar',tj:'Vakansiyalar',tm:'Meniki',allp:'Barcha kasblar',allr:'Butun O\'zbekiston',fp:'Kasb',fr:'Qayerda',
 exp:{0:'tajribasiz',1:'3 yilgacha tajriba',3:'3–5 yil tajriba',5:'5 yildan ortiq tajriba'},exam:function(g,l){return 'Ilovada imtihon topshirgan: '+g+(l?'-daraja':'-razryadga tayyorgarlik')},
 dip:'Diplomi yoki guvohnomasi bor (o\'z so\'ziga ko\'ra)',once:'Bir martalik ish',full:'Doimiy ish',
 now:'Yuklanmoqda…',neterr:'Yuklab bo\'lmadi. Internetni tekshiring.',again:'Qayta urinish',
 ewb:'Bu yerda hali anketa yo\'q. Sizniki birinchi bo\'lishi mumkin.',ew:'Bu yerda hali anketa yo\'q. Vakansiya qoldiring: mos usta paydo bo\'lsa, uni ko\'radi.',ej:'Bu yerda hali vakansiya yo\'q. Anketani to\'ldiring, bot mos vakansiyani yuboradi.',
 back:'‹ Orqaga',callw:'Ish taklif qilish',apply:'Javob berish',report:'Shikoyat qilish',repq:'Nima noto\'g\'ri? Qisqacha yozing.',repok:'Rahmat, tekshiramiz.',hide:'Bu odamni yashirish (admin)',hideq:'Bu odamning anketasi va barcha vakansiyalari yashirilsinmi?',
 needtg:'Davomi Telegramda, Kasb Pro botida ochiladi. Shunda haqiqiy odam yozayotganini bilamiz, javob ham o\'sha yerga keladi.',opentg:'Telegramda ochish',
 fw:'Usta anketasi',fj:'Yangi vakansiya',fa:'Ish taklif qilish',name:'Ism',namej:'Ismingiz yoki firma nomi',prof:'Kasb',profj:'Kim kerak',region:'Shahar yoki viloyat',dist:'Tuman',distany:'Istalgan tuman',expl:'Ish tajribasi',
 about:'O\'zingiz haqingizda',abouth:'Nima qila olasiz, qayerda ishlagansiz, qachon ishga chiqa olasiz. Bu yerga telefon yozmang.',aboutp:'Masalan: smesitel va quvur almashtiraman, asbobim bor',
 phone:'Telefon',phonew:'Sahifada ko\'rinmaydi. Ish beruvchi uni faqat siz rozi bo\'lsangiz yoki o\'zingiz javob bersangiz ko\'radi.',phonej:'Sahifada ko\'rinmaydi. Uni siz bilan gaplashishga rozi bo\'lgan usta oladi.',
 dipl:'Bu kasb bo\'yicha diplomim yoki guvohnomam bor',medn:'Klinikaga faqat tibbiyot kolleji diplomi bilan olishadi. Diplomsiz uyda bemor va keksalarga qarash ishi mos keladi.',
 exn:'Bu telefonda ushbu kasb bo\'yicha imtihon hali topshirilmagan. Anketani shunday ham saqlash mumkin, lekin imtihon bilan u ko\'proq e\'tibor tortadi.',exgo:'Darslar va imtihonga o\'tish',exy:'Anketaga qo\'shamiz: ',
 notify:'Mos vakansiyalarni botga yuborib turing',agw:'Men 18 yoshga to\'lganman. Hozir anketani faqat Kasb Pro jamoasi ko\'radi. Bo\'lim to\'liq ishga tushgach, ismim, kasbim, tumanim, tajribam va o\'zim haqimdagi matn shu sahifada ko\'rinishiga, telefonimni esa men gaplashishga rozi bo\'lgan ish beruvchi olishiga roziman.',
 agj:'Men 18 yoshga to\'lganman. Vakansiya va ismim hammaga ko\'rinishiga, telefonimni esa men bilan gaplashishga rozi bo\'lgan ustalar olishiga roziman.',aga:'Usta ismim va xabarimni, gaplashishga rozi bo\'lsa, telefonimni ham ko\'rishiga roziman.',
 savew:'Anketani saqlash',savej:'Vakansiyani joylash',senda:'Ustaga yuborish',wait:'Yuborilmoqda…',
 text:'Nima qilish kerak',textj:'Ish, ish vaqti va joyini yozing. Bu yerga telefon yozmang.',textp:'Masalan: ikki xonali kvartirada elektr simlarini almashtirish',pay:'To\'lov',payp:'Masalan: kuniga 300 000 so\'m',kind:'Qanday ish',
 okw:'Anketa saqlandi. Hozir beta-versiya: anketalarni yig\'yapmiz, keyin ish beruvchilarni taklif qilamiz. Sizga ish taklif qilishsa, bot xabar yuboradi.',okj:'Vakansiya joylandi. Javoblar botga keladi.',oka:'Yuborildi. Usta rozi bo\'lsa, bot uning telefonini yuboradi.',okap:'Javobingiz yuborildi. Ish beruvchi anketangiz va telefoningizni oldi.',
 apq:'Ish beruvchi anketangiz va telefoningizni oladi. Yuborilsinmi?',needw:'Avval anketani to\'ldiring: uni ish beruvchi ko\'radi.',
 myw:'Mening anketam',edit:'O\'zgartirish',del:'Anketani o\'chirish',delq:'Anketa telefon bilan birga o\'chirilsinmi?',myj:'Mening vakansiyalarim',delj:'Vakansiyani yopish',deljq:'Vakansiya yopilsinmi?',inb:'Sizga ish taklif qilishmoqda',snt:'Men yozgan ustalar',
 yes:'Rozi bo\'lish va telefon almashish',no:'Qila olmayman',st:{new:'Javob kutilmoqda',yes:'Usta rozi',no:'Usta rad etdi',late:'Usta javob bermadi'},sti:{yes:'Siz rozi bo\'ldingiz',no:'Siz rad etdingiz',late:'Javob muddati o\'tdi'},
 off:'Umumiy sahifada yashirilgan. Ko\'rsatish uchun qayta saqlang.',nomy:'Bu yerda anketangiz, vakansiyalaringiz va javoblar ko\'rinadi.',nomytg:'Anketangiz, vakansiyalaringiz va javoblar Telegramda saqlanadi.',
 how:'Bu qanday ishlaydi',h:['Telefonlar sahifada ko\'rinmaydi. Kontakt faqat usta rozi bo\'lganda beriladi.','Kasb Pro imtihoni odam darslarni o\'tganini va rasmiy imtihonga tayyorlanayotganini ko\'rsatadi. Bu diplom ham, rasmiy razryad ham emas.','Kasb Pro anketa va vakansiyalarni tekshirmaydi, hisob-kitobda qatnashmaydi. Tajribasini so\'rang, hujjatlarini ko\'ring.','Ishga joylashish uchun hech qachon oldindan pul to\'lamang.'],
 fb:'Xato haqida yozish yoki g\'oya taklif qilish',e:{name:'Ismingizni yozing.',prof:'Kasbni tanlang.',region:'Shahar yoki viloyatni tanlang.',phone:'Telefonni tekshiring: O\'zbekiston raqami kerak, masalan 90 123 45 67.',agree:'Rozilik belgisini qo\'ying.',text:'Ishni biroz batafsilroq yozing.',contact:'Matndan telefon, havola yoki @nomni olib tashlang: kontakt alohida, rozilikdan keyin beriladi.',limit:'Bugun murojaatlar juda ko\'p. Ertaga urinib ko\'ring.',gone:'Bu e\'lon endi yo\'q.',self:'Bu sizning e\'loningiz.',dup:'Siz allaqachon yuborgansiz. Botda javobni kuting.',auth:'Telegram kirishni tasdiqlamadi. Sahifani yoping va botdan qayta oching.',noworker:'Avval anketani to\'ldiring.',bad:'Yuborib bo\'lmadi. Internetni tekshirib, qayta urinib ko\'ring.'}}};

var tg=window.Telegram&&window.Telegram.WebApp, init=tg&&tg.initData||'';
function lsGet(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var q=new URLSearchParams(location.search);
var lang=document.documentElement.lang==='uz'?'uz':(lsGet('ep_lang')||(init&&tg.initDataUnsafe&&tg.initDataUnsafe.user&&tg.initDataUnsafe.user.language_code)||'ru');
if(lang!=='uz')lang='ru';
var data=null,me=null,scr={n:'home'},tab='w',fp=P[q.get('p')]?q.get('p'):'',fr='',notice='';
var $=function(s,r){return (r||document).querySelector(s)},main=$('#app');
var t=function(){return T[lang]},li=function(){return lang==='uz'?1:0};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})};
var pn=function(p){return P[p]?P[p][li()]:''};
var place=function(x){return (R[x.region]||['',''])[li()]+(D[x.district]?', '+D[x.district][li()]:'')};
var exam=function(x){return x.grades&&x.grades.length?t().exam(x.grades.join(', '),P[x.prof]&&P[x.prof][4]):''};
function myGrades(p){var g=P[p]&&P[p][2]&&lsGet(P[p][2]+'_grades');return Array.isArray(g)?g.map(function(i){return P[p][3].charAt(+i)}).filter(Boolean).sort():[]}
function call(cmd,b){b=b||{};b.init=init;b.lang=lang;
 return fetch(API+cmd,{method:'POST',body:JSON.stringify(b)}).then(function(r){return r.json()}).catch(function(){return {ok:0,err:'bad'}})}
function loadList(){return fetch(API+'list').then(function(r){return r.json()}).then(function(d){if(!d||!d.workers)throw 0;data=d}).catch(function(){data=data||{fail:1}})}
function loadMe(){return init?call('me').then(function(r){if(r.ok)me=r}):Promise.resolve()}
function ask(msg,cb){if(tg&&init&&tg.showConfirm&&(!tg.isVersionAtLeast||tg.isVersionAtLeast('6.2')))tg.showConfirm(msg,function(y){if(y)cb()});else if(window.confirm(msg))cb()}

function opts(o,sel,first){return (first!=null?'<option value="">'+esc(first)+'</option>':'')+Object.keys(o).map(function(k){return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(o[k][li()])+'</option>'}).join('')}
function profOpts(sel,first){return '<option value="">'+esc(first)+'</option>'+GROUPS.map(function(g){return '<optgroup label="'+esc(g[li()])+'">'+g[2].map(function(k){return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(pn(k))+'</option>'}).join('')+'</optgroup>'}).join('')}

function rowW(w){var L=t(),x=exam(w);return '<button type="button" class="item" data-w="'+esc(w.id)+'"><b>'+esc(pn(w.prof))+'</b><span>'+esc(w.name+' · '+place(w)+' · '+L.exp[w.exp])+'</span>'+(x?'<span class="ex">'+esc(x)+'</span>':'')+(w.about?'<span class="tx">'+esc(w.about)+'</span>':'')+'</button>'}
function rowJ(j){var L=t();return '<button type="button" class="item" data-j="'+esc(j.id)+'"><b>'+esc(pn(j.prof))+'</b><span>'+esc(place(j)+' · '+L[j.kind]+(j.pay?' · '+j.pay:''))+'</span><span class="tx">'+esc(j.text)+'</span></button>'}
var seeW=function(){return !BETA||!!(me&&me.admin)}, workers=function(){return me&&me.all||data&&data.workers||[]};
function listHtml(){
 var L=t();if(!data)return '<p class="empty">'+L.now+'</p>';
 if(data.fail)return '<div class="empty">'+L.neterr+'<button type="button" class="btn o" data-a="reload">'+L.again+'</button></div>';
 var a=(tab==='w'?workers():data.jobs).filter(function(x){return (!fp||x.prof===fp)&&(!fr||x.region===fr)});
 if(!a.length)return '<div class="empty">'+(tab==='w'?(BETA?L.ewb:L.ew):L.ej)+'<button type="button" class="btn o" data-a="'+(tab==='w'&&!BETA?'job':'worker')+'">'+(tab==='w'&&!BETA?L.ij:L.iw)+'</button></div>';
 return a.map(tab==='w'?rowW:rowJ).join('');
}
function mineHtml(){
 var L=t(),h='';if(!init)return '<div class="empty">'+L.nomytg+'<a class="btn o" href="'+BOT+'my">'+L.opentg+'</a></div>';
 if(!me)return '<p class="empty">'+L.now+'</p>';
 if(me.inbox.length)h+='<h3>'+L.inb+'</h3>'+me.inbox.map(function(r){return '<div class="item"><b>'+esc(r.name)+'</b><span class="full">'+esc(r.text)+'</span>'+(r.st==='new'?'<button type="button" class="btn" data-yes="'+r.id+'">'+L.yes+'</button><button type="button" class="btn q" data-no="'+r.id+'">'+L.no+'</button>':'<span>'+L.sti[r.st]+'</span>'+(r.contact?'<span class="contact">'+esc(r.contact)+'</span>':''))+'</div>'}).join('');
 if(me.worker)h+='<h3>'+L.myw+'</h3><div class="item"><b>'+esc(pn(me.worker.prof))+'</b><span>'+esc(me.worker.name+' · '+place(me.worker)+' · '+me.worker.phone)+'</span>'+(me.worker.live?'':'<span>'+L.off+'</span>')+'<button type="button" class="btn o" data-a="worker">'+L.edit+'</button><button type="button" class="btn d" data-a="wdel">'+L.del+'</button></div>';
 if(me.jobs.length)h+='<h3>'+L.myj+'</h3>'+me.jobs.map(function(j){return '<div class="item"><b>'+esc(pn(j.prof))+'</b><span class="tx">'+esc(j.text)+'</span><button type="button" class="btn d" data-jdel="'+j.id+'">'+L.delj+'</button></div>'}).join('');
 if(me.sent.length)h+='<h3>'+L.snt+'</h3>'+me.sent.map(function(r){return '<div class="item"><b>'+esc(r.name+', '+pn(r.prof))+'</b><span>'+L.st[r.st]+'</span>'+(r.contact?'<span class="contact">'+esc(r.contact)+'</span>':'')+'</div>'}).join('');
 return h||'<p class="empty">'+L.nomy+'</p>';
}
function betaBox(){var L=t();return BETA?'<section class="beta"><b>'+L.beta+'</b><p>'+esc(L.betat)+'</p></section>':''}
function home(){
 var cur=tab==='w'&&!seeW()?'m':tab; // не меняем tab: до ответа сервера ещё неизвестно, Раиль ли это
 var L=t(),n=me?me.inbox.filter(function(r){return r.st==='new'}).length:0,tb=function(k,x){return '<button type="button" role="tab" aria-selected="'+(cur===k)+'" data-tab="'+k+'">'+x+'</button>'};
 return (notice?'<p class="msg ok" role="status">'+esc(notice)+'</p>':'')+betaBox()+'<div class="tabs" role="tablist">'+(seeW()?tb('w',L.tw):'')+(!BETA||cur==='j'||(data&&data.jobs&&data.jobs.length)?tb('j',L.tj):'')+tb('m',L.tm+(n?'<em>'+n+'</em>':''))+'</div>'+
 (cur==='m'?'<div>'+mineHtml()+'</div>':'<div class="filters"><label>'+L.fp+'<select id="fp">'+profOpts(fp,L.allp)+'</select></label><label>'+L.fr+'<select id="fr">'+opts(R,fr,L.allr)+'</select></label></div><div id="list">'+listHtml()+'</div>')+
 '<section class="how"><h2>'+L.how+'</h2>'+L.h.map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+'<button type="button" class="link" data-a="fb">'+L.fb+'</button></section>';
}
var back=function(){return '<button type="button" class="link" data-a="home">'+t().back+'</button>'};
function gate(code){var L=t();return '<div class="box"><p>'+L.needtg+'</p><a class="btn" href="'+BOT+code+'">'+L.opentg+'</a></div>'}
function find(k,id){return (k==='workers'?workers():(data&&data[k])||[]).filter(function(x){return x.id===id})[0]}
function foot(k,id){return '<button type="button" class="link" data-rep="'+k+id+'">'+t().report+'</button>'+(me&&me.admin?'<button type="button" class="btn d" data-hide="'+k+id+'">'+t().hide+'</button>':'')}
function viewW(){
 var L=t(),w=find('workers',scr.id);if(!data)return '<p class="empty">'+L.now+'</p>';if(!w)return back()+'<p class="empty">'+(data.fail?L.neterr:L.e.gone)+'</p>';
 var x=exam(w);
 return back()+'<div class="box"><h2>'+esc(pn(w.prof))+'</h2><p>'+esc(w.name+' · '+place(w)+' · '+L.exp[w.exp])+'</p>'+(x?'<p class="ex">'+esc(x)+'</p>':'')+(w.dip?'<p>'+L.dip+'</p>':'')+(w.about?'<p class="full">'+esc(w.about)+'</p>':'')+'</div>'+
 (init?'<h2>'+L.fa+'</h2>'+askForm():gate('w'+w.id))+(init?foot('w',w.id):'');
}
function viewJ(){
 var L=t(),j=find('jobs',scr.id);if(!data)return '<p class="empty">'+L.now+'</p>';if(!j)return back()+'<p class="empty">'+(data.fail?L.neterr:L.e.gone)+'</p>';
 return back()+'<div class="box"><h2>'+esc(pn(j.prof))+'</h2><p>'+esc(j.name+' · '+place(j)+' · '+L[j.kind])+'</p>'+(j.pay?'<p><b>'+esc(j.pay)+'</b></p>':'')+'<p class="full">'+esc(j.text)+'</p></div>'+
 (init?(me&&!me.worker?'<p>'+L.needw+'</p><button type="button" class="btn" data-a="worker">'+L.fw+'</button>':'<button type="button" class="btn" data-apply="'+esc(j.id)+'">'+L.apply+'</button>')+'<p class="msg" role="alert"></p>'+foot('j',j.id):gate('j'+j.id));
}
var chk=function(n,x,on){return '<label class="chk"><input type="checkbox" name="'+n+'"'+(on?' checked':'')+'><span>'+x+'</span></label>'};
var end=function(b){return '<p class="msg" role="alert"></p><button class="btn">'+b+'</button></form>'};
function who(o,phoneHint,nameL){var L=t();return '<label>'+nameL+'<input name="name" maxlength="40" autocomplete="name" value="'+esc(o.name)+'"></label><label>'+L.phone+'<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="+998 90 123 45 67" value="'+esc(o.phone)+'"><small>'+phoneHint+'</small></label>'}
function where(o){var L=t();return '<label>'+L.region+'<select name="region">'+opts(R,o.region,'—')+'</select></label><label data-dist'+(o.region==='tosh'?'':' hidden')+'>'+L.dist+'<select name="district">'+opts(D,o.district,L.distany)+'</select></label>'}
var draft=function(){return lsGet('ish_me')||{}};
function askForm(){var L=t(),d=draft();return '<form data-f="ask" novalidate><label>'+L.text+'<textarea name="text" maxlength="500" placeholder="'+esc(L.textp)+'"></textarea><small>'+L.textj+'</small></label>'+who(d,L.phonej,L.namej)+chk('agree',L.aga)+end(L.senda)}
function exHtml(p){var L=t(),g=p?grades(p):[];return !p?'':(p==='medsestra'?'<p class="hint">'+L.medn+'</p>':'')+(g.length?'<p class="ex">'+L.exy+esc(exam({prof:p,grades:g}))+'</p>':'<p class="hint">'+L.exn+'</p><a class="link" href="/'+p+'/">'+L.exgo+'</a>')}
function grades(p){var g=myGrades(p),o=me&&me.worker&&me.worker.prof===p?me.worker.grades:[];return g.concat(o.filter(function(x){return g.indexOf(x)<0})).sort()}
function formW(){
 var L=t();if(!init)return back()+'<h2>'+L.fw+'</h2>'+betaBox()+gate('me'+(scr.p||''));
 if(!me)return '<p class="empty">'+L.now+'</p>';
 var o=me.worker||Object.assign({prof:scr.p||fp,exp:'0',notify:true},draft()),e={};Object.keys(L.exp).forEach(function(k){e[k]=[T.ru.exp[k],T.uz.exp[k]]});
 return back()+'<h2>'+L.fw+'</h2>'+betaBox()+'<form data-f="worker" novalidate><label>'+L.prof+'<select name="prof">'+profOpts(o.prof,'—')+'</select></label><div id="ex">'+exHtml(o.prof)+'</div>'+where(o)+'<label>'+L.expl+'<select name="exp">'+opts(e,String(o.exp))+'</select></label>'+chk('dip',L.dipl,o.dip)+
 '<label>'+L.about+'<textarea name="about" maxlength="400" placeholder="'+esc(L.aboutp)+'">'+esc(o.about)+'</textarea><small>'+L.abouth+'</small></label>'+who(o,L.phonew,L.name)+chk('notify',L.notify,o.notify!==false)+chk('agree',L.agw)+end(L.savew);
}
function formJ(){
 var L=t();if(!init)return back()+'<h2>'+L.fj+'</h2>'+gate('job');
 var o=Object.assign({},draft(),{prof:fp});
 return back()+'<h2>'+L.fj+'</h2><form data-f="job" novalidate><label>'+L.profj+'<select name="prof">'+profOpts(o.prof,'—')+'</select></label>'+where(o)+'<label>'+L.kind+'<select name="kind"><option value="full">'+L.full+'</option><option value="once">'+L.once+'</option></select></label><label>'+L.text+'<textarea name="text" maxlength="600" placeholder="'+esc(L.textp)+'"></textarea><small>'+L.textj+'</small></label><label>'+L.pay+'<input name="pay" maxlength="60" placeholder="'+esc(L.payp)+'"></label>'+who(o,L.phonej,L.namej)+chk('agree',L.agj)+end(L.savej);
}
function render(keep){
 var L=t();document.documentElement.lang=lang;$('header').classList.toggle('small',scr.n!=='home');
 $('#h1').textContent=L.h1;$('#lead').textContent=L.lead;$('#bw').textContent=L.iw;$('#bj').textContent=L.ij;$('#hero').hidden=scr.n!=='home';$('#bj').hidden=BETA;$('.two').classList.toggle('one',BETA);
 document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===lang)});
 main.innerHTML={home:home,w:viewW,j:viewJ,worker:formW,job:formJ}[scr.n]();
 if(!keep)window.scrollTo(0,0);
 if(tg&&init&&tg.BackButton){try{scr.n==='home'?tg.BackButton.hide():tg.BackButton.show()}catch(e){}}
}
function go(n,id,p){notice='';scr={n:n,id:id,p:p};render()}
function done(r,msg,tb){me=r;tab=tb;scr={n:'home'};notice=msg;render();loadList().then(function(){render(true)});try{tg.HapticFeedback.notificationOccurred('success')}catch(e){}}
function say(m,ok){var x=$('.msg:last-of-type',main)||$('.msg',main);if(x){x.className='msg '+(ok?'ok':'bad');x.textContent=m;x.scrollIntoView({block:'center'})}else window.alert(m)}
function act(cmd,b,cb){call(cmd,b).then(function(r){if(r.ok)cb(r);else say(t().e[r.err]||t().e.bad)})}

document.addEventListener('click',function(ev){
 var b=ev.target.closest('button');if(!b)return;var d=b.dataset,L=t();
 if(d.l){lang=d.l;lsSet('ep_lang',lang);render(true);return}
 if(d.tab){tab=d.tab;notice='';render(true);if(tab==='m')loadMe().then(function(){if(tab==='m'&&scr.n==='home')render(true)});return}
 if(d.w)return go('w',d.w);if(d.j)return go('j',d.j);
 if(d.a==='reload'){data=null;render(true);loadList().then(function(){render(true)});return}
 if(d.a==='fb'){if(window.KasbFeedback)window.KasbFeedback();return}
 if(d.a==='wdel')return ask(L.delq,function(){act('workerDel',{},function(r){try{localStorage.removeItem('ish_me')}catch(e){}done(r,'','m')})});
 if(d.a)return go(d.a);
 if(d.jdel)return ask(L.deljq,function(){act('jobDel',{id:d.jdel},function(r){done(r,'','m')})});
 if(d.yes||d.no){b.disabled=true;act('answer',{id:d.yes||d.no,yes:!!d.yes},function(r){me=r;render(true)});return}
 if(d.apply)return ask(L.apq,function(){b.disabled=true;call('apply',{id:d.apply}).then(function(r){b.disabled=false;if(r.ok){me=r;b.hidden=true;say(t().okap,1)}else say(t().e[r.err]||t().e.bad)})});
 if(d.rep){var x=window.prompt(L.repq);if(x&&x.trim())act('report',{kind:d.rep.charAt(0),id:d.rep.slice(1),text:x},function(){b.textContent=t().repok;b.disabled=true});return}
 if(d.hide)return ask(L.hideq,function(){act('hide',{kind:d.hide.charAt(0),id:d.hide.slice(1)},function(r){done(r,'','w')})});
});
document.addEventListener('change',function(ev){
 var e=ev.target;if(e.id==='fp'||e.id==='fr'){if(e.id==='fp')fp=e.value;else fr=e.value;$('#list').innerHTML=listHtml();return}
 if(e.name==='region'){$('[data-dist]').hidden=e.value!=='tosh'}
 if(e.name==='prof'&&$('#ex'))$('#ex').innerHTML=exHtml(e.value);
});
document.addEventListener('submit',function(ev){
 var f=ev.target,k=f.dataset.f;if(!k)return;ev.preventDefault();var b={},L=t();
 Array.prototype.forEach.call(f.elements,function(e){if(e.name)b[e.name]=e.type==='checkbox'?e.checked:e.value.trim()});
 var bad=k!=='ask'&&!b.prof?'prof':k!=='ask'&&!b.region?'region':k!=='worker'&&b.text.length<10?'text':b.name.length<2?'name':!/^(998)?\d{9}$/.test(b.phone.replace(/\D/g,''))?'phone':!b.agree?'agree':'';
 if(bad){say(L.e[bad]);var fe=f.elements[bad];if(fe)fe.focus();return}
 if(k==='worker')b.grades=grades(b.prof);if(k==='ask')b.id=scr.id;
 lsSet('ish_me',Object.assign(draft(),{name:b.name,phone:b.phone},b.region?{region:b.region,district:b.district}:{}));
 var btn=$('button.btn',f),old=btn.textContent;btn.disabled=true;btn.textContent=L.wait;
 call(k,b).then(function(r){if(r.ok)return done(r,t()[{worker:'okw',job:'okj',ask:'oka'}[k]],{worker:'w',job:'j',ask:'m'}[k]);btn.disabled=false;btn.textContent=old;say(t().e[r.err]||t().e.bad)});
});

// куда открыть: ?go=… из бота (me, me<профессия>, job, my, w<id>, j<id>) или прямые ссылки из сообщений
var g=q.get('go')||'';
if(q.get('w'))scr={n:'w',id:q.get('w')};else if(q.get('j'))scr={n:'j',id:q.get('j')};
else if(q.get('r')||q.get('my')||g==='my')tab='m';
else if(g==='job')scr={n:'job'};else if(/^me/.test(g))scr={n:'worker',p:P[g.slice(2)]?g.slice(2):''};
else if(/^w./.test(g))scr={n:'w',id:g.slice(1)};else if(/^j./.test(g))scr={n:'j',id:g.slice(1)};
if(tg){try{tg.ready();tg.expand();tg.BackButton.onClick(function(){go('home')})}catch(e){}}
render();
Promise.all([loadList(),loadMe()]).then(function(){var f=$('form',main);if(!(f&&f.contains(document.activeElement)))render(true)});
})();
