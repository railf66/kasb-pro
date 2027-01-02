// Собрано site/build.py (исходники: папка проекта kasb-pro/nastavnitsa). Наставница «Медсестра Pro», её зовёт app.js
// тексты наставницы, вопросы с ответами и список записей голоса
window.NAST_DATA={
 "rec": [
  "name.ru",
  "name.uz",
  "cert.ru",
  "cert.uz",
  "ask.ru",
  "ask.uz",
  "bye.ru",
  "bye.uz",
  "quest.ru",
  "quest.uz",
  "card.ru",
  "card.uz",
  "cvask.ru",
  "cvask.uz",
  "cv.ru",
  "cv.uz",
  "way.ru",
  "way.uz",
  "talk.ru",
  "talk.uz"
 ],
 "lines": {
  "name": {
   "ru": "Здравствуйте! Я ваша виртуальная наставница. Вы сдали экзамен, и я очень рада за вас. Как вас зовут? Я впишу имя в свидетельство.",
   "uz": "Assalomu alaykum! Men sizning virtual ustozingizman. Siz imtihondan o'tdingiz, juda xursandman. Ismingiz nima? Uni guvohnomaga yozaman."
  },
  "cert": {
   "ru": "Поздравляю вас от всей души! Вы прошли все уроки и сдали экзамен. Вручаю вам свидетельство о прохождении курса. Вы хорошо поработали!",
   "uz": "Sizni chin dildan tabriklayman! Barcha darslarni o'tdingiz va imtihonni topshirdingiz. Sizga kursni o'tganlik haqida guvohnoma topshiraman. Yaxshi mehnat qildingiz!"
  },
  "ask": {
   "ru": "И последнее. Что ещё вы хотите узнать, чего не хватило в уроках? Напишите пожелание, я передам его создателю курса.",
   "uz": "Va oxirgisi. Yana nimani bilishni xohlaysiz, darslarda nima yetishmadi? Taklifingizni yozing, kurs muallifiga yetkazaman."
  },
  "bye": {
   "ru": "Спасибо! Ваш ответ обязательно прочитают. До встречи на следующих уроках!",
   "uz": "Rahmat! Javobingizni albatta o'qishadi. Keyingi darslarda ko'rishguncha!"
  },
  "quest": {
   "ru": "А теперь спросите меня о работе в больнице. Можно задать три вопроса: про уход, гигиену и первую помощь. Лекарства и диагнозы я не назначаю, это делает врач.",
   "uz": "Endi mendan hamshira ishi haqida so'rang. Uchta savol berish mumkin: parvarish, gigiyena va birinchi yordam haqida. Dori va tashxisni men emas, shifokor belgilaydi."
  },
  "card": {
   "ru": "А это вам от меня: открытка с вашим именем. Сохраните её на память!",
   "uz": "Sizga mendan esdalik: ismingiz yozilgan otkritka. Saqlab qo'ying!"
  },
  "cvask": {
   "ru": "Вы уже знаете, как ухаживать за больными. Давайте соберём резюме. Ответьте на несколько вопросов, остальное я напишу сама.",
   "uz": "Siz endi bemorga qanday qarashni bilasiz. Keling, rezyume tuzamiz. Bir nechta savolga javob bering, qolganini o'zim yozaman."
  },
  "cv": {
   "ru": "Готово! Проверьте, всё ли верно. Эту страницу можно отправить в клинику или показать на встрече.",
   "uz": "Tayyor! Hammasi to'g'rimi, tekshirib chiqing. Bu sahifani klinikaga yuborish yoki suhbatda ko'rsatish mumkin."
  },
  "way": {
   "ru": "Вы прошли весь путь, все три уровня. Я горжусь вами! Этот плакат вам на память.",
   "uz": "Siz butun yo'lni, uchala darajani bosib o'tdingiz. Siz bilan faxrlanaman! Bu plakat sizga esdalik."
  },
  "talk": {
   "ru": "А теперь подготовимся к собеседованию. Сначала ответьте вслух сами, потом посмотрите мой пример.",
   "uz": "Endi ish suhbatiga tayyorlanamiz. Avval o'zingiz ovoz chiqarib javob bering, keyin mening namunamni ko'ring."
  },
  "a1": {
   "ru": "Нет. По правилам Узбекистана рабочую форму стирает клиника, дома её стирать запрещено. Грязную сдайте там, где скажет дежурная медсестра, на смену наденьте чистую. В форме не выходите на улицу, а свою одежду держите в другом шкафу.",
   "uz": "Yo'q. O'zbekiston qoidalariga ko'ra ish kiyimini klinika yuvadi, uyda yuvish taqiqlangan. Kirini navbatchi hamshira aytgan joyga topshiring, smenaga toza kiyim kiying. Ish kiyimida ko'chaga chiqmang, o'z kiyimingizni boshqa shkafda saqlang."
  },
  "a2": {
   "ru": "Пока болеете, на смену не выходите и сообщите дежурной медсестре. Центр CDC в США советует вернуться, когда прошло хотя бы 3 дня от начала болезни, сутки нет температуры без жаропонижающих и вам лучше. До конца 7-го дня болезни носите маску. В вашей клинике срок может быть другим.",
   "uz": "Kasal bo'lsangiz, smenaga chiqmang va navbatchi hamshiraga xabar bering. AQShning Kasalliklarni nazorat qilish markazi (CDC) shunday maslahat beradi: kasallik boshlanganidan keyin kamida 3 kun o'tsa, isitma tushiradigan dori ichmasdan bir sutka isitma chiqmasa va ahvolingiz yaxshilansa, ishga qaytish mumkin. Kasallikning 7-kuni oxirigacha niqob taqing. Klinikangizda muddat boshqacha bo'lishi mumkin."
  },
  "a3": {
   "ru": "Сразу 103, если трудно дышать, человека не разбудить, он путается или у него судороги. Водкой и спиртом не обтирайте: от этого бывает озноб, а ребёнка спирт может отравить через кожу. Ледяной водой тоже не обтирайте. Давайте больше пить, запишите температуру и скажите врачу.",
   "uz": "Nafas olishi qiyin bo'lsa, uyg'otib bo'lmasa, gaplari chalkashsa yoki tutqanoq tutsa, darhol 103 ga qo'ng'iroq qiling. Aroq va spirt bilan artmang: bundan odam qaltiraydi, bolani esa spirt teri orqali zaharlashi mumkin. Muzdek suv bilan ham artmang. Ko'proq suyuqlik ichiring, haroratini yozib qo'ying va shifokorga ayting."
  },
  "a4": {
   "ru": "Днём перед сменой поспите хотя бы полтора часа. Первую половину ночи будьте на ярком свету. Если на смене это разрешено, в перерыв вздремните около 30 минут и дайте себе время проснуться. Если клонит в сон, за руль не садитесь.",
   "uz": "Smenadan oldin kunduzi kamida bir yarim soat uxlab oling. Tunning birinchi yarmida yorug' joyda ishlang. Smenada ruxsat etilsa, tanaffusda 30 daqiqacha uxlab oling va o'zingizga kelishga vaqt qoldiring. Uyqungiz kelib tursa, mashina haydamang."
  },
  "a5": {
   "ru": "ВОЗ советует медработникам прививку от гепатита B, если возможен контакт с кровью, от гриппа каждый год и защиту от кори. Есть и другие. Какие нужны вам, решит врач по вашей прививочной карте.",
   "uz": "JSST tibbiyot xodimlariga har yili grippga qarshi emlanishni maslahat beradi. Qon bilan ishlasangiz, gepatit B ga qarshi ham emlanish kerak. Qizamiqdan ham himoyalangan bo'lish kerak. Boshqa emlashlar ham bor. Sizga qaysi biri kerakligini shifokor emlash kartangizga qarab aytadi."
  },
  "b1": {
   "ru": "Говорите спокойно, не спорьте и не приказывайте. Скажите: «Я вижу, что вы волнуетесь». Не подходите близко, выход держите свободным. Не успокаивается: уходите, зовите охрану и расскажите дежурной медсестре.",
   "uz": "Xotirjam gapiring, bahslashmang, buyruq bermang. «Xavotir olayotganingizni ko'rib turibman», deng. Juda yaqin bormang, chiqish yo'li ochiq tursin. Tinchlanmasa, chiqib keting, qo'riqchini chaqiring va navbatchi hamshiraga ayting."
  },
  "b2": {
   "ru": "Сразу 103, если в рвоте кровь, она похожа на кофейную гущу или зелёная. Если этого нет, давайте пить понемногу, но часто, еду маленькими порциями. Уберите сильные запахи, рядом не готовьте. Рвота дольше суток, сухой язык, мало мочи или боль в животе: скажите врачу.",
   "uz": "Qusug'ida qon bo'lsa, qusug'i qahva quyqasiga o'xshasa yoki yashil bo'lsa, darhol 103 ga qo'ng'iroq qiling. Bunday bo'lmasa, suvni oz-ozdan, lekin tez-tez ichiring, ovqatni ham oz-ozdan bering. O'tkir hidlarni yo'qoting, yonida ovqat pishirmang. Bir sutkadan ko'p qussa, tili qurisa, siydigi kamaysa yoki qorni og'risa, shifokorga ayting."
  },
  "b3": {
   "ru": "Мойте недолго, прохладной или чуть тёплой водой и мылом без запаха. Потом нанесите увлажняющий крем без отдушек. Ногти держите короткими. Зуд по всему телу, новая сыпь или нет улучшения: покажите врачу.",
   "uz": "Salqin yoki iliq suv va hidsiz sovun bilan yuving, uzoq cho'zmang. Keyin terini namlaydigan hidsiz krem suring. Tirnoqlari kalta bo'lsin. Butun badani qichisa, yangi toshma chiqsa yoki yaxshilanmasa, shifokorga ko'rsating."
  },
  "b4": {
   "ru": "Днём старайтесь не давать ему дремать. За 6 часов до сна уберите чай и кофе, поздно вечером не кормите плотно. Перед сном уберите телефон и телевизор, в палате пусть будет темно и тихо. Не помогает: скажите врачу.",
   "uz": "Kunduzi uxlatmaslikka harakat qiling. Uyquga 6 soat qolganidan keyin choy va qahva bermang, kechasi ko'p ovqat yedirmang. Uyqudan oldin telefonni olib qo'ying, televizorni o'chiring, palata qorong'i va tinch bo'lsin. Yordam bermasa, shifokorga ayting."
  },
  "b5": {
   "ru": "Будьте рядом, держите за руку, выслушайте, если он хочет говорить. Смачивайте губы и рот, кожа пусть будет чистой и сухой. Поворачивайте хотя бы каждые 2 часа. Ест совсем мало: в это время так бывает. Если ему больно, сразу скажите врачу.",
   "uz": "Yonida bo'ling, qo'lidan ushlang, gapirgisi kelsa, tinglang. Labi va og'zini namlab turing, terisi toza va quruq bo'lsin. Kamida har 2 soatda boshqa yonboshiga o'girib yotqizing. Bu vaqtda juda kam ovqat yeyishi odatiy hol. Og'rig'i bo'lsa, darhol shifokorga ayting."
  },
  "c1": {
   "ru": "Сразу 103, если это первый приступ, трудно говорить, нет ингалятора, он не помогает или становится хуже. Посадите человека прямо и успокойте. Помогите ему взять свой ингалятор и вдохнуть из него так, как назначил врач. Не уходите от него.",
   "uz": "Astma birinchi marta tutgan bo'lsa, gapirishi qiyin bo'lsa, ingalyatori bo'lmasa, ingalyator yordam bermasa yoki ahvoli og'irlashsa, darhol 103 ga qo'ng'iroq qiling. Odamni tik o'tqazing va tinchlantiring. O'zining ingalyatorini qo'liga bering va undan shifokor aytganidek nafas olishiga yordam bering. Yonidan ketmang."
  },
  "c2": {
   "ru": "Сразу 103, если отекают губы, язык или горло, трудно дышать или глотать, человек теряет сознание. Если этого нет, сдвиньте жало вбок ногтем или краем карты. Пинцетом не берите: он может выдавить яд в кожу. Промойте с мылом и приложите холод через ткань до 20 минут. Ужалила в рот, горло или много раз: срочно к врачу.",
   "uz": "Labi, tili yoki tomog'i shishsa, nafas olishi yoki yutishi qiyin bo'lsa, hushidan ketsa, darhol 103 ga qo'ng'iroq qiling. Bunday bo'lmasa, nishni tirnoq yoki plastik karta cheti bilan yonga surib chiqaring. Pinset ishlatmang: u zaharni teri ichiga siqib yuborishi mumkin. Ari chaqqan joyni sovunlab yuving, matoga o'ralgan sovuq narsani ko'pi bilan 20 daqiqa bosib turing. Og'zidan, tomog'idan yoki ko'p joyidan chaqqan bo'lsa, tezda shifokorga boring."
  },
  "c3": {
   "ru": "Сразу 103, если был хруст, нога кривая, немеет, холодная или кожа стала синей или серой. Если этого нет, нужен покой, холод через полотенце до 20 минут, бинт для поддержки и ногу повыше. Первые два дня не грейте и не растирайте. Не может наступить: к врачу в тот же день.",
   "uz": "Oyog'i qirsillagan, qiyshaygan, uvishgan, sovib qolgan yoki terisi ko'k yoxud kulrang bo'lib qolgan bo'lsa, darhol 103 ga qo'ng'iroq qiling. Bunday bo'lmasa, oyoqqa dam bering, sochiqqa o'ralgan sovuq narsani ko'pi bilan 20 daqiqa bosib turing, bint bilan bog'lang va balandroq qo'ying. Birinchi ikki kun isitmang va uqalamang. Oyog'ini bosa olmasa, o'sha kuniyoq shifokorga boring."
  },
  "c4": {
   "ru": "Сразу 103, если в глаз воткнулось острое, попала едкая химия, глаз сильно болит или хуже видит. Воткнувшееся не вынимайте. Попала химия: сразу промывайте глаз водой. Если это просто соринка, глаз не трите. Держите его открытым и промывайте чистой, чуть тёплой водой не меньше 20 минут. За сутки не прошло: к врачу.",
   "uz": "Ko'zga o'tkir narsa sanchilgan, kuydiradigan kimyoviy modda tushgan, ko'z qattiq og'riyotgan yoki yomon ko'rayotgan bo'lsa, darhol 103 ga qo'ng'iroq qiling. Sanchilgan narsani sug'urmang. Kimyoviy modda tushgan bo'lsa, ko'zni darhol suv bilan yuving. Oddiy chang bo'lsa, ko'zni ishqalamang. Uni ochiq tutib, toza iliq suv bilan kamida 20 daqiqa yuving. Bir sutkada o'tmasa, shifokorga boring."
  },
  "c5": {
   "ru": "Сразу 103 или быстрее в больницу, даже если он выглядит здоровым: признаки видны не всегда. Не давайте есть и пить, не вызывайте рвоту. Узнайте, какая была батарейка, но не тратьте на это время.",
   "uz": "Bola sog'lom ko'rinsa ham, darhol 103 ga qo'ng'iroq qiling yoki uni tezda kasalxonaga olib boring: belgilari har doim ham bilinmaydi. Yedirmang, ichirmang va qustirmang. Qanday batareyka ekanini bilib oling, lekin bunga vaqt ketkazmang."
  }
 },
 "qs": [
  [
   {
    "k": "a1",
    "q": {
     "ru": "Можно ли стирать рабочую форму дома?",
     "uz": "Ish kiyimini uyda yuvsam bo'ladimi?"
    },
    "s": {
     "ru": "СанПиН Узбекистана № 0317-15",
     "uz": "O'zbekiston SanPiN № 0317-15"
    }
   },
   {
    "k": "a2",
    "q": {
     "ru": "У меня простуда. Можно выходить на смену?",
     "uz": "Shamolladim. Smenaga chiqsam bo'ladimi?"
    },
    "s": {
     "ru": "CDC, 2026",
     "uz": "CDC, 2026"
    }
   },
   {
    "k": "a3",
    "q": {
     "ru": "У больного жар. Обтереть его водкой?",
     "uz": "Bemorning isitmasi bor. Badanini aroq bilan artsam bo'ladimi?"
    },
    "s": {
     "ru": "MedlinePlus",
     "uz": "MedlinePlus"
    }
   },
   {
    "k": "a4",
    "q": {
     "ru": "Как не уснуть на ночной смене?",
     "uz": "Tungi smenada uxlab qolmaslik uchun nima qilish kerak?"
    },
    "s": {
     "ru": "NIOSH, курс для медсестёр",
     "uz": "NIOSH, hamshiralar kursi"
    }
   },
   {
    "k": "a5",
    "q": {
     "ru": "Какие прививки нужны для работы с больными?",
     "uz": "Bemorlar bilan ishlash uchun qanday emlashlar kerak?"
    },
    "s": {
     "ru": "ВОЗ, 2024",
     "uz": "JSST, 2024"
    }
   }
  ],
  [
   {
    "k": "b1",
    "q": {
     "ru": "Родственник больного кричит на меня. Как быть?",
     "uz": "Bemorning qarindoshi menga baqiryapti. Nima qilay?"
    },
    "s": {
     "ru": "NIOSH 2002-101",
     "uz": "NIOSH 2002-101"
    }
   },
   {
    "k": "b2",
    "q": {
     "ru": "Больного тошнит. Чем помочь без лекарств?",
     "uz": "Bemorning ko'ngli ayniyapti. Dorisiz qanday yordam beray?"
    },
    "s": {
     "ru": "ВОЗ, книжка для ухаживающих; NHS",
     "uz": "JSST, parvarish qiluvchilar uchun; NHS"
    }
   },
   {
    "k": "b3",
    "q": {
     "ru": "У лежачего чешется сухая кожа. Что делать?",
     "uz": "Yotib qolgan bemorning quruq terisi qichiyapti. Nima qilay?"
    },
    "s": {
     "ru": "NHS, ВОЗ",
     "uz": "NHS, JSST"
    }
   },
   {
    "k": "b4",
    "q": {
     "ru": "Больной не спит ночью. Как помочь без снотворного?",
     "uz": "Bemor kechasi uxlamayapti. Uyqu dorisiz qanday yordam beray?"
    },
    "s": {
     "ru": "NHS",
     "uz": "NHS"
    }
   },
   {
    "k": "b5",
    "q": {
     "ru": "Больной умирает. Что я могу для него сделать?",
     "uz": "Bemor olamdan o'tyapti. Unga qanday yordam bera olaman?"
    },
    "s": {
     "ru": "ВОЗ, книжка для ухаживающих",
     "uz": "JSST, parvarish qiluvchilar uchun"
    }
   }
  ],
  [
   {
    "k": "c1",
    "q": {
     "ru": "У человека приступ астмы. Что делать?",
     "uz": "Odamni astma tutdi. Nima qilish kerak?"
    },
    "s": {
     "ru": "NHS, Британский Красный Крест",
     "uz": "NHS, Britaniya Qizil Xochi"
    }
   },
   {
    "k": "c2",
    "q": {
     "ru": "Ужалила пчела, жало осталось. Как убрать?",
     "uz": "Ari chaqdi, nishi qolib ketdi. Uni qanday olish kerak?"
    },
    "s": {
     "ru": "NHS",
     "uz": "NHS"
    }
   },
   {
    "k": "c3",
    "q": {
     "ru": "Подвернули ногу, она опухла. Что делать?",
     "uz": "Oyog'i qayrilib, shishib ketdi. Nima qilish kerak?"
    },
    "s": {
     "ru": "NHS",
     "uz": "NHS"
    }
   },
   {
    "k": "c4",
    "q": {
     "ru": "В глаз попала соринка. Как её убрать?",
     "uz": "Ko'zga chang tushdi. Uni qanday chiqarish kerak?"
    },
    "s": {
     "ru": "NHS",
     "uz": "NHS"
    }
   },
   {
    "k": "c5",
    "q": {
     "ru": "Ребёнок проглотил батарейку. Что делать?",
     "uz": "Bola batareyka yutib yubordi. Nima qilish kerak?"
    },
    "s": {
     "ru": "Great Ormond Street Hospital",
     "uz": "Great Ormond Street Hospital"
    }
   }
  ]
 ]
};
// Лицо наставницы: шар из точек собирается в лицо, губы двигаются под речь, глаза моргают.
// Основа: malika-face.js с getyordamchi.uz. Координаты рассчитаны на рисунок 864x1536 (MN_ASSETS.img.face).
function NastFace(cv,img,N){
 var gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true});
 function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
 function prog(v,f){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);return p}
 var U='precision highp float;uniform vec2 uRes,uOff;uniform float uS,uM,uT,uAmp,uSway;';
 var RS='float rs(float a,float b,float x){return 1.-smoothstep(b,a,x);}',CL='vec2 cl(vec2 p){vec2 q=(p*uS+uOff)/uRes*2.-1.;return vec2(q.x,-q.y);}';
 var fp=prog(U+CL+'attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(cl(a),0.,1.);}',
 U+RS+`uniform sampler2D tex;uniform float uO,uW,uB;varying vec2 p;
 float h(vec2 c){return fract(sin(dot(c,vec2(12.98,78.23)))*43758.5);}
 float ns(vec2 c){vec2 i=floor(c),f=fract(c);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float seg(float x,vec2 a,vec2 b){return mix(a.y,b.y,clamp((x-a.x)/(b.x-a.x),0.,1.));}
 float lidU(float x){return x<345.?seg(x,vec2(330,444),vec2(345,435)):x<362.?seg(x,vec2(345,435),vec2(362,430.5)):x<378.?seg(x,vec2(362,430.5),vec2(378,431)):x<390.?seg(x,vec2(378,431),vec2(390,440)):seg(x,vec2(390,440),vec2(399,452));}
 float lidL(float x){return x<345.?seg(x,vec2(330,448),vec2(345,454)):x<364.?seg(x,vec2(345,454),vec2(364,456)):seg(x,vec2(364,456),vec2(399,454));}
 void main(){
  vec2 q=p;
  vec2 e=(q-vec2(433.,500.))/vec2(250.,330.);float dp=exp(-dot(e,e)*1.3);q.x-=uSway*dp*7.;q.y-=uSway*uSway*dp*2.;
  // рот
  float t=(q.x-433.5)/mix(59.,45.,uW);float y0=578.3+6.5*(1.-pow(min(abs((q.x-433.5)/61.),1.),6.))+3.7*exp(-pow((q.x-433.5)/17.,2.));
  float H=uO*20.*pow(max(0.,1.-t*t),.75);float up=.2*H,lo=.8*H;vec4 inn=vec4(0.);
  float jaw=uO*15.*exp(-pow((q.x-433.5)/101.,2.));
  if(q.y<y0-up){q.y+=up*smoothstep(552.,y0-up,q.y);}
  else if(q.y>y0+lo){float d=mix(lo,jaw,smoothstep(y0+lo,655.,q.y))*(1.-smoothstep(664.,770.,q.y));q.y-=d;}
  else{float a=smoothstep(0.,2.,q.y-(y0-up))*smoothstep(0.,2.,(y0+lo)-q.y);
   float v=(q.y-(y0-up))/max(H,.01);vec3 c=mix(vec3(.22,.05,.05),vec3(.08,.018,.022),v);
   float tl=min(H*.5,7.5);float te=rs(tl+1.,tl-1.,q.y-(y0-up))*rs(.86,.55,abs(t));
   vec3 tc=vec3(.92,.87,.80)*(.80+.20*smoothstep(0.,4.5,q.y-(y0-up)));tc*=1.-.08*smoothstep(.42,.5,abs(fract((q.x-433.5)/10.)-.5));
   c=mix(c,tc,te*smoothstep(2.5,7.,H));c=mix(c,vec3(.55,.20,.20),smoothstep(.62,.98,v)*smoothstep(6.,14.,H)*.75*(1.-te));
   inn=vec4(c,a);q.y=q.y<y0?y0-1.:y0+1.;}
  // веки: правый глаз отражаем на левый
  float ex=434.3-abs(q.x-434.3);float ey=q.x>434.3?q.y+1.5:q.y;
  vec3 col=texture2D(tex,q/vec2(864.,1536.),-.6).rgb;col=mix(col,inn.rgb,inn.a);
  if(uB>0.&&ex>322.&&ex<404.&&ey>408.&&ey<470.){float L=lidU(ex),B=lidL(ex)+2.;float nl=mix(L,B,uB);float sd=smoothstep(324.,338.,ex)*rs(401.,391.,ex);
   float v=clamp((ey-L+9.)/(B-L+9.),0.,1.);float sx=348.+(ex-330.)*.35;sx=q.x>434.3?868.6-sx:sx;vec3 sk=texture2D(tex,vec2(sx,413.+4.*v)/vec2(864.,1536.)).rgb*(1.08-.13*v);
   float la=smoothstep(L-11.,L-5.,ey)*rs(nl+1.,nl-1.,ey)*sd*smoothstep(0.,.25,uB);col=mix(col,sk,la);
   col=mix(col,vec3(.045,.03,.03),rs(2.8,1.2,abs(ey-nl+1.))*sd*smoothstep(0.,.25,uB));}
  // появление изнутри наружу, с золотой кромкой
  float n=ns(p/40.)*.12+ns(p/5.)*.10+length((p-vec2(433.,480.))/vec2(560.,820.))*.68;
  float k=clamp((uM-.66)/.34,0.,1.)*1.45;float a=smoothstep(n,n+.3,k);
  float rim=a*(1.-a)*4.*(1.-step(1.,uM));col+=vec3(.95,.72,.28)*rim*.5*dot(col,vec3(.6));
  a*=smoothstep(0.,60.,p.x)*(1.-smoothstep(804.,864.,p.x))*(1.-smoothstep(1000.,1100.,p.y));
  gl_FragColor=vec4(col*a,a);}`);
 var pp=prog(U+RS+CL+`attribute vec2 aT;attribute vec3 aC;attribute vec4 aR;attribute vec3 aS;uniform float uRad,uPx;uniform vec2 uC;varying vec4 c;
 void main(){float k=clamp(uM*2.1-aR.x*.5,0.,1.);k=k*k*(3.-2.*k);
  float w=.25*uT+uAmp*.2;vec3 v=vec3(aS.x*cos(w)+aS.z*sin(w),aS.y,-aS.x*sin(w)+aS.z*cos(w));
  float n=sin(dot(aS,vec3(2.1,3.3,1.7))*2.+uT*1.3)*sin(dot(aS,vec3(-2.6,1.2,2.9))*1.6+uT*.9);
  float R=uRad*(1.+n*(.035+uAmp*.1));vec2 o=uC+v.xy*R/(1.-v.z*.16);
  vec2 m=mix(o,aT,k);vec2 dr=aT-o;float sw=sin(3.14159*k);
  m+=vec2(-dr.y,dr.x)*sw*(aR.w-.5)*.55+vec2(sin(aR.y*50.+uT*2.),cos(aR.z*50.+uT*2.))*sw*34.;
  float z=(v.z+1.)*.5;float as=step(aR.y,.42)*(.10+z*.75);
  float edge=smoothstep(300.,430.,length((aT-vec2(433.,480.))*vec2(1.,.72)));
  float fo=1.-smoothstep(.76,.98,uM)*(1.-edge*.22*step(aR.w,.3));
  vec3 cs=mix(mix(vec3(.31,.72,.69),vec3(.72,.97,.93),z),vec3(.95,.76,.32),step(.72,aR.z)*(.4+.6*uAmp));
  c=vec4(mix(cs,aC*1.15+.04,k),mix(as,.85,k)*fo);
  gl_PointSize=uPx*mix(1.+z*1.3,1.5,k)*(.7+aR.x*.7);gl_Position=vec4(cl(m),0.,1.);}`,
 'precision mediump float;'+RS+'varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=c.a*rs(1.,.25,r);gl_FragColor=vec4(c.rgb*a,0.);}');
 var lp=prog(U+CL+'attribute vec3 a;varying float c;void main(){c=a.z;gl_Position=vec4(cl(a.xy),0.,1.);}','precision mediump float;varying float c;uniform float uA;void main(){gl_FragColor=vec4(vec3(.31,.72,.69)*c*uA,0.);}');
 // точки берём там, где рисунок светлее
 var c2=document.createElement('canvas');c2.width=432;c2.height=768;var x2=c2.getContext('2d');x2.drawImage(img,0,0,432,768);var D=x2.getImageData(0,0,432,768).data;
 var sd=7;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}
 var buf=new Float32Array(N*12),i=0;while(i<N){var x=rnd()*432,y=rnd()*560,j=((y|0)*432+(x|0))*4,l=(D[j]*.5+D[j+1]*.4+D[j+2]*.1)/255;if(rnd()>l*1.2+.004)continue;
  var u=1-2*(i+.5)/N,r=Math.sqrt(1-u*u),g=2.399963*i;buf.set([x*2,y*2,D[j]/255,D[j+1]/255,D[j+2]/255,rnd(),rnd(),rnd(),rnd(),Math.cos(g)*r,u,Math.sin(g)*r],i*12);i++}
 var pb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,buf,gl.STATIC_DRAW);
 var qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,864,0,0,1536,864,1536]),gl.STATIC_DRAW);
 var P=[],E=[],seen={},M=240;for(i=0;i<M;i++){var yy=1-i/(M-1)*2,rr=Math.sqrt(1-yy*yy),th=2.399963*i;P.push([Math.cos(th)*rr,yy,Math.sin(th)*rr])}
 for(i=0;i<M;i++){var d=[];for(var k=0;k<M;k++)if(k!==i){var a=P[i],b=P[k];d.push([Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),k])}d.sort(function(p,q){return p[0]-q[0]});for(k=0;k<5;k++){var z=d[k][1],ky=Math.min(i,z)+'_'+Math.max(i,z);if(!seen[ky]){seen[ky]=1;E.push([i,z])}}}
 var lb=gl.createBuffer(),la=new Float32Array(E.length*18);
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);var tc=document.createElement('canvas');tc.width=1024;tc.height=2048;tc.getContext('2d').drawImage(img,0,0,1024,2048);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,tc);gl.generateMipmap(gl.TEXTURE_2D);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(p){gl.texParameteri(gl.TEXTURE_2D,p[0],p[1])});
 gl.enable(gl.BLEND);
 this.gl=gl;
 this.draw=function(s){ // m,t,o,w,b,sway,amp,scale,ox,oy,px,line
  var W=cv.width,Hh=cv.height;gl.viewport(0,0,W,Hh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  function un(p){gl.useProgram(p);function f(n,v){gl.uniform1f(gl.getUniformLocation(p,n),v||0)}
   gl.uniform2f(gl.getUniformLocation(p,'uRes'),W,Hh);gl.uniform2f(gl.getUniformLocation(p,'uOff'),s.ox||0,s.oy||0);f('uS',s.scale);f('uM',s.m);f('uT',s.t);f('uAmp',s.amp);f('uSway',s.sway);return f}
  function at(p,n,c,st,of){var l=gl.getAttribLocation(p,n);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,st*4,of*4)}
  for(var q=0;q<8;q++)gl.disableVertexAttribArray(q);
  if(s.m>.66){var f=un(fp);f('uO',s.o);f('uW',s.w);f('uB',s.b);gl.bindBuffer(gl.ARRAY_BUFFER,qb);at(fp,'a',2,2,0);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  for(q=0;q<8;q++)gl.disableVertexAttribArray(q);gl.blendFunc(gl.ONE,gl.ONE);
  var cx=433,cy=480,R=235,la_=1-Math.min(1,s.m*3.2);
  if(la_>0){var w=.25*s.t+(s.amp||0)*.2,co=Math.cos(w),si=Math.sin(w),T=P.map(function(p){var x=p[0]*co+p[2]*si,z=-p[0]*si+p[2]*co,n=Math.sin((p[0]*2.1+p[1]*3.3+p[2]*1.7)*2+s.t*1.3)*Math.sin((-p[0]*2.6+p[1]*1.2+p[2]*2.9)*1.6+s.t*.9),r=R*(1+n*(.035+(s.amp||0)*.1))/(1-z*.16);return[cx+x*r,cy+p[1]*r,(z+1)/2]});
   var th2=(s.line||1.1)/s.scale;E.forEach(function(e,i){var a=T[e[0]],b=T[e[1]],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*th2,ny=dx/l*th2,A=.05+a[2]*.5,B=.05+b[2]*.5;la.set([a[0]+nx,a[1]+ny,A,a[0]-nx,a[1]-ny,A,b[0]+nx,b[1]+ny,B,b[0]+nx,b[1]+ny,B,a[0]-nx,a[1]-ny,A,b[0]-nx,b[1]-ny,B],i*18)});
   f=un(lp);f('uA',la_);gl.bindBuffer(gl.ARRAY_BUFFER,lb);gl.bufferData(gl.ARRAY_BUFFER,la,gl.DYNAMIC_DRAW);at(lp,'a',3,3,0);gl.drawArrays(gl.TRIANGLES,0,E.length*6);gl.disableVertexAttribArray(gl.getAttribLocation(lp,'a'))}
  f=un(pp);f('uRad',R);f('uPx',s.px||1.6);gl.uniform2f(gl.getUniformLocation(pp,'uC'),cx,cy);gl.bindBuffer(gl.ARRAY_BUFFER,pb);at(pp,'aT',2,12,0);at(pp,'aC',3,12,2);at(pp,'aR',4,12,5);at(pp,'aS',3,12,9);gl.drawArrays(gl.POINTS,0,N);
 };
}

