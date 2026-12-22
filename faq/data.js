/* Kasb Pro: «Частые вопросы» (работа и учёба) — вопросы и ответы для тех, кто прошёл курс.
   ЕДИНСТВЕННЫЙ файл с текстами. Как обновлять:
   - common: ответы, одинаковые для всех профессий (законы, учёба, договор, заграница). Правится один раз.
   - apps.<папка приложения>: список в нужном порядке. Строка = ссылка на common, объект = ответ только для этой профессии.
   - checked: дата последней сверки с источниками, видна людям. После правок поднимите ?v= у скриптов faq/ в index.html приложений.
   Абзац = строка массива; строка с «• » в начале = пункт списка. links: [подпись, адрес]. src: источники (для сверки, людям не показываются). */
window.KASB_FAQ = {
  checked: { ru: 'декабрь 2026', uz: '2026-yil dekabr' },
  common: {
    kvalifikaciya: {
      q: { ru: 'Как получить официальный разряд или сертификат?', uz: 'Rasmiy razryad yoki sertifikatni qanday olish mumkin?' },
      a: {
        ru: ['Курс Kasb Pro готовит к экзамену, но сам разряд не присваивает. Официально подтвердить квалификацию можно так:',
          '• На работе: экзамен принимает квалификационная комиссия предприятия.',
          '• В техникуме: после учёбы и экзаменов выдают диплом.',
          '• В центре оценки квалификации: там могут признать навыки, полученные на практике и самостоятельно. Первые восемь создают в Ташкенте (Алмазарский и Шайхантахурский районы), Кибрае, Самарканде, Бухаре, Карши, Фергане и Ургенче. Работает ли центр, цену и список профессий уточняйте на платформе или в отделе занятости.',
          'Почему это важно: по указу № УП-190 диплом или сертификат постепенно станет обязательным при приёме на работу. С 1 января 2028 года это правило должно действовать по всей стране, а для строительства в Ташкенте, Самарканде и Намангане уже с 1 июня 2027 года.'],
        uz: ['Kasb Pro kursi imtihonga tayyorlaydi, lekin razryadni o\'zi bermaydi. Malakani rasman tasdiqlash yo\'llari:',
          '• Ishxonada: imtihonni korxonaning malaka komissiyasi oladi.',
          '• Texnikumda: o\'qish va imtihonlardan keyin diplom beriladi.',
          '• Malakani baholash markazida: amaliyotda va mustaqil o\'rganilgan ko\'nikmalar ham tan olinishi mumkin. Dastlabki sakkiztasi Toshkentda (Olmazor va Shayxontohur tumanlari), Qibray, Samarqand, Buxoro, Qarshi, Farg\'ona va Urganchda tashkil etilmoqda. Markaz ishlayotganini, narx va kasblar ro\'yxatini platformada yoki bandlik bo\'limida aniqlang.',
          'Nega bu muhim: PF-190-son farmonga ko\'ra, ishga kirishda diplom yoki sertifikat bosqichma-bosqich majburiy bo\'ladi. 2028-yil 1-yanvardan bu qoida butun mamlakatda amal qilishi kerak, Toshkent, Samarqand va Namangan shaharlarida qurilish sohasi uchun esa 2027-yil 1-iyundan.']
      },
      links: [[{ ru: 'Платформа квалификаций UZNQF', uz: 'UZNQF malaka platformasi' }, 'https://uznqf.uz/'], [{ ru: 'Указ № УП-190', uz: 'PF-190-son farmon' }, 'https://lex.uz/uz/docs/-7792559']],
      src: ['https://lex.uz/uz/docs/-7792559', 'https://talimxabarlari.uz/52319/']
    },
    dogovor: {
      q: { ru: 'На что смотреть, когда берут на работу?', uz: 'Ishga olishayotganda nimalarga e\'tibor berish kerak?' },
      a: {
        ru: ['• Просите письменный трудовой договор. В нём должны быть зарплата, график и обязанности.',
          '• Договор должны внести в Единую национальную систему труда. Проверить свои записи можно в личном кабинете my.mehnat.uz.',
          '• Не платите за то, чтобы вас взяли на работу, и не отдавайте паспорт в залог.',
          '• На разовом заказе заранее запишите в переписке: что делаете, цену, срок и кто покупает материалы.',
          'Если не платят или оформили без вашего ведома, обращайтесь в Государственную инспекцию труда: короткий номер 1176.'],
        uz: ['• Yozma mehnat shartnomasini so\'rang. Unda ish haqi, ish vaqti va vazifalar ko\'rsatilishi kerak.',
          '• Shartnoma Yagona milliy mehnat tizimiga kiritilishi kerak. O\'z yozuvlaringizni my.mehnat.uz shaxsiy kabinetida tekshirish mumkin.',
          '• Ishga olishlari uchun pul to\'lamang va pasportingizni garovga bermang.',
          '• Bir martalik buyurtmada oldindan yozishmada kelishib oling: qanday ish, narxi, muddati va materialni kim oladi.',
          'Haq to\'lashmasa yoki sizdan bexabar ishga rasmiylashtirishgan bo\'lsa, Davlat mehnat inspeksiyasiga murojaat qiling: qisqa raqam 1176.']
      },
      links: [['my.mehnat.uz', 'https://my.mehnat.uz/']],
      src: ['https://www.spot.uz/ru/2026/07/20/fake-employment', 'https://www.kadry.uz/article/3757-mymehnatuz-kak-voyti-v-enst-cherez-oneid-i-poluchit-kadrovye-dokumenty']
    }
  },
  apps: {
    elektrik: [
      {
        q: { ru: 'Я прошёл курс. Что делать дальше?', uz: 'Kursni tugatdim. Endi nima qilaman?' },
        a: {
          ru: ['Идите по шагам, ответы на каждый есть ниже:',
            '• Скачайте свидетельство Kasb Pro. Оно не официальное, но показывает, какие темы вы прошли.',
            '• Найдите мастера, который возьмёт вас учеником: без практики знания быстро забываются.',
            '• Узнайте, где подтвердить квалификацию официально и получить группу допуска.',
            '• Решите, как работать: устроиться в компанию или стать самозанятым.',
            '• Через несколько месяцев практики вернитесь к урокам следующего разряда.'],
          uz: ['Qadam-baqadam boring, har biriga javob quyida bor:',
            '• Kasb Pro guvohnomasini yuklab oling. U rasmiy emas, lekin qaysi mavzularni o\'tganingizni ko\'rsatadi.',
            '• Sizni shogirdlikka oladigan ustani toping: amaliyotsiz bilim tez unutiladi.',
            '• Malakani qayerda rasman tasdiqlash va elektr xavfsizligi guruhini olish mumkinligini aniqlang.',
            '• Qanday ishlashni hal qiling: kompaniyaga kirasizmi yoki o\'zini o\'zi band qilgan shaxs bo\'lasizmi.',
            '• Bir necha oylik amaliyotdan keyin keyingi razryad darslariga qayting.']
        },
        src: []
      },
      {
        q: { ru: 'Где искать первую работу электрика?', uz: 'Elektrik sifatida birinchi ishni qayerdan izlash kerak?' },
        a: {
          ru: ['• OLX.uz: там чаще всего ищут учеников и помощников. Ищите слова «ученик электрика», «электромонтажник», «elektrik shogird».',
            '• hh.uz: вакансии заводов, магазинов, клиник и управляющих компаний. Чаще просят опыт от 1 года.',
            '• Отдел занятости вашего района: вакансии и бесплатное обучение.',
            '• Знакомые мастера, прорабы и магазины электротоваров. Оставьте там свой номер: заказы часто идут через них.'],
          uz: ['• OLX.uz: shogird va yordamchilarni ko\'pincha shu yerda izlashadi. «Elektrik shogird», «elektromontajchi», «ученик электрика» so\'zlari bilan qidiring.',
            '• hh.uz: zavod, do\'kon, klinika va boshqaruv kompaniyalarining vakansiyalari. Ko\'pincha 1 yildan tajriba so\'raladi.',
            '• Tumaningizdagi bandlik bo\'limi: vakansiyalar va bepul o\'qish.',
            '• Tanish ustalar, prorablar va elektr mollari do\'konlari. Raqamingizni qoldiring: buyurtmalar ko\'pincha ular orqali keladi.']
        },
        links: [['OLX.uz', 'https://www.olx.uz/rabota/'], ['hh.uz', 'https://hh.uz/vacancies/elektrik']],
        src: ['https://hh.uz/vacancies/elektrik', 'https://www.olx.uz/rabota/tashkent/']
      },
      {
        q: { ru: 'У меня нет опыта. Как взять первую работу?', uz: 'Tajribam yo\'q. Birinchi ishni qanday topaman?' },
        a: {
          ru: ['Начните учеником или помощником у опытного мастера на 2–3 месяца. Так вы научитесь на настоящих объектах и не будете отвечать за всё сами.',
            '• Честно скажите: «Прошёл курс, знаю схемы и правила безопасности, хочу практики».',
            '• Покажите, что умеете: соберите на столе щиток без напряжения и сфотографируйте.',
            '• Купите минимум: указатель напряжения, мультиметр, отвёртки с изоляцией, стриппер.',
            '• Снимайте работу до и после. Через месяц у вас будет что показать заказчику.',
            'Не беритесь один за ввод в дом, щиты под напряжением и трёхфазную сеть, пока рядом нет опытного мастера.'],
          uz: ['Tajribali usta yonida 2–3 oy shogird yoki yordamchi bo\'lib boshlang. Shunda haqiqiy obyektlarda o\'rganasiz va hamma narsaga yolg\'iz javob bermaysiz.',
            '• Ochiq ayting: «Kursni o\'tdim, sxemalar va xavfsizlik qoidalarini bilaman, amaliyot kerak».',
            '• Nima qila olishingizni ko\'rsating: stol ustida kuchlanishsiz shchit yig\'ib, suratga oling.',
            '• Eng kerakli asboblarni oling: kuchlanish ko\'rsatkichi, multimetr, izolyatsiyali otvyortkalar, stripper.',
            '• Ishni oldin va keyin suratga oling. Bir oydan keyin buyurtmachiga ko\'rsatadigan narsangiz bo\'ladi.',
            'Yoningizda tajribali usta bo\'lmasa, uyga kirish liniyasi, kuchlanish ostidagi shchitlar va uch fazali tarmoqqa yolg\'iz qo\'l urmang.']
        },
        src: []
      },
      {
        q: { ru: 'Сколько платят и сколько просить за работу?', uz: 'Qancha to\'lashadi va ish uchun qancha so\'rash kerak?' },
        a: {
          ru: ['Ориентиры из объявлений конца 2026 года, в вашем городе может быть иначе:',
            '• Ученик или помощник: примерно 4–7 млн сумов в месяц.',
            '• Электрик с опытом 1–3 года: чаще 5–10 млн сумов в месяц.',
            '• Разовые работы в Ташкенте: розетка или выключатель от 40 000, светильник от 50 000, щиток с автоматами от 300 000 сумов, без материалов.',
            'Перед большим заказом посмотрите цены трёх мастеров рядом и назовите сумму после осмотра, а не по телефону.'],
          uz: ['2026-yil oxiridagi e\'lonlardan taxminiy raqamlar, shahringizda boshqacha bo\'lishi mumkin:',
            '• Shogird yoki yordamchi: oyiga taxminan 4–7 mln so\'m.',
            '• 1–3 yil tajribali elektrik: ko\'pincha oyiga 5–10 mln so\'m.',
            '• Toshkentda bir martalik ishlar: rozetka yoki o\'chirgich 40 000 dan, chiroq 50 000 dan, avtomatli shchit 300 000 so\'mdan, materialsiz.',
            'Katta buyurtmadan oldin yaqin atrofdagi uchta ustaning narxini ko\'ring va summani telefonda emas, joyni ko\'rgandan keyin ayting.']
        },
        src: ['https://hh.uz/vacancies/elektrik', 'https://www.olx.uz/rabota/tashkent/', 'https://domservice.uz/elektrika']
      },
      {
        q: { ru: 'Что такое группа допуска и нужна ли она мне?', uz: 'Elektr xavfsizligi guruhi nima va u menga kerakmi?' },
        a: {
          ru: ['Это официальное подтверждение, что вы знаете правила безопасности. Группы бывают от I до V. Без неё нельзя самостоятельно обслуживать электроустановки на предприятии.',
            '• Самостоятельная работа разрешена только с 18 лет.',
            '• На предприятии вас обучат на рабочем месте, потом комиссия проверит знания, присвоит группу и выдаст удостоверение.',
            '• Электрики, которые обслуживают и ремонтируют установки, проходят проверку знаний каждый год.',
            'Свидетельство Kasb Pro группу допуска не заменяет, но поможет подготовиться к проверке.'],
          uz: ['Bu xavfsizlik qoidalarini bilishingizning rasmiy tasdig\'i. Guruhlar I dan V gacha bo\'ladi. Usiz korxonada elektr qurilmalariga mustaqil xizmat ko\'rsatish mumkin emas.',
            '• Mustaqil ishlashga faqat 18 yoshdan ruxsat beriladi.',
            '• Korxonada sizni ish joyida o\'qitishadi, keyin komissiya bilimingizni tekshirib, guruh beradi va guvohnoma topshiradi.',
            '• Qurilmalarga xizmat ko\'rsatadigan va ta\'mirlaydigan elektriklarning bilimi har yili tekshiriladi.',
            'Kasb Pro guvohnomasi bu guruh o\'rnini bosmaydi, lekin tekshiruvga tayyorlanishga yordam beradi.']
        },
        links: [[{ ru: 'Правила № 712 на lex.uz', uz: '712-son qoidalar, lex.uz' }, 'https://www.lex.uz/uz/docs/-5091758']],
        src: ['https://www.lex.uz/uz/docs/-5091758', 'https://lex.uz/docs/6241295']
      },
      'kvalifikaciya',
      {
        q: { ru: 'Где учиться дальше бесплатно?', uz: 'Qayerda bepul o\'qishni davom ettirish mumkin?' },
        a: {
          ru: ['• Ваучер на обучение: государство платит за один курс. Он для безработных, семей из социального реестра и людей без официального дохода. Профессия «электромонтёр» была в списке ваучеров. Заявку подают в отделе занятости, через помощника хокима в махалле или на ecosys.mehnat.uz.',
            '• Техникум: учёба до 2–2,5 лет, приём летом через my.edu.uz. Есть и короткие курсы, спросите в ближайшем техникуме.',
            '• e-kasb.uz: бесплатный видеокурс по ремонту бытовых приборов и основам электроники, 28 уроков на узбекском.',
            'Важно: центры «Ishga marhamat» (мономарказы) до конца 2026 года превращают в центры оценки квалификации, и обучение там прекращают. Перед поездкой позвоните.'],
          uz: ['• O\'qish uchun vaucher: davlat bitta kurs uchun to\'laydi. U ishsizlar, ijtimoiy reyestrdagi oilalar va rasmiy daromadi yo\'q odamlar uchun. «Elektromontyor» kasbi vaucher ro\'yxatida bo\'lgan. Ariza bandlik bo\'limida, mahalladagi hokim yordamchisi orqali yoki ecosys.mehnat.uz saytida beriladi.',
            '• Texnikum: o\'qish 2–2,5 yilgacha, qabul yozda my.edu.uz orqali. Qisqa kurslar ham bor, eng yaqin texnikumdan so\'rang.',
            '• e-kasb.uz: maishiy texnika ta\'miri va elektronika asoslari bo\'yicha bepul videokurs, 28 ta dars, o\'zbek tilida.',
            'Muhim: «Ishga marhamat» markazlari (monomarkazlar) 2026-yil oxirigacha malakani baholash markazlariga aylantiriladi va u yerda o\'qitish to\'xtatiladi. Borishdan oldin qo\'ng\'iroq qiling.']
        },
        links: [['ecosys.mehnat.uz', 'https://ecosys.mehnat.uz/ru/'], ['my.edu.uz', 'https://my.edu.uz/'], ['e-kasb.uz', 'https://e-kasb.uz/courses/101']],
        src: ['https://infoedu.uz/ishsizlar-va-ijtimoiy-reyestr-azolariga-kasb-organish-uchun-vaucher-beriladi', 'https://www.spot.uz/oz/2025/01/27/free-courses/', 'https://talimxabarlari.uz/ru-uz/77125/', 'https://e-kasb.uz/courses/101', 'https://lex.uz/uz/docs/-7792559']
      },
      {
        q: { ru: 'Как законно работать на себя?', uz: 'O\'zim uchun qonuniy qanday ishlashim mumkin?' },
        a: {
          ru: ['Можно стать самозанятым. Электромонтаж в квартирах и частных домах для обычных людей есть в списке разрешённых видов на 2026 год, но нужен допуск по электробезопасности.',
            '• Регистрация: в приложении Soliq.',
            '• Налог: 1% с оборота, пока он не больше 1 млрд сумов в год.',
            '• Социальный взнос: не меньше 1 БРВ в год (сейчас 440 000 сумов), тогда год идёт в пенсионный стаж. До сих пор он был добровольным. 22 декабря 2026 года Сенат одобрил закон, который делает его обязательным.',
            '• Нанимать работников самозанятый не может. Для бригады или работы на объектах фирм откройте ИП.',
            'Правила часто меняются, поэтому перед регистрацией сверьтесь с приложением Soliq.'],
          uz: ['O\'zini o\'zi band qilgan shaxs bo\'lish mumkin. Oddiy odamlar uchun kvartira va xususiy uylarda elektr montaj ishlari 2026-yilgi ruxsat etilgan faoliyatlar ro\'yxatida bor, lekin elektr xavfsizligi bo\'yicha ruxsat kerak.',
            '• Ro\'yxatdan o\'tish: Soliq ilovasida.',
            '• Soliq: yillik aylanma 1 mlrd so\'mdan oshmaguncha aylanmaning 1 foizi.',
            '• Ijtimoiy soliq: yiliga kamida 1 BHM (hozir 440 000 so\'m), shunda yil pensiya stajiga kiradi. Shu paytgacha u ixtiyoriy edi. 2026-yil 22-dekabrda Senat uni majburiy qiladigan qonunni ma\'qulladi.',
            '• O\'zini o\'zi band qilgan shaxs ishchi yollay olmaydi. Brigada yoki firmalar obyektlarida ishlash uchun YaTT oching.',
            'Qoidalar tez-tez o\'zgaradi, shuning uchun ro\'yxatdan o\'tishdan oldin Soliq ilovasida tekshiring.']
        },
        links: [[{ ru: 'Налоговый комитет', uz: 'Soliq qo\'mitasi' }, 'https://gov.uz/ru/soliq']],
        src: ['https://yaran.uz/samozanyatye-2026/', 'https://pactum.uz/en/blog/samozanyatye-v-uzbekistane-2026-kto-mozhet-stat-nalogi-i-rabota-s-kompaniyami', 'https://www.gazeta.uz/ru/2026/12/22/self-employed-individuals-uzb/']
      },
      'dogovor',
      {
        q: { ru: 'Можно ли поехать электриком за границу?', uz: 'Chet elga elektrik bo\'lib borsa bo\'ladimi?' },
        a: {
          ru: ['Можно, но безопаснее через государственное Агентство по миграции, короткий номер 1282.',
            '• Европа, Россия и арабские страны: услуги Агентства бесплатны до 31 декабря 2026 года, потом условия уточните.',
            '• Южная Корея: 10 БРВ, около 4,4 млн сумов.',
            '• Визу, билеты и медосмотр оплачивают отдельно.',
            'Обычно нужны подтверждённая квалификация и язык страны, поэтому начните с них. Не отдавайте деньги посредникам, которые обещают «гарантированную визу».'],
          uz: ['Bo\'ladi, lekin davlatning Migratsiya agentligi orqali borish xavfsizroq, qisqa raqam 1282.',
            '• Yevropa, Rossiya va arab davlatlari: agentlik xizmati 2026-yil 31-dekabrgacha bepul, keyingi shartlarni aniqlang.',
            '• Janubiy Koreya: 10 BHM, taxminan 4,4 mln so\'m.',
            '• Viza, chipta va tibbiy ko\'rik alohida to\'lanadi.',
            'Odatda tasdiqlangan malaka va o\'sha mamlakat tili kerak, shuning uchun shulardan boshlang. «Kafolatli viza» va\'da qiladigan vositachilarga pul bermang.']
        },
        links: [[{ ru: 'Агентство по миграции', uz: 'Migratsiya agentligi' }, 'https://gov.uz/ru/migration']],
        src: ['https://gov.uz/ru/migration/news/view/235316']
      }
    ]
  }
};
