// Уроки курса «На права». q — тема из questions.js, fig — рисунки как в questions.js
window.PL=[
{q:'signs',ic:'s:2.4',t:['Знаки: читаем по форме и цвету','Belgilar: shakli va rangidan o\'qiymiz'],b:[
['Не нужно зубрить каждый знак. Сначала запомните форму: она сразу говорит, что от вас хотят.','Har bir belgini yodlash shart emas. Avval shaklini eslab qoling: u sizdan nima talab qilinishini darhol aytadi.'],
['s:1.16 s:1.21 s:1.23','<b>Красный треугольник предупреждает.</b> Впереди опасность: снизьте скорость и смотрите внимательнее.','<b>Qizil uchburchak ogohlantiradi.</b> Oldinda xavf bor: tezlikni kamaytiring va diqqat bilan qarang.'],
['s:3.1 s:3.20 s:3.24','<b>Красный круг запрещает.</b> Нарисовано то, что делать нельзя, или число, которое нельзя превышать.','<b>Qizil doira taqiqlaydi.</b> Nima qilish mumkin emasligi yoki oshirib bo\'lmaydigan son chizilgan.'],
['s:4.1.1 s:4.3 s:4.5','<b>Синий круг приказывает.</b> Ехать можно только так, как показано.','<b>Ko\'k doira buyuradi.</b> Faqat ko\'rsatilgandek yurish mumkin.'],
['s:5.15 s:5.16.1 s:5.5','<b>Синий прямоугольник сообщает</b> об остановке, переходе, полосе, направлении.','<b>Ko\'k to\'rtburchak xabar beradi:</b> bekat, o\'tish joyi, bo\'lak, yo\'nalish.'],
['s:2.1 s:2.4 s:2.5','<b>Знаки приоритета</b> решают, кто едет первым. У них особая форма, чтобы узнать их даже под снегом и сзади.','<b>Imtiyoz belgilari</b> kim birinchi o\'tishini hal qiladi. Shakli alohida: qor ostida ham, orqadan ham taniladi.'],
['s:3.27 s:3.28','<b>Легко перепутать.</b> Крест: нельзя даже остановиться. Одна полоса: нельзя стоять, но высадить пассажира можно.','<b>Adashtirish oson.</b> Xoch: hatto to\'xtash ham mumkin emas. Bitta chiziq: to\'xtab turish mumkin emas, lekin yo\'lovchini tushirish mumkin.']]},
{q:'lights',ic:'l:r',t:['Светофор и регулировщик','Svetofor va tartibga soluvchi'],b:[
['Кто важнее: <b>регулировщик → светофор → знаки → правило «помеха справа»</b>. Если есть верхний, нижние не слушаем.','Kim ustun: <b>tartibga soluvchi → svetofor → belgilar → «o\'ngdagiga yo\'l ber» qoidasi</b>. Yuqoridagisi bo\'lsa, pastdagisiga qaralmaydi.'],
['l:gf l:y l:ry','<b>Мигающий зелёный</b>: ехать можно, скоро красный. <b>Жёлтый</b>: стоп, если успеваете остановиться без резкого тормоза. <b>Красный с жёлтым</b>: стоим, сейчас будет зелёный.','<b>Miltillovchi yashil</b>: yurish mumkin, tez orada qizil. <b>Sariq</b>: keskin tormozsiz ulgursangiz, to\'xtang. <b>Qizil bilan sariq</b>: turamiz, hozir yashil yonadi.'],
['g:front','<b>Грудь или спина к вам</b>, руки в стороны или опущены: стена, ехать нельзя.','<b>Ko\'kragi yoki orqasi sizga</b>, qo\'llari yonga yozilgan yoki tushirilgan: devor, yurish mumkin emas.'],
['g:side','<b>Бок к вам</b>: проход открыт, можно прямо и направо.','<b>Yoni sizga</b>: yo\'l ochiq, to\'g\'riga va o\'ngga mumkin.'],
['g:fwd g:left','<b>Правая рука вперёд.</b> Рука направлена на вас: только направо. Видите левый бок: можно во все стороны. Справа и сзади: стоять.','<b>O\'ng qo\'l oldinga.</b> Qo\'l sizga qaratilgan: faqat o\'ngga. Chap yonini ko\'ryapsiz: barcha tomonga. O\'ng va orqadan: turish kerak.'],
['g:up','<b>Рука вверх</b>: стоят все.','<b>Qo\'l yuqorida</b>: hamma to\'xtaydi.']]},
{q:'cross',ic:'s:1.6',t:['Перекрёстки: кто едет первым','Chorrahalar: kim birinchi o\'tadi'],b:[
['Перед каждым перекрёстком задайте себе три вопроса по порядку.','Har bir chorraha oldida o\'zingizga navbat bilan uchta savol bering.'],
['l:g','<b>1. Есть работающий светофор или регулировщик?</b> Едем по сигналу. Поворачиваете налево на круглый зелёный: пропустите встречных.','<b>1. Ishlayotgan svetofor yoki tartibga soluvchi bormi?</b> Signal bo\'yicha yuramiz. Dumaloq yashilda chapga burilsangiz, qarshidagilarni o\'tkazing.'],
['s:2.1 s:2.4 s:2.5','<b>2. Есть знаки приоритета?</b> На главной едете первым. «Уступите» и STOP: пропускаете всех на главной, и слева, и справа.','<b>2. Imtiyoz belgilari bormi?</b> Asosiy yo\'lda birinchi siz. «Yo\'l bering» va STOP: asosiy yo\'ldagi hammani, chapdagini ham, o\'ngdagini ham o\'tkazasiz.'],
[{me:'s',cars:[{f:'r',d:'s'}],signs:{b:'1.6'}},'<b>3. Знаков нет или стоит этот крест?</b> Дороги равнозначные: уступите тому, кто справа.','<b>3. Belgi yo\'qmi yoki shu xoch turibdimi?</b> Yo\'llar teng: o\'ngdagiga yo\'l bering.'],
['s:4.3','<b>Круг.</b> В Узбекистане первым едет тот, кто уже на круге.','<b>Aylana.</b> O\'zbekistonda aylanada yurayotgan birinchi o\'tadi.'],
['s:7.13','<b>Главная поворачивает?</b> Жирная линия на табличке показывает куда. Сначала едут все с главной, а между собой они решают «справа».','<b>Asosiy yo\'l buriladimi?</b> Taxtachadagi qalin chiziq qayerga ekanini ko\'rsatadi. Avval asosiydagilar o\'tadi, o\'zaro esa «o\'ngdagi» qoidasi bilan.']]},
{q:'man',ic:'s:5.11.1',t:['Перестроение, повороты, разворот','Bo\'lak almashtirish, burilish, qayrilish'],b:[
['Порядок всегда один: <b>зеркало → поворотник → ещё раз взгляд → манёвр</b>. Поворотник просит, но не даёт права ехать первым.','Tartib doim bitta: <b>ko\'zgu → burilish chirog\'i → yana bir qarash → manyovr</b>. Chiroq so\'raydi, lekin birinchi o\'tish huquqini bermaydi.'],
[0,'<b>Налево</b> поворачивают из крайней левой полосы, <b>направо</b> из крайней правой. Занимайте полосу заранее.','<b>Chapga</b> chetki chap bo\'lakdan, <b>o\'ngga</b> chetki o\'ng bo\'lakdan buriladi. Bo\'lakni oldindan egallang.'],
['s:3.19','<b>Разворот запрещён</b> на пешеходном переходе, в тоннеле, на мосту и под ним, на железнодорожном переезде и там, где дорогу видно меньше чем на <b>100 м</b>.','<b>Qayrilish taqiqlangan:</b> piyodalar o\'tish joyida, tunnelda, ko\'prik ustida va ostida, temir yo\'l kesishmasida va yo\'l <b>100 m</b> dan kam ko\'rinadigan joyda.'],
[0,'<b>Задний ход</b> нельзя на перекрёстках и везде, где нельзя разворачиваться.','<b>Orqaga yurish</b> chorrahada va qayrilish mumkin bo\'lmagan hamma joyda taqiqlangan.'],
[0,'<b>Выезжаете со двора, с парковки, с заправки?</b> Уступите всем.','<b>Hovlidan, turargohdan, zapravkadan chiqyapsizmi?</b> Hammaga yo\'l bering.']]},
{q:'speed',ic:'s:3.24',t:['Скорость: числа, которые спросят','Tezlik: so\'raladigan sonlar'],b:[
['Если на дороге нет знака с числом, действуют эти пределы для легковой машины:','Yo\'lda raqamli belgi bo\'lmasa, yengil mashina uchun shu chegaralar amal qiladi:'],
['tbl',[['20','Двор и жилая зона','Hovli va turar joy dahasi'],['30','300 м до и после школы и садика (по знакам)','Maktab va bog\'chadan 300 m oldin va keyin (belgilar bo\'yicha)'],['60','Ташкент, Нукус, областные и районные центры','Toshkent, Nukus, viloyat va tuman markazlari'],['70','Остальные населённые пункты','Boshqa aholi punktlari'],['100','Вне населённых пунктов','Aholi punktidan tashqarida']]],
[0,'<b>Реже спрашивают:</b> с прицепом вне города 80, при буксировке 50, грузовик с людьми в кузове 60.','<b>Kamroq so\'raladi:</b> tirkama bilan shahar tashqarisida 80, shatakda 50, kuzovida odam bor yuk mashinasi 60.'],
[0,'Предел не означает «надо ехать столько». В дождь, туман и гололёд едем медленнее.','Chegara «shuncha yurish kerak» degani emas. Yomg\'ir, tuman va yaxmalakda sekinroq yuramiz.']]},
{q:'over',ic:'s:3.20',t:['Обгон без риска','Xavfsiz quvib o\'tish'],b:[
['<b>Опережение</b>: едете быстрее соседа по своей стороне. <b>Обгон</b>: выезжаете на встречную и возвращаетесь. Лобовые аварии бывают именно при обгоне.','<b>O\'zib ketish</b>: o\'z tomoningizda yondagidan tezroq yurasiz. <b>Quvib o\'tish</b>: qarama-qarshi bo\'lakka chiqib, qaytasiz. Yuzma-yuz to\'qnashuv aynan shunda bo\'ladi.'],
['s:3.20 s:5.16.1 s:1.1','<b>Обгон запрещён:</b> в зоне знака, на пешеходном переходе, на железнодорожном переезде и за <b>100 м</b> до него, на мосту, в конце подъёма, где плохо видно, на регулируемом перекрёстке.','<b>Quvib o\'tish taqiqlangan:</b> belgi zonasida, piyodalar o\'tish joyida, temir yo\'l kesishmasida va undan <b>100 m</b> oldin, ko\'prikda, balandlik oxirida, yaxshi ko\'rinmaydigan joyda, tartibga solinadigan chorrahada.'],
[0,'Если полос в обе стороны четыре и больше, на встречную выезжать нельзя совсем.','Ikki tomonga to\'rtta va undan ko\'p bo\'lak bo\'lsa, qarama-qarshi tomonga umuman chiqish mumkin emas.'],
[0,'<b>Сомневаетесь, успеете ли?</b> Значит, не обгоняйте. А если обгоняют вас, не ускоряйтесь.','<b>Ulgurishga ishonchingiz yo\'qmi?</b> Demak, quvib o\'tmang. Sizni quvib o\'tishsa, tezlashmang.']]},
{q:'park',ic:'s:3.28',t:['Остановка и стоянка: метры','To\'xtash va to\'xtab turish: metrlar'],b:[
['<b>Остановка</b> до 10 минут. <b>Стоянка</b> дольше 10 минут. В Узбекистане свои числа, российские тесты здесь подведут.','<b>To\'xtash</b> 10 minutgacha. <b>To\'xtab turish</b> 10 minutdan ko\'p. O\'zbekistonda o\'z sonlari bor, Rossiya testlari bu yerda adashtiradi.'],
['tbl',[['3 м','Столько должно остаться до сплошной линии','Yaxlit chiziqqacha shuncha qolishi kerak'],['10 м','Перед пешеходным переходом','Piyodalar o\'tish joyidan oldin'],['15 м','От автобусной остановки','Avtobus bekatidan'],['30 м','От края пересекаемой дороги','Kesiladigan yo\'l chetidan'],['50 м','От железнодорожного переезда (стоянка)','Temir yo\'l kesishmasidan (to\'xtab turish)']]],
['s:3.29 s:3.30','<b>Одна белая черта</b>: нельзя стоять по нечётным числам. <b>Две</b>: по чётным.','<b>Bitta oq chiziq</b>: oyning toq kunlari turish mumkin emas. <b>Ikkita</b>: juft kunlari.'],
[0,'Открывая дверь, посмотрите в зеркало: рядом может ехать велосипед.','Eshikni ochishdan oldin ko\'zguga qarang: yoningizdan velosiped o\'tayotgan bo\'lishi mumkin.']]},
{q:'people',ic:'s:5.16.1',t:['Пешеходы, дети, автобусы','Piyodalar, bolalar, avtobuslar'],b:[
['s:1.20 s:5.16.1','<b>Треугольник</b> говорит, что переход впереди. <b>Синий квадрат</b> стоит у самого перехода. Уже у первого уберите ногу с газа.','<b>Uchburchak</b> o\'tish joyi oldinda ekanini aytadi. <b>Ko\'k kvadrat</b> o\'tish joyining o\'zida turadi. Birinchisidayoq gazdan oyog\'ingizni oling.'],
[0,'<b>Машина рядом остановилась у перехода?</b> Остановитесь тоже: за ней может идти человек, которого вы не видите.','<b>Yoningizdagi mashina o\'tish joyida to\'xtadimi?</b> Siz ham to\'xtang: ortida siz ko\'rmayotgan odam bo\'lishi mumkin.'],
[0,'<b>Слепому с белой тростью</b> уступаем в любом месте дороги.','<b>Oq hassali ko\'zi ojiz odamga</b> yo\'lning istalgan joyida yo\'l beramiz.'],
['s:5.12','<b>Автобус отъезжает от остановки</b> в городе: пропустите. Он ждать не должен.','<b>Avtobus shaharda bekatdan qo\'zg\'alsa</b>, o\'tkazib yuboring. U kutishi shart emas.'],
['s:1.21','<b>Мяч на дороге</b> означает, что следом бежит ребёнок. Тормозите сразу.','<b>Yo\'ldagi koptok</b> ortidan bola yugurishini bildiradi. Darhol tormoz bering.']]},
{q:'rail',ic:'s:1.1',t:['Переезд, магистраль, двор, горы','Kesishma, magistral, hovli, tog\'lar'],b:[
['s:1.1 s:1.2','<b>Железнодорожный переезд.</b> Красный сигнал запрещает ехать даже при открытом шлагбауме. Нет стоп-линии: 5 м до шлагбаума или 10 м до рельса.','<b>Temir yo\'l kesishmasi.</b> Shlagbaum ochiq bo\'lsa ham qizil signal yurishni taqiqlaydi. Stop-chiziq yo\'q bo\'lsa: shlagbaumgacha 5 m yoki relsgacha 10 m.'],
[0,'<b>Заглохли на рельсах?</b> Сначала высадите людей. Потом убирайте машину и отправьте людей вдоль путей предупредить поезд.','<b>Relsda o\'chib qoldingizmi?</b> Avval odamlarni tushiring. Keyin mashinani oling va poyezdni ogohlantirish uchun yo\'l bo\'ylab odam yuboring.'],
['s:5.1','<b>Автомагистраль:</b> нельзя разворачиваться, ехать назад, учиться водить.','<b>Avtomagistral:</b> qayrilish, orqaga yurish, haydashni o\'rganish mumkin emas.'],
['s:5.38','<b>Жилая зона:</b> не больше 20 км/ч, пешеход главный. При выезде уступите всем.','<b>Turar joy dahasi:</b> 20 km/soatgacha, piyoda imtiyozli. Chiqishda hammaga yo\'l bering.'],
['s:1.13 s:1.14','<b>Горы:</b> уступает тот, кто спускается. На нейтралке спускаться нельзя.','<b>Tog\'lar:</b> pastga tushayotgan yo\'l beradi. Neytralda tushish mumkin emas.']]},
{q:'light2',ic:'s:1.30',t:['Свет, аварийка и знак','Chiroqlar, avariya signali va belgi'],b:[
[0,'<b>Дальний на ближний</b> переключаем за <b>150 м</b> до встречной машины. Не слепите и того, кто едет впереди.','<b>Uzoq chiroqdan yaqinga</b> qarshidagi mashinagacha <b>150 m</b> qolganda o\'tamiz. Oldindagini ham qamashtirmang.'],
[0,'<b>Вас ослепили?</b> Аварийка, плавно тормозим, полосу не меняем.','<b>Sizni qamashtirishdimi?</b> Avariya chirog\'i, ohista tormoz, bo\'lakni o\'zgartirmaymiz.'],
['tbl',[['15 м','Знак аварийной остановки в населённом пункте, не ближе','Aholi punktida avariya to\'xtash belgisi, kamida'],['30 м','Вне населённого пункта, не ближе','Aholi punktidan tashqarida, kamida']]],
[0,'<b>Порядок при поломке:</b> аварийка → жилет → знак → телефон.','<b>Buzilganda tartib:</b> avariya chirog\'i → jilet → belgi → telefon.']]},
{q:'duty',ic:'s:5.3',t:['Обязанности водителя','Haydovchining majburiyatlari'],b:[
[0,'<b>С собой:</b> права, документ на машину, страховой полис.','<b>O\'zingiz bilan:</b> guvohnoma, mashina hujjati, sug\'urta polisi.'],
[0,'<b>До начала движения:</b> проверить тормоза, руль, свет, дворники. Пристегнуться самому и проверить пассажиров.','<b>Yurishdan oldin:</b> tormoz, rul, chiroq, tozalagichni tekshirish. Kamar taqish va yo\'lovchilarni tekshirish.'],
[0,'<b>Нельзя за руль:</b> после алкоголя, сильно уставшим, больным. Нельзя отдавать руль такому человеку.','<b>Rulga o\'tirish mumkin emas:</b> alkogoldan keyin, qattiq charchagan yoki kasal holda. Bunday odamga rulni berish ham mumkin emas.'],
[0,'<b>Дети:</b> до 7 лет в детском кресле, с 7 до 12 лет с ремнём и удерживающим устройством.','<b>Bolalar:</b> 7 yoshgacha bolalar o\'rindig\'ida, 7–12 yoshda kamar va ushlab turuvchi moslama bilan.'],
[0,'<b>При аварии:</b> остановиться, аварийка, знак, помощь людям, 103 и 102.','<b>YTHda:</b> to\'xtash, avariya chirog\'i, belgi, odamlarga yordam, 103 va 102.']]},
{q:'safe',ic:'s:1.15',t:['Безопасная езда: думаем наперёд','Xavfsiz haydash: oldindan o\'ylaymiz'],b:[
[0,'<b>Скорость вдвое больше, тормозной путь вчетверо длиннее.</b> На 60 км/ч машина проезжает почти 17 метров за секунду.','<b>Tezlik ikki baravar oshsa, tormoz yo\'li to\'rt marta uzayadi.</b> 60 km/soatda mashina bir soniyada 17 metrga yaqin yuradi.'],
[0,'<b>Правило двух секунд.</b> Машина впереди прошла столб, считайте «тысяча один, тысяча два». Доехали до столба раньше, значит дистанция мала. В дождь считайте до четырёх.','<b>Ikki soniya qoidasi.</b> Oldingi mashina ustundan o\'tdi, «bir ming bir, bir ming ikki» deb sanang. Ustunga oldinroq yetsangiz, masofa kam. Yomg\'irda to\'rtgacha sanang.'],
['s:1.11.1','<b>Тормозим до поворота</b>, а не в нём.','<b>Burilishdan oldin sekinlaymiz</b>, burilishda emas.'],
['s:1.15','<b>Скользко?</b> Всё плавно: газ, тормоз, руль.','<b>Sirpanchiqmi?</b> Hammasi ohista: gaz, tormoz, rul.']]},
{q:'aid',ic:'s:6.2',t:['Первая помощь при аварии','YTHda birinchi yordam'],b:[
[0,'<b>1. Безопасность.</b> Аварийка, знак, жилет. Посмотрите, нет ли огня и запаха бензина.','<b>1. Xavfsizlik.</b> Avariya chirog\'i, belgi, jilet. Olov va benzin hidi yo\'qligini tekshiring.'],
[0,'<b>2. Звоним 103.</b> Скажите адрес, сколько пострадавших и что с ними. Трубку не бросайте первым.','<b>2. 103 ga qo\'ng\'iroq.</b> Manzil, jabrlanganlar soni va holatini ayting. Go\'shakni birinchi bo\'lib qo\'ymang.'],
[0,'<b>3. Не дышит:</b> массаж сердца, 100–120 нажатий в минуту, глубина 5–6 см. Не останавливайтесь до приезда скорой.','<b>3. Nafas olmayapti:</b> yurak massaji, minutiga 100–120 bosish, chuqurligi 5–6 sm. Tez yordam kelguncha to\'xtamang.'],
[0,'<b>4. Сильная кровь:</b> прижмите рану чистой тканью и держите.','<b>4. Qattiq qon ketishi:</b> jarohatni toza mato bilan bosib turing.'],
[0,'<b>5. Без сознания, но дышит:</b> на бок.','<b>5. Hushsiz, lekin nafas olyapti:</b> yonboshlatish.'],
[0,'Урок помогает сдать теорию. Настоящие навыки лучше получить на курсах первой помощи.','Dars nazariyani topshirishga yordam beradi. Haqiqiy ko\'nikmani birinchi yordam kurslarida olgan ma\'qul.']]}
];