// Чаша со змеёй: старый медицинский знак, свой рисунок кодом. emblem(x, cx, atlasCanvas): рисует в круге света, центр cx
(function(){
const INK='#0b2b38',G1='#fff1c2',G2='#f4c55a',G3='#c98a24',G4='#7c4d12';
function lin(x,x0,y0,x1,y1,...s){const g=x.createLinearGradient(x0,y0,x1,y1);s.forEach(([p,c])=>g.addColorStop(p,c));return g}
const gold=(x,l,r)=>lin(x,l,0,r,0,[0,G4],[.12,G3],[.3,G1],[.46,G2],[.72,G3],[.9,G2],[1,G4]);
// тело змеи: точки с толщиной, лента по нормалям
function curve(P,n){const o=[];const q=(a,b,c,d,t)=>.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n;o.push({x:q(a[0],b[0],c[0],d[0],t),y:q(a[1],b[1],c[1],d[1],t),f:b[2]})}}
  const e=P[P.length-1];o.push({x:e[0],y:e[1],f:e[2]});return o}
// тело из кругов: на крутых витках не ломается, свет сверху слева
function tube(x,S,i0,i1,k,dx,dy,c){x.fillStyle=c;x.beginPath();for(let i=i0;i<=i1;i++){const s=S[i];x.moveTo(s.x+dx*s.w+s.w*k,s.y+dy*s.w);x.arc(s.x+dx*s.w,s.y+dy*s.w,s.w*k,0,6.3)}x.fill()}
function body(x,S,i0,i1,back){
  if(!back){x.save();x.shadowColor='rgba(3,16,24,.6)';x.shadowBlur=14;x.shadowOffsetY=8;tube(x,S,i0,i1,1,0,0,'#06434b');x.restore()}
  tube(x,S,i0,i1,1,0,0,'#06434b');tube(x,S,i0,i1,.87,0,0,back?'#08505a':'#0c6a73');tube(x,S,i0,i1,.7,-.1,-.12,back?'#0b6068':'#15929a');tube(x,S,i0,i1,.36,-.3,-.36,back?'#0e6f77':'#46c3b9');if(!back)tube(x,S,i0,i1,.13,-.4,-.47,'#c9fbec');
  // золотые ромбы по спине
  let d=0;for(let i=i0+1;i<i1;i++){d+=Math.hypot(S[i].x-S[i-1].x,S[i].y-S[i-1].y);const s=S[i];if(d>s.w*1.55){d=0;const r=s.w*.46;x.save();x.translate(s.x+s.nx*s.w*.08,s.y+s.ny*s.w*.08);x.rotate(Math.atan2(s.ny,s.nx));x.beginPath();x.moveTo(0,-r*1.15);x.lineTo(r,0);x.lineTo(0,r*1.15);x.lineTo(-r,0);x.closePath();x.fillStyle=back?'#9a7426':G2;x.fill();x.beginPath();x.moveTo(0,-r*.5);x.lineTo(r*.42,0);x.lineTo(0,r*.5);x.lineTo(-r*.42,0);x.closePath();x.fillStyle=back?'#084d55':'#d8345f';x.fill();x.restore()}}}
