// Məlumat səhifələri: təcili kömək, suallar, məxfilik. Hər dil ayrıca yazılıb.
// Blok növləri: 'mətn', {h:'başlıq'}, {ol:[...]}, {card:{name, text, links:[[yazı, ünvan]]}}
window.HarborMelumat = (() => {
  const RR = ['rainbowrailroad.org', 'https://www.rainbowrailroad.org/request-help'];
  const EQ = [['+995 322 47 97 48', 'tel:+995322479748'], ['info@equality.ge', 'mailto:info@equality.ge'], ['equality.ge', 'https://equality.ge/en/contact/']];
  const PINK = [['+374 33 522533', 'tel:+37433522533'], ['pinkarmenia.org', 'https://www.pinkarmenia.org/en/contact-us']];
  const RIGHT = [['+374 11 880770', 'tel:+37411880770']];
  const R201 = [['barama.org/201report', 'https://barama.org/201report/']];
  const HELP = [['findahelpline.com', 'https://findahelpline.com/countries/az']];
  const MAIL = [['harbor.contactus@gmail.com', 'mailto:harbor.contactus@gmail.com']];

  const urgent = (x) => [
    x.intro, { card: { name: '112', text: x.n112, links: [['112', 'tel:112']] } }, x.police,
    { h: x.az }, { card: { name: '201 (Barama, Nafas)', text: x.r201, links: R201 } }, { card: { name: 'Find A Helpline', text: x.help, links: HELP } },
    { h: x.ge }, { card: { name: 'Equality Movement', text: x.eq, links: EQ } },
    { h: x.am }, { card: { name: 'Pink Armenia', text: x.pink, links: PINK } }, { card: { name: 'Right Side', text: x.right, links: RIGHT } },
    { h: x.intl }, { card: { name: 'Rainbow Railroad', text: x.rr, links: [RR] } },
    { h: x.safeH }, { ul: x.safe }, x.checked,
  ];

  return {
    urgent: {
      az: { title: 'Təcili kömək', blocks: urgent({
        intro: 'Harbor təcili xidmət deyil və müraciətlərə dərhal cavab verə bilmir. Təhlükədəsənsə, aşağıdakı əlaqələrdən istifadə et.',
        n112: 'Həyatın üçün birbaşa təhlükə varsa. Azərbaycan, Gürcüstan və Ermənistanda işləyir.',
        police: 'Polisə müraciət etməyi təhlükəsiz saymırsansa, əvvəlcə etibar etdiyin adama və ya aşağıdakı təşkilatlardan birinə yaz.',
        az: 'Azərbaycan', r201: 'Zorakılıq və ayrı-seçkilik hallarını anonim bildirmək üçün. Təcili yardım xidməti deyil.',
        help: 'Azərbaycandakı dəstək xətlərinin siyahısı.',
        ge: 'Gürcüstan', eq: 'Hüquqşünas, psixoloq, həkim və sosial işçi. Bazar ertəsi–cümə, 12:00–19:00.',
        am: 'Ermənistan', pink: 'Qaynar xətt, hüquqi, psixoloji və sosial dəstək.', right: 'Hüquqi dəstək.',
        intl: 'Beynəlxalq', rr: 'Zorakılıq və təqib riski olan LGBTQI+ insanlar üçün. Müraciət etdikdən sonra yoxlama olur, kömək zəmanətli deyil.',
        safeH: 'Yazmazdan əvvəl', safe: ['Mümkünsə, başqasının baxa bilmədiyi cihazdan yaz.', 'Brauzerin gizli rejimindən istifadə et. Tez çıxış düyməsi səhifəni bağlayır, amma tarixçəni silmir.', 'Zəng tarixçəsində nömrənin qalacağını nəzərə al.'],
        checked: 'Əlaqələr 31 dekabr 2026-cı ildə yoxlanılıb. İşləməyən nömrə görsən, bizə yaz.' }) },
      en: { title: 'Urgent help', blocks: urgent({
        intro: 'Harbor is not an emergency service and cannot reply immediately. If you are in danger, use the contacts below.',
        n112: 'If your life is in immediate danger. Works in Azerbaijan, Georgia and Armenia.',
        police: 'If contacting the police does not feel safe, write first to someone you trust or to one of the organisations below.',
        az: 'Azerbaijan', r201: 'For reporting violence and discrimination anonymously. It is not an emergency service.',
        help: 'A list of helplines in Azerbaijan.',
        ge: 'Georgia', eq: 'Lawyer, psychologist, doctor and social worker. Monday to Friday, 12:00–19:00.',
        am: 'Armenia', pink: 'Hotline, legal, psychological and social support.', right: 'Legal support.',
        intl: 'International', rr: 'For LGBTQI+ people at risk of violence or persecution. Requests are verified first, and help is not guaranteed.',
        safeH: 'Before you write', safe: ['If you can, use a device that others cannot look through.', 'Use a private browser window. The quick exit button leaves the page but does not clear your history.', 'Remember that a number you call stays in your call history.'],
        checked: 'Contacts checked on 31 December 2026. If a number does not work, please tell us.' }) },
      ru: { title: 'Срочная помощь', blocks: urgent({
        intro: 'Harbor не экстренная служба и не может ответить сразу. Если ты в опасности, используй контакты ниже.',
        n112: 'Если есть прямая угроза жизни. Работает в Азербайджане, Грузии и Армении.',
        police: 'Если обращаться в полицию небезопасно, сначала напиши тому, кому доверяешь, или в одну из организаций ниже.',
        az: 'Азербайджан', r201: 'Для анонимных сообщений о насилии и дискриминации. Это не экстренная служба.',
        help: 'Список линий поддержки в Азербайджане.',
        ge: 'Грузия', eq: 'Юрист, психолог, врач и социальный работник. Понедельник–пятница, 12:00–19:00.',
        am: 'Армения', pink: 'Горячая линия, юридическая, психологическая и социальная поддержка.', right: 'Юридическая поддержка.',
        intl: 'Международная помощь', rr: 'Для ЛГБТКИ+ людей, которым угрожает насилие или преследование. Обращения сначала проверяют, помощь не гарантирована.',
        safeH: 'Прежде чем писать', safe: ['По возможности пиши с устройства, к которому нет доступа у других.', 'Используй приватное окно браузера. Кнопка быстрого выхода закрывает страницу, но не удаляет историю.', 'Помни, что номер останется в истории звонков.'],
        checked: 'Контакты проверены 31 декабря 2026 года. Если номер не работает, напиши нам.' }) },
      tr: { title: 'Acil yardım', blocks: urgent({
        intro: 'Harbor bir acil yardım hizmeti değildir ve hemen yanıt veremez. Tehlikedeysen aşağıdaki iletişim bilgilerini kullan.',
        n112: "Hayatın doğrudan tehlikedeyse. Azerbaycan, Gürcistan ve Ermenistan'da çalışır.",
        police: 'Polise başvurmak senin için güvenli değilse, önce güvendiğin birine veya aşağıdaki kuruluşlardan birine yaz.',
        az: 'Azerbaycan', r201: 'Şiddet ve ayrımcılığı anonim bildirmek için. Acil yardım hizmeti değildir.',
        help: "Azerbaycan'daki destek hatlarının listesi.",
        ge: 'Gürcistan', eq: 'Avukat, psikolog, doktor ve sosyal hizmet uzmanı. Pazartesi–cuma, 12:00–19:00.',
        am: 'Ermenistan', pink: 'Destek hattı, hukuki, psikolojik ve sosyal destek.', right: 'Hukuki destek.',
        intl: 'Uluslararası', rr: 'Şiddet veya zulüm riski altındaki LGBTQI+ kişiler için. Başvurular önce doğrulanır, yardım garanti değildir.',
        safeH: 'Yazmadan önce', safe: ['Mümkünse başkalarının bakamayacağı bir cihaz kullan.', 'Tarayıcının gizli penceresini kullan. Hızlı çıkış düğmesi sayfadan çıkar ama geçmişi silmez.', 'Aradığın numaranın arama geçmişinde kalacağını unutma.'],
        checked: 'İletişim bilgileri 31 Aralık 2026 tarihinde kontrol edildi. Çalışmayan bir numara görürsen bize yaz.' }) },
    },

    faq: {
      az: { title: 'Suallar və cavablar', blocks: [
        { h: 'Müraciətdən sonra nə baş verir?' },
        { ol: ['Yazdıqların sənin brauzerində şifrələnir və sonra göndərilir.', 'Harbor komandası müraciəti açıb oxuyur.', 'Yazdığın rumuz, email və ya Telegram vasitəsilə səninlə əlaqə saxlayırıq.', 'Əşya varsa, onu necə çatdıracağımızı birlikdə razılaşdırırıq. Ev ünvanın lazım deyil.', 'Müraciət 30 gündən sonra avtomatik silinir.'] },
        'İstənilən əşyanı tapa biləcəyimizə söz verə bilmərik. Tapmasaq, bunu sənə açıq deyəcəyik.',
        { h: 'Əsl adımı yazmalıyam?' }, 'Xeyr. Rumuz kifayətdir. Səninlə əlaqə saxlaya bilməyimiz üçün işlək bir əlaqə yaz.',
        { h: 'Yazdığımı kim görə bilər?' }, 'Yalnız gizli açarı olan Harbor komandası. Hostinq şirkəti yalnız şifrəli mətni saxlayır.',
        { h: 'Cavab gəlmədi, nə edim?' }, 'Əlaqədə səhv ola bilər. Yenidən müraciət et və ya emailə yaz. Müraciətin məzmununu emaildə təkrarlamağa ehtiyac yoxdur.',
        { h: 'Müraciətimi sildirə bilərəm?' }, 'Bəli. Göndərdiyin günü və rumuzunu bizə yaz, silək.',
        { h: 'Saytdan sonra cihazımda iz qalır?' }, 'Brauzer tarixçəsində saytın ünvanı qala bilər. Gizli rejimdən istifadə et və ya tarixçəni sil. Tez çıxış düyməsi tarixçəni silmir.',
        { h: 'Təhlükədəyəm, Harbor kömək edə bilər?' }, 'Harbor təcili xidmət deyil. "Təcili kömək" səhifəsinə bax.', { go: 'urgent' } ] },
      en: { title: 'Questions and answers', blocks: [
        { h: 'What happens after I send a request?' },
        { ol: ['What you write is encrypted in your browser and then sent.', 'The Harbor team opens and reads your request.', 'We contact you through the nickname, email or Telegram you gave us.', 'If the item is available, we agree with you on how to deliver it. We do not need your home address.', 'The request is deleted automatically after 30 days.'] },
        'We cannot promise to find every item. If we cannot, we will tell you openly.',
        { h: 'Do I have to use my real name?' }, 'No. A nickname is enough. Please leave a contact that works so that we can reach you.',
        { h: 'Who can see what I write?' }, 'Only the Harbor team, who hold the private key. The hosting company stores only the encrypted text.',
        { h: 'I did not get a reply. What should I do?' }, 'There may be a mistake in the contact. Send a new request or write to our email. You do not need to repeat the details of your request in the email.',
        { h: 'Can I have my request deleted?' }, 'Yes. Tell us the day you sent it and your nickname, and we will delete it.',
        { h: 'Does visiting the site leave traces on my device?' }, 'The address may stay in your browser history. Use a private window or clear your history. The quick exit button does not clear it.',
        { h: 'I am in danger. Can Harbor help?' }, 'Harbor is not an emergency service. See the "Urgent help" page.', { go: 'urgent' } ] },
      ru: { title: 'Вопросы и ответы', blocks: [
        { h: 'Что происходит после обращения?' },
        { ol: ['Текст шифруется в твоём браузере и только потом отправляется.', 'Команда Harbor открывает и читает обращение.', 'Мы связываемся с тобой через указанный псевдоним, email или Telegram.', 'Если вещь есть, мы вместе договариваемся о передаче. Домашний адрес не нужен.', 'Через 30 дней обращение автоматически удаляется.'] },
        'Мы не можем обещать, что найдём любую вещь. Если не получится, скажем об этом прямо.',
        { h: 'Нужно ли указывать настоящее имя?' }, 'Нет. Достаточно псевдонима. Оставь рабочий контакт, чтобы мы могли ответить.',
        { h: 'Кто видит то, что я пишу?' }, 'Только команда Harbor, у которой есть закрытый ключ. Хостинг хранит лишь зашифрованный текст.',
        { h: 'Ответа нет. Что делать?' }, 'Возможно, в контакте ошибка. Отправь обращение ещё раз или напиши на email. Повторять подробности в письме не нужно.',
        { h: 'Можно ли удалить моё обращение?' }, 'Да. Напиши нам день отправки и свой псевдоним, и мы его удалим.',
        { h: 'Остаются ли следы на моём устройстве?' }, 'Адрес сайта может остаться в истории браузера. Используй приватное окно или очисти историю. Кнопка быстрого выхода её не удаляет.',
        { h: 'Я в опасности. Harbor может помочь?' }, 'Harbor не экстренная служба. Смотри страницу «Срочная помощь».', { go: 'urgent' } ] },
      tr: { title: 'Sorular ve cevaplar', blocks: [
        { h: 'Başvurudan sonra ne olur?' },
        { ol: ['Yazdıkların tarayıcında şifrelenir, sonra gönderilir.', 'Harbor ekibi başvurunu açıp okur.', 'Verdiğin takma ad, e-posta veya Telegram üzerinden sana ulaşırız.', 'Eşya varsa nasıl teslim edeceğimizi birlikte kararlaştırırız. Ev adresin gerekmez.', 'Başvuru 30 gün sonra otomatik silinir.'] },
        'Her eşyayı bulabileceğimize söz veremeyiz. Bulamazsak bunu sana açıkça söyleriz.',
        { h: 'Gerçek adımı yazmalı mıyım?' }, 'Hayır. Takma ad yeterli. Sana ulaşabilmemiz için çalışan bir iletişim bilgisi bırak.',
        { h: 'Yazdıklarımı kim görebilir?' }, 'Yalnızca gizli anahtara sahip Harbor ekibi. Barındırma şirketi sadece şifreli metni saklar.',
        { h: 'Yanıt gelmedi, ne yapmalıyım?' }, 'İletişim bilgisinde hata olabilir. Yeniden başvur veya e-posta yaz. Başvurunun ayrıntılarını e-postada tekrarlaman gerekmez.',
        { h: 'Başvurumu sildirebilir miyim?' }, 'Evet. Gönderdiğin günü ve takma adını yaz, silelim.',
        { h: 'Cihazımda iz kalır mı?' }, 'Sitenin adresi tarayıcı geçmişinde kalabilir. Gizli pencere kullan veya geçmişi temizle. Hızlı çıkış düğmesi geçmişi silmez.',
        { h: 'Tehlikedeyim, Harbor yardım edebilir mi?' }, 'Harbor acil yardım hizmeti değildir. "Acil yardım" sayfasına bak.', { go: 'urgent' } ] },
    },

    privacy: {
      az: { title: 'Məxfilik', blocks: [
        'Mümkün qədər az məlumat toplayırıq. Burada nəyi, niyə və nə qədər saxladığımızı yazmışıq.',
        { h: 'Formalar' }, { ul: ['Yazdıqların göndərilməzdən əvvəl brauzerində şifrələnir. Onu yalnız Harbor komandası aça bilir.', 'Şifrəli mətnlə birlikdə yalnız göndərildiyi gün saxlanılır. IP ünvanını müraciətə yazmırıq.', 'Müraciətlər 30 gündən sonra avtomatik silinir. Hekayəni razılığınla dərc etsək, dərc olunmuş mətn qalır.'] },
        { h: 'Sayta daxil olanda' }, { ul: ['Reklam, analitika və izləyici kukilərdən istifadə etmirik.', 'Seçdiyin dil və rejim yalnız sənin brauzerində saxlanılır.', 'Sayt Netlify xidmətində yerləşir. O, saytı göstərmək və spamın qarşısını almaq üçün IP ünvanı kimi texniki məlumatı emal edir.', 'İnternet provayderin sayta daxil olduğunu görə bilər.'] },
        { h: 'Email və xarici linklər' }, { ul: ['Bizə email yazsan, məktub Gmail-də saxlanılır və formadakı kimi şifrələnmir. Həssas məlumatı emaildə yazma.', 'Telegram, Instagram, ödəniş və xəbər linkləri başqa saytlara aparır. Orada onların qaydaları keçərlidir.'] },
        { h: 'Məlumatı kiminlə bölüşürük?' }, 'Müraciətləri satmırıq və razılığın olmadan başqa təşkilata ötürmürük.',
        { h: 'Hüquqların' }, 'Sənə aid məlumatın silinməsini istəyə və sual verə bilərsən:', { card: { name: 'Email', text: '', links: MAIL } }, 'Son yenilənmə: 31 dekabr 2026.' ] },
      en: { title: 'Privacy', blocks: [
        'We collect as little as possible. This page explains what we keep, why and for how long.',
        { h: 'Forms' }, { ul: ['What you write is encrypted in your browser before it is sent. Only the Harbor team can open it.', 'Along with the encrypted text we store only the day it was sent. We do not record your IP address with the request.', 'Requests are deleted automatically after 30 days. If we publish a story with your consent, the published text stays.'] },
        { h: 'When you visit the site' }, { ul: ['We do not use advertising, analytics or tracking cookies.', 'Your language and theme choice are stored only in your browser.', 'The site is hosted by Netlify, which processes technical data such as your IP address to show the site and prevent spam.', 'Your internet provider may be able to see that you visited the site.'] },
        { h: 'Email and external links' }, { ul: ['If you email us, the message is stored in Gmail and is not encrypted the way the forms are. Do not send sensitive details by email.', 'Telegram, Instagram, payment and news links lead to other sites, where their own rules apply.'] },
        { h: 'Who do we share data with?' }, 'We do not sell requests, and we do not pass them to other organisations without your consent.',
        { h: 'Your rights' }, 'You can ask questions or ask us to delete information about you:', { card: { name: 'Email', text: '', links: MAIL } }, 'Last updated: 31 December 2026.' ] },
      ru: { title: 'Конфиденциальность', blocks: [
        'Мы собираем как можно меньше данных. Здесь написано, что мы храним, зачем и как долго.',
        { h: 'Формы' }, { ul: ['Текст шифруется в твоём браузере до отправки. Открыть его может только команда Harbor.', 'Вместе с зашифрованным текстом хранится только день отправки. IP-адрес в обращение мы не записываем.', 'Обращения автоматически удаляются через 30 дней. Если мы публикуем историю с твоего согласия, опубликованный текст остаётся.'] },
        { h: 'Когда ты заходишь на сайт' }, { ul: ['Мы не используем рекламу, аналитику и отслеживающие cookie.', 'Выбранные язык и тема хранятся только в твоём браузере.', 'Сайт размещён на Netlify. Этот сервис обрабатывает технические данные, например IP-адрес, чтобы показывать сайт и защищать его от спама.', 'Интернет-провайдер может видеть, что ты заходишь на сайт.'] },
        { h: 'Email и внешние ссылки' }, { ul: ['Письма хранятся в Gmail и не шифруются так, как формы. Не отправляй личные подробности по email.', 'Ссылки на Telegram, Instagram, оплату и новости ведут на другие сайты со своими правилами.'] },
        { h: 'С кем мы делимся данными?' }, 'Мы не продаём обращения и не передаём их другим организациям без твоего согласия.',
        { h: 'Твои права' }, 'Можно задать вопрос или попросить удалить данные о себе:', { card: { name: 'Email', text: '', links: MAIL } }, 'Обновлено: 31 декабря 2026 года.' ] },
      tr: { title: 'Gizlilik', blocks: [
        'Mümkün olduğunca az veri topluyoruz. Burada neyi, neden ve ne kadar süre sakladığımızı yazdık.',
        { h: 'Formlar' }, { ul: ['Yazdıkların gönderilmeden önce tarayıcında şifrelenir. Yalnızca Harbor ekibi açabilir.', 'Şifreli metinle birlikte yalnızca gönderildiği gün saklanır. IP adresini başvuruya kaydetmiyoruz.', 'Başvurular 30 gün sonra otomatik silinir. Hikâyeni onayınla yayımlarsak yayımlanan metin kalır.'] },
        { h: 'Siteye girdiğinde' }, { ul: ['Reklam, analiz veya takip çerezi kullanmıyoruz.', 'Seçtiğin dil ve tema yalnızca tarayıcında saklanır.', 'Site Netlify üzerinde barındırılıyor. Netlify, siteyi göstermek ve spamı önlemek için IP adresi gibi teknik verileri işler.', 'İnternet sağlayıcın siteye girdiğini görebilir.'] },
        { h: 'E-posta ve dış bağlantılar' }, { ul: ["Bize e-posta yazarsan ileti Gmail'de saklanır ve formlardaki gibi şifrelenmez. Hassas bilgileri e-postayla gönderme.", 'Telegram, Instagram, ödeme ve haber bağlantıları başka sitelere gider. Orada onların kuralları geçerlidir.'] },
        { h: 'Verileri kiminle paylaşıyoruz?' }, 'Başvuruları satmıyoruz ve onayın olmadan başka kuruluşlara iletmiyoruz.',
        { h: 'Hakların' }, 'Soru sorabilir veya seninle ilgili bilgilerin silinmesini isteyebilirsin:', { card: { name: 'E-posta', text: '', links: MAIL } }, 'Son güncelleme: 31 Aralık 2026.' ] },
    },
  };
})();