function light(x,cx,cy,W,T,H){x.fillStyle=lin(x,0,T,0,T+H,[0,'#0f4653'],[.55,'#0b2f3d'],[1,'#071f2a']);x.fillRect(cx-W/2,T,W,H);
  x.save();x.translate(cx,cy);for(let i=0;i<40;i++){x.rotate(Math.PI/20);const g=x.createRadialGradient(0,0,120,0,0,620);g.addColorStop(0,i%2?'rgba(255,214,120,.26)':'rgba(255,214,120,.1)');g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(-26,-640);x.lineTo(26,-640);x.closePath();x.fill()}x.restore();
  const g=x.createRadialGradient(cx,cy,10,cx,cy,390);g.addColorStop(0,'rgba(255,236,178,.85)');g.addColorStop(.35,'rgba(255,205,100,.38)');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(cx-W/2,T,W,H);
  let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const a=r()*6.283,d=170+r()*230,px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*1.15,q=1.5+r()*3.5;x.fillStyle=`rgba(255,232,170,${.25+r()*.6})`;x.beginPath();x.arc(px,py,q,0,7);x.fill()}}
function cup(x,cx,at){const Y=430,R=176;
  // ножка и основание
  const st=()=>{x.beginPath();x.moveTo(cx-34,596);x.bezierCurveTo(cx-20,640,cx-17,690,cx-22,752);x.bezierCurveTo(cx-34,800,cx-70,812,cx-104,824);x.quadraticCurveTo(cx,846,cx+104,824);x.bezierCurveTo(cx+70,812,cx+34,800,cx+22,752);x.bezierCurveTo(cx+17,690,cx+20,640,cx+34,596);x.closePath()};
  x.beginPath();x.ellipse(cx,836,140,23,0,0,7);x.fillStyle=gold(x,cx-140,cx+140);x.fill();x.beginPath();x.ellipse(cx,829,128,17,0,0,7);x.fillStyle=lin(x,0,812,0,846,[0,G1],[1,G3]);x.fill();
  st();x.fillStyle=lin(x,cx-104,0,cx+104,0,[0,G1],[.3,G2],[.4,G3],[.46,G1],[.53,G2],[.62,G3],[.72,G2],[1,G2]);x.fill();
  for(const[y,w,h]of[[612,46,15],[676,35,13]]){x.beginPath();x.ellipse(cx,y,w,h,0,0,7);x.fillStyle=gold(x,cx-w,cx+w);x.fill();x.strokeStyle='rgba(100,58,10,.55)';x.lineWidth=2;x.stroke()}
  // чаша
  const bw=()=>{x.beginPath();x.moveTo(cx-R,Y);x.bezierCurveTo(cx-R,540,cx-104,598,cx-34,612);x.quadraticCurveTo(cx,620,cx+34,612);x.bezierCurveTo(cx+104,598,cx+R,540,cx+R,Y);x.closePath()};
  bw();x.fillStyle=gold(x,cx-R,cx+R);x.fill();
  // пояс из атласа
  x.save();bw();x.clip();x.beginPath();x.moveTo(cx-R-4,466);x.quadraticCurveTo(cx,524,cx+R+4,466);x.lineTo(cx+R+4,514);x.quadraticCurveTo(cx,578,cx-R-4,514);x.closePath();x.save();x.clip();x.drawImage(at,0,120,1080,330,cx-R-10,458,2*R+20,118);x.restore();x.lineWidth=5;x.strokeStyle=G1;x.stroke();
  x.fillStyle=lin(x,cx-R,0,cx+R,0,[0,'rgba(60,30,5,.6)'],[.22,'rgba(255,248,215,.42)'],[.42,'rgba(255,255,255,0)'],[.75,'rgba(60,30,5,.12)'],[1,'rgba(60,30,5,.62)']);x.fillRect(cx-R,Y-10,2*R,220);x.restore();
  x.beginPath();x.ellipse(cx,Y,R+5,34,0,0,7);x.fillStyle=gold(x,cx-R,cx+R);x.fill();x.beginPath();x.ellipse(cx,Y+1,R-9,25,0,0,7);x.fillStyle=lin(x,0,Y-25,0,Y+27,[0,'#5e3a0c'],[1,'#a46c1c']);x.fill();
  x.beginPath();x.ellipse(cx,Y+6,R-24,18,0,0,7);x.fillStyle=lin(x,cx-R,0,cx+R,0,[0,'#1aa39f'],[.45,'#a8f0df'],[1,'#12808a']);x.fill()}
function head(x,S){const s=S[S.length-1],p=S[S.length-22],a=Math.atan2(s.y-p.y,s.x-p.x);x.save();x.translate(s.x,s.y);x.rotate(a);
  // язык
  x.strokeStyle='#ff5d7f';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(56,2);x.lineTo(84,2);x.moveTo(84,2);x.lineTo(99,-8);x.moveTo(84,2);x.lineTo(99,11);x.stroke();
  const h=()=>{x.beginPath();x.moveTo(-22,-20);x.bezierCurveTo(-4,-36,26,-34,48,-17);x.bezierCurveTo(64,-7,64,9,48,18);x.bezierCurveTo(26,33,-4,34,-22,20);x.closePath()};
  x.save();x.shadowColor='rgba(3,16,24,.5)';x.shadowBlur=14;x.shadowOffsetY=6;h();x.fillStyle='#15929a';x.fill();x.restore();h();x.fillStyle=lin(x,0,-34,0,34,[0,'#0c6a73'],[.45,'#15929a'],[1,'#5cd3c5']);x.fill();x.lineWidth=3.5;x.strokeStyle='#06434b';x.stroke();
  x.beginPath();x.moveTo(58,6);x.quadraticCurveTo(34,20,14,13);x.lineWidth=3;x.stroke();
  x.beginPath();x.ellipse(24,-7,10,9,0,0,7);x.fillStyle=G1;x.fill();x.beginPath();x.ellipse(26,-7,3.4,7.5,0,0,7);x.fillStyle=INK;x.fill();
  // золотая корона-узор
  x.fillStyle=G2;for(const[u,v,r]of[[-6,-15,5],[-16,-5,5],[-4,-2,4]]){x.beginPath();x.arc(u,v,r,0,7);x.fill()}x.restore()}
window.NastEmblem=function(x,cx,at,L,T,W,H){light(x,cx,392,W,T,H);
  // f=1 спереди, 0 позади ножки
  // хвост, два витка вокруг ножки, подъём справа, голова над чашей
  const P=[[cx-190,806,1],[cx-150,790,1],[cx-104,790,1]];for(let k=0;k<=26;k++){const q=Math.PI*.78-k*Math.PI/6,A=62+k*.9,y=776-k*5.4;P.push([cx+Math.cos(q)*A,y+Math.sin(q)*19,Math.sin(q)>-.12?1:0])}
  P.push([cx+150,636,1],[cx+212,570,1],[cx+238,474,1],[cx+216,374,1],[cx+152,300,1],[cx+70,262,1],[cx-4,272,1],[cx-36,322,1],[cx-8,366,1]);
  const S=curve(P,70),n=S.length;S.forEach((s,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(n-1,i+1)],d=Math.hypot(b.x-a.x,b.y-a.y)||1;s.nx=-(b.y-a.y)/d;s.ny=(b.x-a.x)/d;const t=i/n;s.w=t<.3?4+t/.3*13:t<.76?17+(t-.3)/.46*10:t<.94?27-(t-.76)/.18*4:23});
  const runs=[];let i=0;while(i<n-1){let j=i;while(j<n-1&&S[j].f===S[i].f)j++;runs.push([Math.max(0,i-1),j,S[i].f]);i=j}
  runs.filter(r=>!r[2]).forEach(r=>body(x,S,r[0],r[1],true));cup(x,cx,at);runs.filter(r=>r[2]).forEach(r=>body(x,S,r[0],r[1],false));head(x,S);
  x.fillStyle=lin(x,0,T+H-70,0,T+H,[0,'rgba(11,43,56,0)'],[1,'rgba(11,43,56,.55)']);x.fillRect(L,T+H-70,W,70)};
})();

// Открытка после первого уровня: чаша со змеёй (emblem.js) и имя. Людей на ней нет.
// NastCard.draw({name, level, lang, man}) -> canvas 1080×1440. Фон: узор атласа, рисуется кодом.
(function(){
const W=1080,H=1440;
const T={ru:{big:'Молодец!',lvl:l=>`Уровень «${l}» пройден`,who:m=>m?'Медбрат Pro':'Медсестра Pro'},uz:{big:'Barakalla!',lvl:l=>`«${l}» darajasi o'tildi`,who:()=>'Hamshira Pro'}};
const INK='#0b2b38',TEAL='#12808a',MINT='#7fd6c8',ROSE='#d8345f',SUN='#ffc845',MILK='#fff6e6';
const big=s=>`700 ${s}px Unbounded, "Golos Text", system-ui, sans-serif`,txt=(s,w)=>`${w||500} ${s}px "Golos Text", system-ui, sans-serif`;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// одна полоса узора: вложенные «капли», повтор по высоте P
function strip(w,P,cols,kind){const c=mk(w,P*3),x=c.getContext('2d');x.fillStyle=cols[0];x.fillRect(0,0,w,P*3);
  const drop=(cy,rx,ry,f)=>{x.fillStyle=f;x.beginPath();x.moveTo(w/2,cy-ry);x.bezierCurveTo(w/2+rx*1.25,cy-ry*.45,w/2+rx*1.25,cy+ry*.45,w/2,cy+ry);x.bezierCurveTo(w/2-rx*1.25,cy+ry*.45,w/2-rx*1.25,cy-ry*.45,w/2,cy-ry);x.fill()};
  for(let i=-1;i<4;i++){const y=i*P+P/2;
    if(kind==='drop'){drop(y,w*.46,P*.47,cols[1]);drop(y,w*.33,P*.35,cols[2]);drop(y,w*.2,P*.22,cols[3]);drop(y,w*.08,P*.1,cols[0])}
    else{x.fillStyle=cols[1];for(const s of[-1,1]){x.beginPath();x.moveTo(w/2,y-P*.3);x.lineTo(w/2+s*w*.5,y-P*.02);x.lineTo(w/2+s*w*.5,y+P*.2);x.lineTo(w/2,y-P*.08);x.fill()}drop(y+P*.3,w*.17,P*.13,cols[2])}}
  return c}
// нити атласа: каждая колонка чуть сдвинута по высоте, край узора получается «перьями»
function atlas(x){let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const A=strip(168,300,[ROSE,MILK,INK,SUN],'drop'),B=strip(96,150,[SUN,TEAL,ROSE],'zig'),C=strip(168,300,[TEAL,SUN,ROSE,MILK],'drop');
  const row=[[A,0],[B,40],[C,150],[B,0],[A,150],[B,90],[C,0],[B,40],[A,0]];let px=W/2-row.reduce((s,r)=>s+r[0].width,0)/2;
  for(const[s,off]of row){const P=s.height/3;let d=0;for(let i=0;i<s.width;i+=2){d=d*.55+(rnd()-.5)*26;const o=((off+d)%P+P)%P;for(let y=-o;y<H;y+=P*2)x.drawImage(s,i,0,2,P*2,Math.round(px+i),y,2,P*2+1)}px+=s.width}}
function arch(x,l,t,w,h){const r=w/2;x.beginPath();x.moveTo(l,t+h);x.lineTo(l,t+r);x.arc(l+r,t+r,r,Math.PI,0);x.lineTo(l+w,t+h);x.closePath()}
// имя: сначала одна строка, потом две, потом мельче
function fit(x,s,max,top=78){const ws=s.split(' ');for(let f=top;f>=18;f-=2){x.font=big(f);const w=t=>x.measureText(t).width;if(w(s)<=max)return[f,[s]];
    if(f<=Math.min(64,top*.8)&&ws.length>1){let best=null;for(let i=1;i<ws.length;i++){const a=ws.slice(0,i).join(' '),b=ws.slice(i).join(' '),m=Math.max(w(a),w(b));if(m<=max&&(!best||m<best[0]))best=[m,[a,b]]}if(best)return[f,best[1]]}}
  return[18,[s]]}
function wrap(x,s,max){const o=[];let c='';for(const w of s.split(' ')){const t=c?c+' '+w:w;if(c&&x.measureText(t).width>max){o.push(c);c=w}else c=t}o.push(c);return o}
function draw(o){const t=T[o.lang]||T.ru,c=mk(W,H),x=c.getContext('2d');x.imageSmoothingQuality='high';
  atlas(x);
  const aw=700,al=(W-aw)/2,at=78,ah=900;
  arch(x,al-26,at-26,aw+52,ah+26);x.fillStyle=MILK;x.fill();arch(x,al-10,at-10,aw+20,ah+10);x.fillStyle=TEAL;x.fill();
  const pat=mk(W,H);atlas(pat.getContext('2d'));x.save();arch(x,al,at,aw,ah);x.clip();NastEmblem(x,W/2,pat,al,at,aw,ah);x.restore();
  // нижнее поле с именем
  const py=930,ph=H-py;x.fillStyle=INK;x.fillRect(0,py,W,ph);x.fillStyle=SUN;x.fillRect(0,py,W,12);
  x.textAlign='center';x.textBaseline='alphabetic';
  const[f,ls]=fit(x,o.name,W-120,96);x.font=txt(36);const lv=wrap(x,t.lvl(String(o.level).replace(/^\d+\s*·\s*/,'')),W-160);
  const hh=84+30+ls.length*f*1.16+66+20+lv.length*44;let y=py+12+(ph-12-78-hh)/2+72;
  x.fillStyle=SUN;x.font=big(76);x.fillText(t.big,W/2,y);y+=30+f;
  x.fillStyle='#fff';x.font=big(f);ls.forEach((l,i)=>{x.fillText(l,W/2,y+i*f*1.16)});y+=(ls.length-1)*f*1.16+72;x.fillStyle=SUN;x.font=txt(44,600);x.fillText(t.who(o.man),W/2,y);y+=56;
  x.fillStyle=MINT;x.font=txt(36);lv.forEach((l,i)=>x.fillText(l,W/2,y+i*46));
  x.fillStyle='#fff';x.font=txt(32,600);x.fillText('kasbpro.uz',W/2,H-44);
  return c}
const fonts=(...s)=>{try{const t=s.join(' ');return Promise.race([Promise.all([document.fonts.load('700 60px Unbounded',t),document.fonts.load('500 36px "Golos Text"',t),document.fonts.load('600 32px "Golos Text"',t)]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{})}catch(e){return Promise.resolve()}};
window.NastCard={draw,fonts,kit:{mk,atlas,fit,wrap,big,txt,C:{INK,TEAL,MINT,ROSE,SUN,MILK}}};
})();

// Резюме (после 2 уровня) и плакат «Мой путь» (после 3 уровня). Рисуется в браузере, ничего не отправляется.
// NastPapers.cv({lang,name,role,city,exp,when,contact,levels}) -> canvas A4, levels: сданные уровни [0,2] или число первых уровней; way({lang,name,man,levels,date:'2027-01-02',nums:[уроки,экзамены,вопросы]}) -> canvas 2160×2880
(function(){
const K=window.NastCard.kit,{mk,atlas,fit,wrap,big,txt,C}=K;
const bare=s=>String(s).replace(/^\d+\s*·\s*/,'');
const T={
ru:{roles:['Сиделка','Санитарка','Медсестра'],rolesM:['Помощник по уходу','Санитар','Медбрат'],when:['Дневные смены','Ночные смены','Сутками','График любой'],city:'Город',sched:'График',cont:'Связь',
 exp:'Опыт',noexp:'Опыта работы пока нет.',dip:'Медицинский диплом есть, предъявлю при встрече.',edu:'Обучение',
 course:(n,d)=>`Онлайн-курс Kasb Pro «Уход за больными и первая помощь», ${n.length===3?'все 3 уровня':n.length>1?`уровни ${n.map(i=>i+1).join(' и ')} из 3`:`${n[0]+1}-й уровень (всего в курсе 3)`}. ${n.length>1?'Экзамены сданы':'Экзамен сдан'}, ${d}.`,
 can:'Что изучено на курсе',sk:[['Гигиена рук, перчатки, маска, халат','Пульс, дыхание, температура и давление: измерить и записать','Профилактика пролежней, поворот лежачего больного'],['Помощь при пересадке и ходьбе, профилактика падений','Умывание лежачего больного и смена белья','Кормление и питьё, признаки, что еда идёт не туда','Дезинфекция и сбор медицинских отходов по классам'],['Порядок сердечно-лёгочной реанимации и вызов 103','Помощь, если человек подавился','Остановка кровотечения','Помощь при ожогах и обмороке']],
 src:'Курс составлен с опорой на: руководство ВОЗ по гигиене рук (2009), рекомендации Европейского совета по реанимации (ERC) и Американской кардиологической ассоциации (AHA) 2025 года.',
 note:'Это краткий онлайн-курс. Он не заменяет медицинский диплом и не даёт права работать медсестрой без медицинского образования.',
 way:'Мой путь',lv:n=>`${n} уровень`,
 warm:'Поздравляем! Вы учились заботиться о\u00a0людях и дошли до конца.',
 wsk:['Чистые руки, пульс, давление, защита от\u00a0пролежней','Помочь встать, умыть, накормить, навести чистоту','Реанимация, удушье, кровотечение, ожоги'],
 num:[['урок','урока','уроков'],['экзамен','экзамена','экзаменов'],['вопрос','вопроса','вопросов']],
 day:(d,m,y)=>`${d} ${'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ')[m]} ${y}`},
uz:{roles:['Bemorga qarovchi','Sanitarka','Hamshira'],rolesM:['Bemorga qarovchi','Sanitar','Hamshira'],when:['Kunduzgi smenalar','Tungi smenalar','Sutkalik','Istalgan jadval'],city:'Shahar',sched:'Jadval',cont:'Aloqa',
 exp:'Tajriba',noexp:"Hozircha ish tajribam yo'q.",dip:"Tibbiy diplomim bor, suhbatda ko'rsataman.",edu:"Ta'lim",
 course:(n,d)=>`Kasb Pro onlayn kursi «Bemorlarni parvarish qilish va birinchi yordam», ${n.length===3?'3 ta darajaning hammasi':n.length>1?`3 darajadan ${n.map((i,k)=>i+1+(k<n.length-1?'-':'-daraja')).join(' va ')}`:`3 darajadan ${n[0]+1}-daraja`}. ${n.length>1?'Imtihonlar':'Imtihon'} topshirilgan, ${d}.`,
 can:"Kursda o'rganilgan",sk:[["Qo'l gigiyenasi, qo'lqop, niqob, xalat","Puls, nafas, harorat va bosimni o'lchash va yozib borish","Yotoq yaralarining oldini olish, yotib qolgan bemorni yonboshiga o'girish"],["O'tirish va yurishda yordam berish, yiqilishning oldini olish","Yotib qolgan bemorni yuvintirish va choyshab almashtirish","Ovqatlantirish va suv ichirish, ovqat tomoqqa tiqilib qolganining belgilari","Dezinfeksiya va tibbiy chiqindilarni sinflar bo'yicha yig'ish"],["Yurak-o'pka reanimatsiyasi tartibi va 103 ga qo'ng'iroq","Tomog'iga narsa tiqilgan odamga yordam","Qon ketishini to'xtatish","Kuyish va hushdan ketishda yordam"]],
 src:"Kurs quyidagilarga tayanib tuzilgan: JSSTning qo'l gigiyenasi bo'yicha qo'llanmasi (2009), Yevropa reanimatsiya kengashi (ERC) va Amerika kardiologiya assotsiatsiyasining (AHA) 2025-yilgi tavsiyalari.",
 note:"Bu qisqa onlayn kurs. U tibbiy diplom o'rnini bosmaydi va tibbiy ta'lim olmagan kishiga hamshira bo'lib ishlash huquqini bermaydi.",
 way:"Mening yo'lim",lv:n=>`${n}-daraja`,
 warm:"Tabriklaymiz! Siz odamlarga g'amxo'rlik qilishni o'rganib, yo'lni oxirigacha bosib o'tdingiz.",
 wsk:["Toza qo'llar, puls, bosim, yotoq yaralaridan himoya","Turishga yordam, yuvintirish, ovqat, tozalik","Reanimatsiya, bo'g'ilish, qon ketishi, kuyish"],
 num:[['ta dars'],['ta imtihon'],['ta savol']],
 day:(d,m,y)=>`${y}-yil ${d}-${'yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr'.split(' ')[m]}`}};
// если текста много, верх листа рисуется чуть мельче, чтобы всё осталось на одной странице
function cv(o){let c;for(const k of[1,.94,.88,.82]){c=sheet(o,k);if(c.fits)break}return c}
function sheet(o,k){const HV=Array.isArray(o.levels)?o.levels:[0,1,2].slice(0,o.levels);const t=T[o.lang]||T.ru,H=1754;let W=1240,M=96;const c=mk(W,H),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);
  const band=mk(1080,1440);atlas(band.getContext('2d'));x.drawImage(band,0,60,1080,46,0,0,W,53);x.save();x.translate(0,53*(1-k));x.scale(k,k);W/=k;M/=k;
  const G='#4a5d66';let y=178;x.textAlign='left';x.textBaseline='alphabetic';
  const PH=o.photo&&o.photo.naturalWidth,NW=W-2*M-(PH?280:0);if(PH){const pw=240,ph=320,px=W-M-pw,py=104,im=o.photo,sw=im.naturalWidth;x.save();rr(x,px,py,pw,ph,18);x.clip();x.drawImage(im,0,sw*.3,sw,sw*ph/pw,px,py,pw,ph);x.restore()}
  const[f,ls]=fit(x,o.name,NW,70);x.fillStyle=C.INK;x.font=big(f);ls.forEach((l,i)=>x.fillText(l,M,y+i*f*1.15));y+=(ls.length-1)*f*1.15+58;
  x.fillStyle=C.TEAL;x.font=txt(38,600);x.fillText((o.man&&t.rolesM||t.roles)[o.role],M,y);y+=34;
  const para=(s,sz,w,col,lh)=>{x.font=txt(sz,w);x.fillStyle=col;s.split('\n').forEach(p=>wrap(x,p,W-2*M).forEach(l=>{y+=lh;x.fillText(l,M,y)}))};
  const row=(a,b)=>{x.font=txt(28,500);x.fillStyle=G;y+=42;x.fillText(a,M,y);x.fillStyle=C.INK;x.font=txt(28,600);const q=wrap(x,b,NW-170);q.forEach((l,i)=>{if(i)y+=38;x.fillText(l,M+170,y)})};
  row(t.city,o.city);row(t.sched,t.when[o.when]);row(t.cont,o.contact);if(PH)y=Math.max(y,424);
  const head=s=>{y+=38;x.fillStyle='#d5e3e3';x.fillRect(M,y,W-2*M,2);y+=50;x.fillStyle=C.INK;x.font=txt(34,600);x.fillText(s,M,y);y+=4};
  head(t.exp);let e=o.exp||t.noexp;para(e,28,500,C.INK,40);if(o.role===2)para(t.dip,28,500,C.INK,40);
  const d=new Date();head(t.edu);para(t.course(HV,String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear()),28,500,C.INK,40);
  head(t.can);HV.flatMap(i=>t.sk[i]).forEach(s=>{x.font=txt(28,500);const q=wrap(x,s,W-2*M-36);q.forEach((l,i)=>{y+=i?38:43;if(!i){x.fillStyle=C.TEAL;x.beginPath();x.arc(M+9,y-9,6,0,7);x.fill()}x.fillStyle=C.INK;x.font=txt(28,500);x.fillText(l,M+36,y)})});
  x.restore();W=1240;M=96;y=y*k+53*(1-k);
  // внизу: на чём основан курс и что он не заменяет
  x.font=txt(23,500);const a=wrap(x,t.src,W-2*M),b=wrap(x,o.man?t.note.replace("медсестрой","медбратом"):t.note,W-2*M);let z=H-60-(a.length+b.length)*32-44;c.fits=y<z-30;
  x.fillStyle='#d5e3e3';x.fillRect(M,z-20,W-2*M,2);x.fillStyle=G;z+=14;a.concat('',b).forEach(l=>{if(l)x.fillText(l,M,z);z+=l?32:12});x.fillStyle=C.TEAL;x.font=txt(23,600);x.fillText('kasbpro.uz/medsestra',M,H-34);return c}
// имя крупно: из нескольких слов в две строки, каждая как можно крупнее
const nf=(n,s)=>/[қғҳҚҒҲ]/.test(n)?txt(s,600):big(s); // этих узбекских букв в Unbounded нет
function name2(x,n,max,top){const ws=n.trim().split(/\s+/);let best=null;for(let i=1;i<=ws.length;i++){const q=[ws.slice(0,i).join(' '),ws.slice(i).join(' ')].filter(Boolean);x.font=nf(n,100);const f=Math.min(top,...q.map(l=>100*max/x.measureText(l).width));if(!best||f>best[0]+.5||(f>=best[0]-.5&&q.length>best[1].length))best=[f,q]}return best}
// плакат «Мой путь»: белый, одна линия пульса рисует каплю, чашку и сердце. Вдвое крупнее, чтобы хорошо печатался
function way(o){const t=T[o.lang]||T.ru,W=1080,H=1440,INK='#12333f',ACC='#e0523f',G='#5c7078',c=mk(W*2,H*2),x=c.getContext('2d');x.scale(2,2);x.textBaseline='alphabetic';x.lineJoin=x.lineCap='round';
  const put=(ls,px,y,lh)=>{ls.forEach((l,i)=>x.fillText(l,px,y+i*lh));return y+(ls.length-1)*lh};
  const dt=/^(\d{4})-(\d\d)-(\d\d)$/.exec(o.date||''),now=new Date(),day=dt&&+dt[2]<13?t.day(+dt[3],dt[2]-1,dt[1]):t.day(now.getDate(),now.getMonth(),now.getFullYear());
  const N=Array.isArray(o.nums)&&o.nums.length===3&&o.nums.every(n=>n>0&&n<1000)?o.nums:[13,3,78],word=(n,w)=>w.length<3?w[0]:n%10===1&&n%100!==11?w[0]:n%10>1&&n%10<5&&(n%100<12||n%100>14)?w[1]:w[2];
  x.fillStyle='#fff';x.fillRect(0,0,W,H);x.textAlign='left';x.fillStyle=ACC;x.font=txt(36,600);x.fillText(t.way,72,120);x.textAlign='right';x.fillStyle=G;x.font=txt(30,500);x.fillText(day,W-72,120);x.textAlign='left';
  const[f,ls]=name2(x,o.name,W-150,142);x.fillStyle=INK;x.font=nf(o.name,f);const y0=put(ls,72-f*.04,140+f+Math.max(0,(440-140-ls.length*f*1.04)*.4),f*1.04);x.font=txt(38,500);put(wrap(x,t.warm,880),72,y0+76,50);
  // одна линия: пульс, капля, чашка, сердце
  const Y=780,beat=l=>{x.lineTo(l,Y);x.lineTo(l+18,Y-44);x.lineTo(l+38,Y+46);x.lineTo(l+58,Y)};x.strokeStyle=ACC;x.lineWidth=7;x.beginPath();x.moveTo(-10,Y);beat(54);x.lineTo(150,Y);
  x.bezierCurveTo(102,Y-14,92,Y-62,122,Y-106);x.bezierCurveTo(140,Y-134,160,Y-156,172,Y-182);x.bezierCurveTo(184,Y-156,204,Y-134,222,Y-106);x.bezierCurveTo(252,Y-62,242,Y-14,194,Y);x.lineTo(150,Y);x.moveTo(194,Y);
  beat(300);x.lineTo(470,Y);x.bezierCurveTo(436,Y-20,424,Y-70,424,Y-122);x.lineTo(580,Y-122);x.bezierCurveTo(636,Y-130,640,Y-46,568,Y-48);x.moveTo(580,Y-122);x.bezierCurveTo(580,Y-70,568,Y-20,534,Y);x.lineTo(470,Y);x.moveTo(534,Y);
  beat(650);x.lineTo(842,Y);x.bezierCurveTo(800,Y-38,744,Y-76,744,Y-126);x.bezierCurveTo(744,Y-186,818,Y-194,842,Y-140);x.bezierCurveTo(866,Y-194,940,Y-186,940,Y-126);x.bezierCurveTo(940,Y-76,884,Y-38,842,Y);beat(1002);x.lineTo(W+10,Y);x.stroke();
  x.lineWidth=5;for(const k of[-26,0,26]){x.beginPath();x.moveTo(502+k,Y-148);x.bezierCurveTo(492+k,Y-164,512+k,Y-174,502+k,Y-190);x.stroke()}
  // три уровня и числа
  const X=[72,402,732];X.forEach((l,i)=>{x.fillStyle=ACC;x.font=txt(28,600);x.fillText(t.lv(i+1),l,Y+92);x.fillStyle=INK;x.font=txt(35,600);const y=put(wrap(x,bare(o.levels[i]).replace(/ (по|bo'yicha) /,' $1\u00a0'),290),l,Y+140,43);x.fillStyle=G;x.font=txt(28,500);put(wrap(x,t.wsk[i],290),l,y+46,37);
    x.fillStyle=INK;x.font=big(92);x.fillText(N[i],l-4,1278);x.fillStyle=G;x.font=txt(32,500);x.fillText(word(N[i],t.num[i]),l,1326)});
  x.fillStyle='#dfe7e9';x.fillRect(72,1166,W-144,2);x.fillStyle=G;x.font=txt(27,500);x.fillText((o.lang==='uz'?'Hamshira Pro':o.man?'Медбрат Pro':'Медсестра Pro')+' · kasbpro.uz',72,1396);return c}
function rr(x,l,t,w,h,r){x.beginPath();x.moveTo(l+r,t);x.arcTo(l+w,t,l+w,t+h,r);x.arcTo(l+w,t+h,l,t+h,r);x.arcTo(l,t+h,l,t,r);x.arcTo(l,t,l+w,t,r);x.closePath()}
// PDF из одной картинки JPEG, лист A4
function pdf(jpg,w,h){const e=s=>Uint8Array.from(s,c=>c.charCodeAt(0)&255),out=[],off=[];let n=0;const put=b=>{out.push(b);n+=b.length},obj=(i,s,b)=>{off[i]=n;put(e(`${i} 0 obj\n${s}\n`));if(b){put(e('stream\n'));put(b);put(e('\nendstream\n'))}put(e('endobj\n'))};
  put(e('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'));obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R>>');
  const s=e('q 595 0 0 842 0 0 cm /I Do Q');obj(4,`<</Length ${s.length}>>`,s);obj(5,`<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>`,jpg);
  const at=n;put(e('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(i=>String(off[i]).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size 6/Root 1 0 R>>\nstartxref\n${at}\n%%EOF`));return new Blob(out,{type:'application/pdf'})}
window.NastPapers={cv,way,pdf};
})();

// Виртуальная наставница Шифо-опа: поздравление, свидетельство и подарки за каждый сданный уровень.
// Подключение: app.js. Mentor.open({lang, g, level:{ru,uz}, levels:{ru,uz}, cert(name,man)->canvas, openCert(name,man), nameKey, next, onLang, onClose}).
// Ответы для резюме (ms_cv) и выбор «Медсестра»/«Медбрат» (ms_who) лежат только в браузере ученицы.
(function(){
const A=window.NAST_DATA;let who='f';const M=()=>who==='m';
const T={
ru:{
 who:"Шифо-опа",
 role:"виртуальная наставница (ИИ)",
 snd:"Звук",
 close:"Закрыть",
 ph:"Имя и фамилия",
 whoQ:"Кто вы?",
 whoB:["Медсестра","Медбрат"],
 next:"Вручить свидетельство",
 needName:"Напишите имя, чтобы вписать его в свидетельство.",
 lvl:l=>`Уровень «${l}»`,
 zoom:"Нажмите на свидетельство, чтобы открыть крупно",
 go:"Спасибо! Дальше",
 certSave:"Сохранить свидетельство",
 certOk:"Свидетельство сохранено. Ищите файл в загрузках.",
 certNo:"Сохранить кнопкой не получилось. Нажмите на свидетельство, потом подержите на нём палец и выберите «Сохранить».",
 cardSave:"Сохранить открытку",
 cardAlt:n=>`Открытка: чаша со змеёй и имя ${n}`,
 cardNo:"Сохранить кнопкой не получилось. Нажмите на открытку, потом подержите на ней палец и выберите «Сохранить».",
 cardHold:"Подержите палец на картинке и выберите «Сохранить».",
 paperNo:"Сохранить кнопкой не получилось. Нажмите на картинку, потом подержите на ней палец и выберите «Сохранить».",
 left:n=>`Осталось вопросов: ${n}`,
 ex:"Готовый ответ",
 from:l=>`Источник: ${l}`,
 you:"Вы спросили",
 end:"Три вопроса заданы. Ответы можно перечитать.",
 seen:"уже спросили",
 cont:"Дальше",
 askPh:"Ваше пожелание своими словами…",
 contact:"Ваше имя или @telegram для ответа (по желанию)",
 send:"Отправить",
 empty:"Напишите хотя бы пару слов.",
 noask:"Пожеланий пока нет",
 roleQ:"Кем хотите работать?",
 roles:["Сиделка","Санитарка","Медсестра, диплом есть"],
 city:"Город",
 expQ:"Опыт, если есть",
 expPh:"Например: год ухаживаю за бабушкой",
 when:"Когда удобно работать?",
 whens:["Днём","Ночью","Сутками","Всё равно"],
 contQ:"Телефон или @telegram",
 make:"Собрать резюме",
 cvNeed:"Заполните город и связь и выберите, кем хотите работать.",
 cvKeep:"Ответы хранятся только в этом браузере и никуда не отправляются.",
 cvNext:"На третьем уровне они подставятся сами.",
 cvAgain:"Ответов со второго уровня здесь нет. Заполните ещё раз, это недолго.",
 cvFull:"Это полное резюме: к нему добавлена первая помощь из третьего уровня.",
 cvPart:"В резюме вписаны только уровни, экзамен которых вы сдали.",
 wipe:"Стереть мои ответы",
 moreT:"Это резюме уже можно отправлять: в нём два пройденных уровня. Третий уровень вам открыт. Пройдёте его, и в резюме добавится первая помощь. Оно станет полным.",
 saveNow:"Сохранить сейчас",
 goL3:"Пройти третий уровень",
 wiped:"Ответы стёрты.",
 cvAlt:"Резюме на одной странице",
 saveRu:"Сохранить на русском",
 saveUz:"Сохранить на узбекском",
 cvSkip:"Пропустить резюме",
 edit:"Исправить ответы",
 cvAsIs:"Город, опыт и связь останутся так, как вы их написали, в обоих резюме.",
 wayAlt:"Плакат «Мой путь»",
 waySave:"Сохранить плакат",
 tip:"Совет",
 show:"Показать пример ответа",
 sample:"Пример ответа",
 nextQ:"Следующий вопрос",
 ofN:(i,n)=>`Вопрос ${i} из ${n}`,
 skipT:"Закончить тренировку",
 talk:[["Расскажите немного о себе.","Уложитесь в минуту: кто вы, чему учились, почему уход.",n=>`Меня зовут ${n}. У меня за плечами курс по уходу за больными и первой помощи: три уровня, по каждому сдан экзамен. Мне нравится помогать людям, и я хочу учиться дальше уже на месте.`],["У вас мало опыта. Почему нам выбрать вас?","Не приукрашивайте. Назовите то, что действительно умеете.",()=>'Опыта в клинике у меня пока мало, и я говорю об этом честно. Зато на курсе я изучила гигиену рук, узнала, как измеряют давление и как ухаживают за лежачим больным. Готова начать помощником и учиться у опытной медсестры.'],["Больной упал в коридоре. Ваши действия?","Покажите порядок. Спешить поднимать нельзя.",()=>'Остаюсь рядом и зову на помощь. Сразу не поднимаю. Проверяю, в сознании ли он, дышит ли, где болит, нет ли травмы. Поднимаем вдвоём, только когда врач разрешит. Потом записываем, что произошло.'],["Вы ошиблись в работе. Что сделаете?","Здесь проверяют честность.",()=>'Сразу скажу дежурной медсестре или врачу, даже если никто не заметил. Сначала безопасность больного, потом разберёмся, как не повторить ошибку.'],["Какие у вас вопросы к нам?","Спросите хотя бы об одном: так видно, что работа вам важна.",()=>'Кто будет помогать мне первые недели? Какой график и сколько больных на одну смену? Будет ли письменный трудовой договор?']],
 fin:"Вернуться к урокам",
 err:"Сообщить об ошибке",
 disc:"Ответы подготовлены заранее. Врача они не заменяют. В срочном случае сразу звоните 103.",
 errPh:"Что не так в этом ответе?",
 errOk:"Спасибо! Сообщение отправлено.",
 sending:"Отправляем…",
 sendErr:"Не получилось отправить. Проверьте интернет и попробуйте ещё раз.",
 tgNote:"Хотите ответ? Откройте наш бот в Telegram и нажмите «Start». Ответ придёт туда.",
 tgBtn:"Получить ответ в Telegram",
 fileOk:"Готово. Файл ищите в загрузках телефона.",
 tgSave:"Открылся браузер. Нажмите там «Скачать»."
},
uz:{
 who:"Shifo opa",
 role:"virtual ustoz, sun'iy intellekt personaji",
 snd:"Ovoz",
 close:"Yopish",
 ph:"Ism va familiya",
 whoQ:"Siz kimsiz?",
 whoB:["Hamshira (ayol)","Hamshira (erkak)"],
 next:"Guvohnomani olish",
 needName:"Guvohnomaga yozish uchun ismingizni kiriting.",
 lvl:l=>`«${l}» darajasi`,
 zoom:"Kattalashtirish uchun guvohnomani bosing",
 go:"Rahmat! Davom etamiz",
 certSave:"Guvohnomani saqlash",
 certOk:"Guvohnoma saqlandi. Faylni yuklamalardan toping.",
 certNo:"Tugma bilan saqlab bo'lmadi. Guvohnomani bosing, keyin uni barmog'ingiz bilan bosib turing va «Saqlash»ni tanlang.",
 cardSave:"Otkritkani saqlash",
 cardAlt:n=>`Otkritka: ilonli kosa va ${n} ismi`,
 cardNo:"Tugma bilan saqlab bo'lmadi. Otkritkani bosing, keyin uni barmog'ingiz bilan bosib turing va «Saqlash»ni tanlang.",
 cardHold:"Rasmni barmog'ingiz bilan bosib turing va «Saqlash»ni tanlang.",
 paperNo:"Tugma bilan saqlab bo'lmadi. Rasmni bosing, keyin uni barmog'ingiz bilan bosib turing va «Saqlash»ni tanlang.",
 left:n=>`Qolgan savollar: ${n}`,
 ex:"Tayyor javob",
 from:l=>`Manba: ${l}`,
 you:"Siz so'radingiz",
 end:"Uchta savol berildi. Javoblarni qayta o'qish mumkin.",
 seen:"so'ralgan",
 cont:"Davom etish",
 askPh:"Taklifingizni o'z so'zlaringiz bilan yozing…",
 contact:"Javob uchun ismingiz yoki @telegram (ixtiyoriy)",
 send:"Yuborish",
 empty:"Kamida bir-ikki so'z yozing.",
 noask:"Hozircha taklifim yo'q",
 roleQ:"Kim bo'lib ishlamoqchisiz?",
 roles:["Bemorga qarovchi","Sanitarka","Hamshira, diplomim bor"],
 city:"Shahar",
 expQ:"Tajribangiz (bo'lsa)",
 expPh:"Masalan: bir yildan beri buvimga qarayman",
 when:"Qachon ishlash qulay?",
 whens:["Kunduzi","Kechasi","Sutkalik","Farqi yo'q"],
 contQ:"Telefon yoki @telegram",
 make:"Rezyume tuzish",
 cvNeed:"Shahringizni, telefon yoki Telegramingizni yozing, kim bo'lib ishlashni tanlang.",
 cvKeep:"Javoblaringiz faqat shu brauzerda saqlanadi, hech qayerga yuborilmaydi.",
 cvNext:"Uchinchi darajada ular o'zi to'ldiriladi.",
 cvAgain:"Ikkinchi darajadagi javoblar bu yerda yo'q. Qaytadan to'ldiring, ko'p vaqt olmaydi.",
 cvFull:"Bu to'liq rezyume: unga uchinchi darajadagi birinchi yordam ham qo'shildi.",
 cvPart:"Rezyumega faqat siz imtihon topshirgan darajalar yozildi.",
 wipe:"Javoblarimni o'chirish",
 moreT:"Bu rezyumeni hozir ham yuborsa bo'ladi: unda siz tugatgan ikki daraja bor. Uchinchi daraja siz uchun ochiq. Uni tugatsangiz, rezyumega birinchi yordam ham qo'shiladi va u to'liq bo'ladi.",
 saveNow:"Hozir saqlash",
 goL3:"Uchinchi darajani boshlash",
 wiped:"Javoblar o'chirildi.",
 cvAlt:"Bir sahifalik rezyume",
 saveRu:"Rus tilida saqlash",
 saveUz:"O'zbek tilida saqlash",
 cvSkip:"Rezyumesiz davom etish",
 edit:"Javoblarni tuzatish",
 cvAsIs:"Shahar, tajriba va aloqa ma'lumotlari ikkala rezyumeda ham siz yozgandek qoladi.",
 wayAlt:"«Mening yo'lim» plakati",
 waySave:"Plakatni saqlash",
 tip:"Maslahat",
 show:"Javob namunasini ko'rsatish",
 sample:"Javob namunasi",
 nextQ:"Keyingi savol",
 ofN:(i,n)=>`${n} savoldan ${i}-savol`,
 skipT:"Mashqni tugatish",
 talk:[["O'zingiz haqingizda gapirib bering.","Bir daqiqada ayting: kimsiz, nimani o'rgandingiz, nega aynan bemorga qarashni tanladingiz.",n=>`Ismim ${n}. Bemorlarni parvarish qilish va birinchi yordam kursini o'tdim: uch daraja, har biridan imtihon topshirdim. Odamlarga yordam berish menga yoqadi, ish joyida o'rganishni davom ettirmoqchiman.`],["Tajribangiz kam. Nega aynan sizni olaylik?","Bo'rttirmang. Haqiqatan biladigan narsangizni ayting.",()=>'Klinikada tajribam hozircha kam, buni ochiq aytaman. Lekin kursda qo\'l gigiyenasini, bosim qanday o\'lchanishini va yotib qolgan bemorga qanday qarashni o\'rgandim. Yordamchi bo\'lib boshlashga va tajribali hamshiradan o\'rganishga tayyorman.'],["Bemor yo'lakda yiqildi. Nima qilasiz?","Tartibni ko'rsating. Turg'izishga shoshilmang.",()=>'Yonida qolaman va yordam chaqiraman. Darrov turg\'izmayman. Hushidami, nafas olyaptimi, qayeri og\'riyapti, jarohati bormi, tekshiraman. Faqat shifokor ruxsat bergandan keyin ikki kishi bo\'lib turg\'izamiz. Keyin nima bo\'lganini yozib qo\'yamiz.'],["Ishda xato qildingiz. Nima qilasiz?","Bu savol bilan halolligingizni tekshirishadi.",()=>'Hech kim sezmagan bo\'lsa ham, darhol navbatchi hamshiraga yoki shifokorga aytaman. Avval bemorning xavfsizligini ta\'minlaymiz, keyin xatoni takrorlamaslik yo\'lini topamiz.'],["Bizga qanday savollaringiz bor?","Kamida bittasini so'rang: ish siz uchun muhim ekani ko'rinadi.",()=>'Birinchi haftalarda menga kim yordam beradi? Ish jadvali qanday va bir smenada nechta bemor bo\'ladi? Yozma mehnat shartnomasi bo\'ladimi?']],
 fin:"Darslarga qaytish",
 err:"Xato haqida xabar berish",
 disc:"Javoblar oldindan tayyorlangan. Ular shifokor o'rnini bosmaydi. Shoshilinch holatda darhol 103 ga qo'ng'iroq qiling.",
 errPh:"Bu javobda nima noto'g'ri?",
 errOk:"Rahmat! Xabar yuborildi.",
 sending:"Yuborilmoqda…",
 sendErr:"Yuborib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.",
 tgNote:"Javob olishni xohlaysizmi? Telegramda botimizni oching va «Start»ni bosing. Javob o'sha yerga keladi.",
 tgBtn:"Telegramda javob olish",
 fileOk:"Tayyor. Faylni telefoningizning yuklamalaridan toping.",
 tgSave:"Brauzer ochildi. U yerda «Yuklab olish»ni bosing."
}
};
// пожелания и ошибки: тот же путь, что у формы «Пожелания» (feedback.js), сценарий Make «Kasb Pro — пожелания с сайта»
const HOOK='https://hook.eu1.make.com/3wlehy4owvje6954yuua2k3vo9yegks4',BOT='https://t.me/kasbpro_uz_bot?start=fb_';
const TG=()=>{const t=window.Telegram&&window.Telegram.WebApp;return t&&t.initData?t:null};
const tgU=()=>{const t=TG();return t&&t.initDataUnsafe&&t.initDataUnsafe.user||null};
const where=()=>`уровень «${o.level.ru}», ${o.lang==='uz'?'узбекский':'русский'}`;
async function send(head,text,contact){const u=tgU(),fid=[...Array(6)].map(()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random()*31)]).join('');
  const x=await fetch(HOOK,{method:'POST',body:new URLSearchParams({text:`${head}\n${where()}\n\n${text}`.slice(0,3000),contact:contact||'',who:u?[u.first_name,u.last_name].filter(Boolean).join(' ')+(u.username?' @'+u.username:'')+' (id '+u.id+')':'',tgid:u&&u.id?String(u.id):'',fid,lang:o.lang,page:location.pathname+' (наставница)'})});
  if(!x.ok)throw 0;return fid}
// «Сообщить об ошибке» под каждым ответом
const errB=t=>`<button type="button" class="mn-rep" aria-expanded="false">${t.err}</button><span class="mn-repp" hidden><textarea maxlength="800" placeholder="${t.errPh}" aria-label="${t.errPh}"></textarea><button type="button" class="mn-b">${t.send}</button><span class="mn-rm" role="status"></span></span>`;
const errOn=what=>{const b=$('.mn-rep'),p=$('.mn-repp');if(!b)return;const t=L(),x=p.querySelector('textarea'),s=p.querySelector('.mn-b'),m=p.querySelector('.mn-rm');
  b.onclick=()=>{p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden);if(!p.hidden)x.focus()};
  s.onclick=()=>{const v=x.value.trim();if(v.length<2){m.textContent=t.empty;x.focus();return}s.disabled=true;s.textContent=t.sending;m.textContent='';
    send('🐞 Ошибка в ответе наставницы',what+'\n\n'+v).then(()=>{x.remove();s.remove();m.textContent=t.errOk},()=>{s.disabled=false;s.textContent=t.send;m.textContent=t.sendErr})}};
// медбрат: мужской род и мужские названия; по-узбекски официальное слово одно, hamshira
const TM={ru:{...T.ru,roles:['Помощник по уходу','Санитар','Медбрат, диплом есть'],talk:T.ru.talk.map(([q,h,f])=>[q,h,n=>f(n).replace('я изучила','я изучил').replace('узнала,','узнал,').replace('Готова ','Готов ')])},uz:{...T.uz,roles:['Bemorga qarovchi','Sanitar','Hamshira, diplomim bor']}};
const lvN=s=>M()?s.replace('Младшая медсестра','Младший медбрат'):s;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mem={},ls={get(k){try{return localStorage.getItem(k)||mem[k]||''}catch(e){return mem[k]||''}},set(k,v){mem[k]=v;try{localStorage.setItem(k,v)}catch(e){}},del(k){delete mem[k];try{localStorage.removeItem(k)}catch(e){}}};
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- голос: записи golos/<фраза>.<язык>.mp3, каждая качается, когда нужна; звук включается после нажатия ----
let ac=null,an=null,src=null,bufs={},sound=true,ticket=0;
function unlock(){try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=1024;an.smoothingTimeConstant=.3;an.connect(ac.destination)}if(ac.state!=='running')ac.resume()}catch(e){ac=null}}
function bytes(d){const b=atob(d.slice(d.indexOf(',')+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer}
// нет записи: только текст на экране
function clip(k,lang){const id=k+'.'+lang;if(!A.rec.includes(id))return Promise.reject();
  return bufs[id]||(bufs[id]=fetch(A.base+'golos/'+id+'.mp3?v='+A.v).then(x=>{if(!x.ok)throw 0;return x.arrayBuffer()}).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no))).catch(e=>{delete bufs[id];throw e}))}
const hasVoice=lang=>A.rec.some(x=>x.endsWith('.'+lang));
function hush(){ticket++;if(src){try{src.stop()}catch(e){}src=null}}
// реплика: губы двигает только сама запись (см. lips). Нет записи, звук выключен или не загрузился: рот закрыт
function speak(k,lang){hush();if(!sound||!ac||!hasVoice(lang))return;const my=ticket,t0=Date.now();
  clip(k,lang).then(async b=>{if(my!==ticket||Date.now()-t0>7000)return; // медленный интернет: поздно начинать, текст уже прочитан
    if(ac.state!=='running')await ac.resume();if(my!==ticket||ac.state!=='running')return;
    const n=ac.createBufferSource();n.buffer=b;n.connect(an);n.onended=()=>{if(src===n)src=null};n.start();src=n}).catch(()=>{})}

// ---- лицо ----
const F={G:null,el:null,m:0,goal:0,o:0,w:0,t:0,last:0,run:false,blink:2,amp:0,k:1};
let tb=null,fb=null;
function faceInit(stage){const im=new Image();return new Promise(res=>{im.onload=()=>{const DP=Math.min(window.devicePixelRatio||1,2);const cw=stage.clientWidth,ch=Math.round(innerHeight*.56);
   const vw=Math.max(cw,Math.ceil(ch/930*864)); // холст шире экрана, чтобы плечи не обрезались краем
   const cv=document.createElement('canvas');cv.className='mn-cv';cv.width=Math.round(vw*DP);cv.height=Math.round(ch*DP);cv.style.cssText=`width:${vw}px;height:${ch}px;left:${(cw-vw)/2}px`;
   F.H=ch;F.DP=DP;
   try{F.G=new NastFace(cv,im,innerWidth<700?13000:18000);F.m=1;F.goal=1;paint();const gl=F.G.gl,px=new Uint8Array(4);gl.readPixels(cv.width>>1,Math.round(cv.height*.5),1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(gl.getError()||px[3]<200||px[0]<40)throw 'empty';
     cv.addEventListener('webglcontextlost',()=>pic(stage,im));F.m=0;stage.appendChild(cv);F.el=cv}catch(e){pic(stage,im)}
   fit(stage);res()};im.onerror=()=>res();im.src=A.base+'face.webp?v='+A.v})}
function pic(stage,im){F.G=null;if(F.el)F.el.remove();const i=im.cloneNode();i.className='mn-pic';i.alt='';stage.appendChild(i);F.el=i;F.m=1}
// когда шаг с большим содержимым, сцена ниже, а лицо уменьшается вместе с ней
function fit(stage){if(!F.G||!F.el)return;const h=parseFloat(getComputedStyle(stage).getPropertyValue('--px'))||stage.clientHeight;F.el.style.transform=`scale(${Math.min(1,h/F.H).toFixed(3)})`}
function lips(dt){let O=0,W=0;
  if(src&&an&&ac.state==='running'){if(!tb){tb=new Uint8Array(an.fftSize);fb=new Uint8Array(an.frequencyBinCount)}an.getByteTimeDomainData(tb);an.getByteFrequencyData(fb);let s=0,E=0,C=0,hi=0,all=1e-6;const hz=an.context.sampleRate/an.fftSize;
    for(let i=0;i<tb.length;i++){const v=(tb[i]-128)/128;s+=v*v}
    for(let i=1;i<fb.length;i++){if(!fb[i])continue;const v=Math.pow(10,(fb[i]/255*70-100)/10),f=i*hz;all+=v;if(f>4000)hi+=v;else if(f>250){E+=v;C+=v*f}}
    const db=20*Math.log10(Math.sqrt(s/tb.length)+1e-6);O=Math.pow(Math.min(1,Math.max(0,(db+36)/22)),1.3)*(1-.7*Math.min(1,hi/all*3))*.85;W=E?Math.min(1,Math.max(0,(1100-C/E)/800)):0}
  F.o+=(O-F.o)*(1-Math.exp(-dt*26));F.w+=(W-F.w)*(1-Math.exp(-dt*14))}
function paint(){const cv=F.el||F.G.cv;const W=F.G.gl.drawingBufferWidth,H=F.G.gl.drawingBufferHeight,k=H/930;const e=F.m*F.m*(3-2*F.m),a=Math.min(1,Math.max(0,(e-.85)/.15));
  const b=F.blink<0&&!reduce?1-Math.abs(F.blink+.11)/.11:0;
  F.G.draw({m:e,t:F.t,o:F.o*a,w:F.w,b:a?b*b*(3-2*b):0,sway:reduce?0:Math.sin(F.t*1.05)*.7,amp:F.amp,scale:k,ox:W/2-433*k,oy:-62*k,px:Math.max(1,H/420),line:.5*F.DP})}
function loop(n){if(!F.run)return;const d=Math.min(.05,Math.max(0,(n-F.last)/1000));F.last=n;F.t+=d;lips(d);
  F.m+=Math.sign(F.goal-F.m)*Math.min(Math.abs(F.goal-F.m),d/(reduce?.3:1.7));F.amp+=((F.m<.5?.6:0)-F.amp)*d*4;F.blink-=d;if(F.blink<-.22)F.blink=2.4+Math.random()*2.6;
  if(F.G)paint();requestAnimationFrame(loop)}

// ---- сцена ----
let root=null,o=null,step='',name='',draft={t:'',c:''},onClose=null,Q={seen:[],cur:''},V=null,talkI=0;const QMAX=3;const G=()=>o.g||0,qset=()=>A.qs[G()],qone=k=>qset().find(x=>x.k===k);// ответы для резюме лежат только в браузере ученицы (ms_cv), кнопка «Стереть» убирает их
// уровни можно сдавать не по порядку: в резюме идут только сданные (o.have), плакат «Мой путь» только после всех трёх
const whole=()=>!o.have||o.have.length>G(),aft=()=>whole()?'way':'quest';
// дата на плакате: день, когда его открыли в первый раз
const wayDay=()=>{let d=ls.get('ms_waydate');if(!/^\d{4}-\d\d-\d\d$/.test(d||'')){const n=new Date(),z=v=>String(v).padStart(2,'0');d=n.getFullYear()+'-'+z(n.getMonth()+1)+'-'+z(n.getDate());ls.set('ms_waydate',d)}return d};
const CVK='ms_cv',blank=()=>({role:-1,city:'',exp:'',when:3,contact:''});const newV=()=>{const v=blank();try{const d=JSON.parse(ls.get(CVK));if([0,1,2].includes(d.role))v.role=d.role;if([0,1,2,3].includes(d.when))v.when=d.when;[['city',40],['exp',300],['contact',60]].forEach(([k,n])=>{if(typeof d[k]==='string')v[k]=d[k].slice(0,n)})}catch(e){}return v};const keepV=()=>ls.set(CVK,JSON.stringify(V));const cvOk=()=>V.role>=0&&V.city.trim()&&V.contact.trim();const afterCv=()=>{if(G()===2){talkI=0;show('talk')}else show('quest')};
const wipe=()=>{ls.del(CVK);V=blank();show('cvask',true);const p=$('#mnW');p.textContent=L().wiped;p.hidden=false};
const $=s=>root.querySelector(s);
function stageH(big){const h=Math.round(innerHeight*(big||.27));const st=$('.mn-stage');st.style.setProperty('--px',h);st.style.height=h+'px';fit(st)}
function say(k,extra){const t=esc(A.lines[k][o.lang]);$('.mn-say').innerHTML=(extra?`<b>${esc(extra)}</b> `:'')+t}
function body(h){const b=$('.mn-body');b.innerHTML=h;root.scrollTop=0}
const btn=(id,t,c='')=>`<button type="button" class="mn-b ${c}" id="${id}">${t}</button>`;
const on=(id,f)=>{const e=$('#'+id);if(e)e.onclick=()=>{unlock();f()}};
const L=()=>(M()?TM:T)[o.lang];
const S={
 name(){const t=L();say('name');body(`<fieldset class="mn-seg two" id="mnWho"><legend>${t.whoQ}</legend>${t.whoB.map((x,i)=>`<button type="button" data-w="${'fm'[i]}" aria-pressed="${who==='fm'[i]}">${x}</button>`).join('')}</fieldset><input type="text" id="mnName" maxlength="48" autocomplete="name" placeholder="${t.ph}" aria-label="${t.ph}" value="${esc(name)}"><p class="mn-err" id="mnE" hidden>${t.needName}</p>`+btn('mnGo',t.next));
  $('#mnWho').querySelectorAll('button').forEach(b=>b.onclick=()=>{unlock();who=b.dataset.w;ls.set('ms_who',who);$('#mnWho').querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',z===b))});
  const i=$('#mnName');i.oninput=()=>{name=i.value};i.onkeydown=e=>{if(e.key==='Enter')$('#mnGo').click()};
  on('mnGo',()=>{const v=i.value.trim().replace(/\s+/g,' ');if(!v){$('#mnE').hidden=false;i.focus();return}name=v;ls.set(o.nameKey,v);ls.set('ms_who',who);i.blur();show('cert')})},
 cert(){const t=L();say('cert',name.split(' ')[0]+'!');const c=o.cert(name,M());const u=c.toDataURL('image/png');
  body(`<button type="button" class="mn-cert" id="mnC" aria-label="${t.zoom}"><img src="${u}" alt=""></button><p class="mn-cap">${esc(t.lvl(lvN(o.level[o.lang])))}. ${t.zoom}</p>`+btn('mnSave',t.certSave)+`<p class="mn-cap" id="mnOk" role="status" hidden></p>`+btn('mnGo',t.go,'g'));
  const r=root,lang=o.lang,save=()=>{if(TG()){o.openCert(name,M());return}const b=$('#mnSave'),note=x=>{if(root!==r||step!=='cert'||o.lang!==lang)return;b.disabled=false;const p=$('#mnOk');p.textContent=x;p.hidden=!x};b.disabled=true;
    saveFile({data:bin(c.toDataURL('image/jpeg',.95)),filename:certFile(lang,G()+1)}).then(()=>note(t.certOk),()=>note(t.certNo))};
  on('mnSave',save);on('mnC',()=>o.openCert(name,M()));on('mnGo',()=>show(G()?cvOk()?'cv':'cvask':'card'))},
 // 2 уровень: резюме; 3 уровень: то же резюме, дополненное первой помощью
 cvask(){const t=L();say('cvask');const seg=(id,q,list,v)=>`<fieldset class="mn-seg" id="${id}"><legend>${q}</legend>${list.map((x,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===v}">${x}</button>`).join('')}</fieldset>`;
  const fld=(id,q,v,max,ph='')=>`<label class="mn-fld"><span>${q}</span><input type="text" id="${id}" maxlength="${max}" placeholder="${ph}" value="${esc(v)}" autocomplete="off"></label>`;
  body(`<p class="mn-cap" id="mnW" role="status" hidden></p>`+(G()===2?`<p class="mn-cap">${t.cvAgain}</p>`:'')+seg('mnRole',t.roleQ,t.roles,V.role)+fld('mnCity',t.city,V.city,40)+`<label class="mn-fld"><span>${t.expQ}</span><textarea id="mnExp" maxlength="300" placeholder="${t.expPh}">${esc(V.exp)}</textarea></label>`+seg('mnWhen',t.when,t.whens,V.when)+fld('mnCont',t.contQ,V.contact,60)+`<p class="mn-err" id="mnE" hidden>${t.cvNeed}</p>`+btn('mnGo',t.make)+`<p class="mn-keep">${t.cvKeep}${G()===1?' '+t.cvNext:''}</p>`+btn('mnWipe',t.wipe,'t')+btn('mnNo',t.cvSkip,'t'));on('mnWipe',wipe);
  [['mnRole','role'],['mnWhen','when']].forEach(([id,k])=>$('#'+id).querySelectorAll('button').forEach(b=>b.onclick=()=>{unlock();V[k]=+b.dataset.v;keepV();$('#'+id).querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',z===b))}));
  [['mnCity','city'],['mnExp','exp'],['mnCont','contact']].forEach(([id,k])=>{$('#'+id).oninput=e=>{V[k]=e.target.value;keepV()}});
  on('mnGo',()=>{if(!cvOk()){$('#mnE').hidden=false;return}show('cv')});on('mnNo',afterCv)},
 cv(){const t=L();say('cv');const cvp=()=>({name:name||'…',role:V.role,city:V.city.trim(),exp:V.exp.trim().replace(/\s+/g,' '),when:V.when,contact:V.contact.trim(),levels:o.have||G()+1,man:M()}),one=l=>NastPapers.cv({lang:l,...cvp()});
  // на 2 уровне рядом с резюме окошко: можно сохранить сейчас или пройти 3 уровень и получить полное
  const two=G()===1&&!!o.next,oth=o.lang==='uz'?['mnRu',t.saveRu,'g',()=>file('ru')]:['mnUz',t.saveUz,'g',()=>file('uz')];const file=l=>{const c=one(l);return {link:{k:'cv',lang:l,...cvp()},data:NastPapers.pdf(new Uint8Array(bytes(c.toDataURL('image/jpeg',.93))),c.width,c.height),filename:l==='uz'?'rezyume.pdf':'rezume.pdf'}};
  paper('mn-a4',t.cvAlt,()=>one(o.lang),[name,V.city,V.exp,V.contact].join(' '),two?[['mnNow',t.saveNow,'',()=>file(o.lang)],oth]:[['mnRu',t.saveRu,'',()=>file('ru')],['mnUz',t.saveUz,'',()=>file('uz')]],t.fileOk,`<p class="mn-keep">${t.cvAsIs} ${t.cvKeep}</p>`+btn('mnEd',t.edit,'g')+btn('mnGo',t.cont,'g')+btn('mnWipe',t.wipe,'t'),whole()?G()===2?t.cvFull:'':t.cvPart);
  on('mnEd',()=>show('cvask'));on('mnWipe',wipe);on('mnGo',afterCv);
  if(two){const b=document.createElement('div');b.className='mn-more';b.innerHTML=`<p>${t.moreT}</p>`;const s=$('#mnNow');s.before(b);b.append(s);b.insertAdjacentHTML('beforeend',btn('mnL3',t.goL3,'g'));b.after($('#mnOk'));on('mnL3',()=>{const f=o.next;Mentor.close();if(f)f()})}},
 // 3 уровень: после резюме тренировка собеседования, последним плакат
 way(){const t=L();say('way');const one=()=>NastPapers.way(wp()),wp=()=>({lang:o.lang,man:M(),name:name||'…',levels:o.levels[o.lang].map(lvN),date:wayDay(),nums:o.nums});let c=null;
  paper('mn-way',t.wayAlt,()=>c=one(),name+o.levels[o.lang].join(''),[['mnSave',t.waySave,'',()=>({link:{k:'way',...wp()},data:bin(c.toDataURL('image/jpeg',.92)),filename:o.lang==='uz'?'mening-yolim.jpg':'moy-put.jpg'})]],t.fileOk,btn('mnGo',t.cont,'g'));
  on('mnGo',()=>show('quest'))},
 talk(){const t=L(),n=t.talk.length,q=t.talk[talkI];if(!talkI)say('talk');else $('.mn-say').innerHTML=`<b>${t.tip}</b> ${esc(q[1])}`;
  body(`<p class="mn-cap">${t.ofN(talkI+1,n)}</p><p class="mn-ask">${esc(q[0])}</p>${talkI?'':`<p class="mn-tip"><b>${t.tip}</b> ${esc(q[1])}</p>`}${btn('mnShow',t.show)}<div class="mn-tip" id="mnSm" hidden><b>${t.sample}</b> ${esc(q[2](name||'…'))}${errB(t)}</div>`+btn('mnGo',talkI<n-1?t.nextQ:t.cont,'g')+(talkI<n-1?btn('mnNo',t.skipT,'t'):''));
  on('mnShow',()=>{$('#mnSm').hidden=false;$('#mnShow').remove();errOn(`Собеседование, пример ответа: «${T.ru.talk[talkI][0]}»`)});on('mnGo',()=>{if(talkI<n-1){talkI++;show('talk',true)}else show(aft())});on('mnNo',()=>show(aft()))},
 // 1 уровень: открытка с именем для всех, фото не нужно
 card(){const t=L(),r=root,n=name||'…';say('card');let c=null,u='';
  body(`<button type="button" class="mn-card" id="mnC" aria-label="${esc(t.cardAlt(n))}" disabled><img alt=""></button>`+btn('mnSave',t.cardSave)+`<p class="mn-cap" id="mnOk" role="status" hidden></p>`+btn('mnGo',t.cont,'g'));
  const lang=o.lang,lv=lvN(o.level[lang]),here=()=>root===r&&step==='card'&&o.lang===lang;
  const cp={name:n,level:lv,lang,man:M()},paint=()=>{if(!here())return;c=NastCard.draw(cp);u=c.toDataURL('image/jpeg',.92);const b=$('#mnC');b.disabled=false;b.firstChild.src=u};
  paint();NastCard.fonts(n,lv,'Молодец! Barakalla! Hamshira Медсестра Медбрат').then(paint);
  on('mnC',()=>{if(u)Mentor.zoom(u,lang,t.cardHold)});
  on('mnSave',()=>{if(!c)return;const b=$('#mnSave'),note=(x,ok)=>{if(!here())return;b.disabled=false;const p=$('#mnOk');p.textContent=x;p.hidden=!x};b.disabled=true;
    saveFile({link:{k:'card',...cp},data:bin(u),filename:lang==='uz'?'hamshira-pro-otkritka.jpg':'medsestra-pro-otkrytka.jpg'}).then(k=>note(k==='tg'?t.tgSave:t.fileOk),()=>note(t.cardNo))});
  on('mnGo',()=>show('quest'))},
 // до 3 вопросов, ответы заготовлены; уже открытый ответ можно перечитать бесплатно
 quest(){const t=L(),left=QMAX-Q.seen.length,ids=qset().map(x=>x.k);
  if(Q.cur)$('.mn-say').innerHTML=`<span class="mn-q">${t.you}: ${esc(qone(Q.cur).q[o.lang])}</span>${esc(A.lines[Q.cur][o.lang])}<span class="mn-ex"><b>${t.ex}</b> ${esc(t.from(qone(Q.cur).s[o.lang]))}</span>${errB(t)}`,errOn(`Вопрос: «${qone(Q.cur).q.ru}»`);else say('quest');
  body(`<p class="mn-left" role="status"><span aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<left?'on':''}"></i>`).join('')}</span>${t.left(left)}</p><div class="mn-qs">${ids.filter(k=>left||Q.seen.includes(k)).map(k=>`<button type="button" data-q="${k}" ${k===Q.cur?'aria-current="true"':''}>${esc(qone(k).q[o.lang])}${Q.seen.includes(k)?`<small>${t.seen}</small>`:''}</button>`).join('')}</div>${left?'':`<p class="mn-cap">${t.end}</p>`}<p class="mn-pv">${t.disc}</p>`+btn('mnGo',t.cont,left?'g':''));
  root.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{unlock();const k=b.dataset.q;if(!Q.seen.includes(k)){if(Q.seen.length>=QMAX)return;Q.seen.push(k)}Q.cur=k;show('quest')});on('mnGo',()=>show('ask'))},
 ask(){const t=L();say('ask');body(`<textarea id="mnT" maxlength="1500" placeholder="${t.askPh}" aria-label="${t.askPh}">${esc(draft.t)}</textarea><input type="text" id="mnK" maxlength="80" placeholder="${t.contact}" aria-label="${t.contact}" value="${esc(draft.c)}"><p class="mn-err" id="mnE" hidden>${t.empty}</p>`+btn('mnGo',t.send)+btn('mnNo',t.noask,'t'));
  const x=$('#mnT');x.oninput=()=>{draft.t=x.value};$('#mnK').oninput=e=>{draft.c=e.target.value};
  on('mnGo',()=>{const v=draft.t.trim(),e=$('#mnE'),b=$('#mnGo'),r=root;if(v.length<2){e.textContent=t.empty;e.hidden=false;x.focus();return}
    b.disabled=true;b.textContent=t.sending;e.hidden=true;
    send('💬 После экзамена'+(name?', '+name:''),v,draft.c.trim()).then(f=>{if(root!==r)return;draft.t='';draft.f=f;show('bye')},()=>{if(root!==r||step!=='ask')return;b.disabled=false;b.textContent=t.send;e.textContent=t.sendErr;e.hidden=false})});
  on('mnNo',()=>{draft.t='';Mentor.close()})},
 // вне Telegram бот не может написать первым: ссылка связывает человека с его пожеланием, как в feedback.js
 bye(){const t=L();say('bye');body(`<p class="mn-pv">${t.errOk}${TG()?'':' '+t.tgNote}</p>`+(TG()?'':`<a class="mn-b g mn-a" target="_blank" rel="noopener" href="${BOT+draft.f}">${t.tgBtn}</a>`)+btn('mnGo',t.fin));on('mnGo',()=>Mentor.close())}
};
// сохранить файл. В Telegram скачать нельзя: открываем sohranit.html в обычном браузере, данные идут после # и на сервер не попадают
function bin(u){return new Blob([bytes(u)],{type:'image/jpeg'})}
const certFile=(l,g)=>(l==='uz'?'guvohnoma-hamshira-pro-':'svidetelstvo-medsestra-pro-')+g+'.jpg';
function paper(cls,alt,make,text,saves,ok,rest,top=''){const t=L(),r=root,st=step,lang=o.lang;let u='';const here=()=>root===r&&step===st&&o.lang===lang;
  body((top?`<p class="mn-cap">${top}</p>`:'')+`<button type="button" class="mn-card ${cls}" id="mnC" aria-label="${esc(alt)}"><img alt=""></button>`+saves.map(x=>btn(x[0],x[1],x[2])).join('')+`<p class="mn-cap" id="mnOk" role="status" hidden></p>`+rest);
  const paint=()=>{if(!here())return;u=make().toDataURL('image/jpeg',.92);$('#mnC').firstChild.src=u};paint();NastCard.fonts(text,'Резюме Опыт Мой путь Mening yo\'lim Kasb Pro 0123').then(paint);
  on('mnC',()=>{if(u)Mentor.zoom(u,lang,t.cardHold)});
  saves.forEach(([id,,,f])=>on(id,()=>{const b=$('#'+id),z=f();b.disabled=true;const note=x=>{if(!here())return;b.disabled=false;const p=$('#mnOk');p.textContent=x;p.hidden=!x};saveFile(z).then(k=>note(k==='tg'?t.tgSave:ok),()=>note(t.paperNo))}))}
const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function saveFile({data,filename,link}){const tg=TG();if(tg&&tg.openLink&&link){tg.openLink(new URL(A.base+'sohranit.html#d='+b64(JSON.stringify(link)),location.href).href);return 'tg'}
  const a=document.createElement('a'),h=URL.createObjectURL(data);a.href=h;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(h),60000);return 'saved'}
const BIG={name:.46,cert:.33,bye:.4}; // доля экрана под лицо, на остальных шагах .27
function show(s,quiet){const was=step;if(was)name=ls.get(o.nameKey)||name;step=s;stageH(BIG[s]);S[s]();if(!quiet)voice();else if(was!==s||s==='talk')hush()}
// со второго вопроса собеседования записи нет, вступление не повторяем
function voice(){if(step==='talk'&&talkI)hush();else speak(key(),o.lang)}
const key=()=>step==='quest'&&Q.cur?Q.cur:step;
function head(){const t=L();$('.mn-id').innerHTML=`<b>${t.who}</b>${t.role}`;const sb=$('#mnS');sb.hidden=!hasVoice(o.lang);sb.textContent=sound?'🔊':'🔇';sb.setAttribute('aria-label',t.snd);sb.setAttribute('aria-pressed',sound);$('#mnL').textContent=o.lang==='ru'?'UZ':'RU';$('#mnL').setAttribute('aria-label',o.lang==='ru'?'O\'zbekcha':'Русский');$('#mnX').setAttribute('aria-label',t.close);root.setAttribute('aria-label',t.who)}
const Mentor=window.Mentor={
 unlock,hasVoice,
 open(opt){if(root)return;o=opt;onClose=opt.onClose;name=ls.get(o.nameKey);step='';draft={t:'',c:'',f:''};Q={seen:[],cur:''};V=newV();talkI=0;who=ls.get('ms_who')==='m'?'m':'f';
  root=document.createElement('div');root.className='mn';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
  root.innerHTML='<div class="mn-in"><div class="mn-top"><button type="button" class="mn-ib" id="mnS"></button><button type="button" class="mn-ib" id="mnL"></button><button type="button" class="mn-ib" id="mnX">✕</button></div><div class="mn-stage"></div><div class="mn-main"><div class="mn-box"><p class="mn-id"></p><div class="mn-say" aria-live="polite"></div></div><div class="mn-body"></div></div></div>';
  document.body.appendChild(root);document.body.style.overflow='hidden';document.body.classList.add('mn-on');head();
  const r=root;$('#mnX').onclick=()=>this.close();$('#mnS').onclick=()=>{unlock();sound=!sound;head();if(sound&&A.lines[key()])voice();else hush()};
  $('#mnL').onclick=()=>{unlock();o.lang=o.lang==='ru'?'uz':'ru';if(o.onLang)o.onLang(o.lang);head();show(step)};
  const first=name&&ls.get('ms_who')?'cert':'name';$('.mn-main').style.visibility='hidden';stageH(BIG[first]);requestAnimationFrame(()=>r.classList.add('on'));
  F.el=null;F.G=null;F.o=0;F.t=0;faceInit($('.mn-stage')).then(()=>{if(root!==r)return;if(F.G)F.m=0;F.goal=0;F.run=true;F.last=performance.now();requestAnimationFrame(loop);
   setTimeout(()=>{if(root===r)F.goal=1},reduce?0:700);setTimeout(()=>{if(root!==r)return;$('.mn-main').style.visibility='';show(first)},F.G&&!reduce?2100:200)})},
 close(){if(!root)return;hush();const r=root;root=null;step='';F.goal=0;r.classList.remove('on');setTimeout(()=>{F.run=!!root;r.remove()},400);document.body.style.overflow='';document.body.classList.remove('mn-on');const gl=F.G&&F.G.gl;if(gl)setTimeout(()=>{const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()},500);V=null;if(onClose)onClose()},
 zoom(u,lang,cap){const b=document.createElement('div');b.className='mn-lb';b.innerHTML=`<button type="button" class="mn-ib" aria-label="${T[lang].close}">✕</button><img src="${u}" alt=""><p>${cap}</p>`;b.onclick=e=>{if(e.target.tagName!=='IMG')b.remove()};document.body.appendChild(b);b.querySelector('button').focus();return b},
 dbg:F,isOpen:()=>!!root
};
addEventListener('keydown',e=>{if(e.key!=='Escape'||document.querySelector('.kc-bg'))return;const b=document.querySelector('.mn-lb');if(b)b.remove();else if(root)Mentor.close()});
addEventListener('resize',()=>{if(root&&step)stageH(BIG[step])});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
})();
