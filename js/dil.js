// Saytın dilləri. Hər sətir: [azərbaycanca, English, Русский, Türkçe].
// Səhifədəki mətni dəyişəndə buradakı birinci sütunu da eyni cür dəyiş, yoxsa tərcümə tapılmır.
window.HarborDil = (() => {
  const LANGS = ['az', 'en', 'ru', 'tr'];
  const ROWS = [
    // menyu
    ['Ana səhifə', 'Home', 'Главная', 'Ana sayfa'],
    ['Məqalələr', 'Articles', 'Статьи', 'Makaleler'],
    ['Xəbərlər', 'News', 'Новости', 'Haberler'],
    ['Podcast', 'Podcast', 'Подкаст', 'Podcast'],
    ['Dəstək ol', 'Support us', 'Поддержать', 'Destek ol'],
    ['Ehtiyaclar', 'Needs', 'Помощь', 'İhtiyaçlar'],
    ['Əlaqə', 'Contact', 'Контакты', 'İletişim'],
    ['Ana səhifəyə qayıt', 'Back to home', 'На главную', 'Ana sayfaya dön'],
    ['Harbor haqqında', 'About Harbor', 'О Harbor', 'Harbor hakkında'],
    ['Menyunu aç', 'Open menu', 'Открыть меню', 'Menüyü aç'],
    ['Bağla', 'Close', 'Закрыть', 'Kapat'],
    ['Dil', 'Language', 'Язык', 'Dil'],
    ['Səhifədən tez çıx', 'Leave this page quickly', 'Быстро покинуть страницу', 'Sayfadan hızlı çık'],
    ['Tez çıxış (Esc)', 'Quick exit (Esc)', 'Быстрый выход (Esc)', 'Hızlı çıkış (Esc)'],
    // hərəkətli zolaq
    ['Son yeniliklər', 'Latest updates', 'Последние обновления', 'Son yenilikler'],
    ['Xəbər', 'News', 'Новость', 'Haber'],
    ['Məqalə', 'Article', 'Статья', 'Makale'],
    // ana səhifə
    ['Qafqazın trans və kuir', 'Media for the trans and queer', 'Медиа для транс- и квир-', "Kafkasya'nın trans ve kuir"],
    ['icması üçün media.', 'community of the Caucasus.', 'сообщества Кавказа.', 'topluluğu için medya.'],
    ['Harbor — Qafqazda yaşayan trans və kuir icma üçün məlumat, qarşılıqlı dəstək və ehtiyac təminatı platformasıdır. Burada həmçinin öz hekayələrini bizimlə bölüşə bilərsən.',
      'Harbor is a platform for information, mutual support and essential items for the trans and queer community in the Caucasus. You can also share your own stories with us here.',
      'Harbor — платформа информации, взаимной поддержки и помощи с необходимыми вещами для транс- и квир-сообщества Кавказа. Здесь также можно поделиться с нами своими историями.',
      "Harbor, Kafkasya'da yaşayan trans ve kuir topluluk için bilgi, karşılıklı destek ve ihtiyaç sağlama platformudur. Burada kendi hikâyelerini de bizimle paylaşabilirsin."],
    ['Kömək istə / Kömək et', 'Get help / Give help', 'Получить / оказать помощь', 'Yardım iste / Yardım et'],
    ['Məqalələrə bax', 'Read articles', 'Читать статьи', 'Makalelere bak'],
    ['göndərilmiş ehtiyac əşyası', 'essential items sent', 'отправлено нужных вещей', 'gönderilen ihtiyaç eşyası'],
    ['dərc olunmuş məqalə', 'articles published', 'опубликовано статей', 'yayımlanan makale'],
    ['aktiv iane sponsoru', 'active donors', 'активных спонсоров', 'aktif bağışçı'],
    ['Təsirimiz rəqəmlərdə', 'Our impact in numbers', 'Наша работа в цифрах', 'Sayılarla etkimiz'],
    ['dərc olunmuş məqalə və bölüm', 'articles and episodes published', 'опубликовано статей и выпусков', 'yayımlanan makale ve bölüm'],
    ['Oxu və öyrən', 'Read and learn', 'Читай и узнавай', 'Oku ve öğren'],
    ['Sağlamlıq, hüquq və şəxsi təcrübə mövzularında məqalə və bloq yazıları.',
      'Articles and blog posts on health, law and personal experience.',
      'Статьи и записи о здоровье, праве и личном опыте.',
      'Sağlık, hukuk ve kişisel deneyim üzerine makale ve blog yazıları.'],
    ['İanənlə həm əşya, həm də əməliyyat xərclərinin qarşılanmasına kömək et.',
      'Your donation helps cover both items and running costs.',
      'Пожертвование помогает оплачивать и вещи, и текущие расходы.',
      'Bağışınla hem eşya hem de işletme giderlerinin karşılanmasına yardım et.'],
    ['Ehtiyacını bildir', 'Tell us what you need', 'Расскажи, что нужно', 'İhtiyacını bildir'],
    ['Lazım olan əşyanı rumuzla bildir, icma səni tək qoymasın.',
      'Use a nickname to tell us what you need. The community is here for you.',
      'Напиши под псевдонимом, что тебе нужно. Сообщество рядом.',
      'İhtiyacın olan eşyayı takma adla bildir, topluluk seni yalnız bırakmasın.'],
    ['Son xəbərlər', 'Latest news', 'Последние новости', 'Son haberler'],
    ['Son yazılar', 'Latest articles', 'Последние статьи', 'Son yazılar'],
    ['Hamısına bax →', 'See all →', 'Смотреть все →', 'Tümünü gör →'],
    ['Yüklənir...', 'Loading...', 'Загрузка...', 'Yükleniyor...'],
    ['liman', 'a safe haven', 'гавань', 'liman'],
    ['Bir gəmi üçün liman sadəcə coğrafi nöqtə deyil. Fırtınadan sonra nəfəs alacağın, lövbər sala biləcəyin, heç kimin səni oradan qovmayacağını bildiyin yerdir.',
      'For a ship, a harbor is more than a point on the map. It is where you catch your breath after a storm, where you can drop anchor and know that no one will drive you away.',
      'Для корабля гавань — не просто точка на карте. Это место, где можно перевести дух после шторма, бросить якорь и знать, что никто тебя не прогонит.',
      'Bir gemi için liman yalnızca coğrafi bir nokta değildir. Fırtınadan sonra nefes alacağın, demir atabileceğin, kimsenin seni kovmayacağını bildiğin yerdir.'],
    ['Bu adı təsadüfən seçmədik. Hər kəsin həyatında bir "fırtına" anı olur. Özünü tanımaq, ailənə açılmaq, cəmiyyətin gözündə "fərqli" olmaq. Həmin anlarda lazım olan şey nə mükəmməl cavablardır, nə də tələsik qərarlar. Sadəcə dayana biləcəyin, nəfəs ala biləcəyin bir yer.',
      'We did not choose this name by chance. Everyone faces a "storm" at some point: getting to know yourself, coming out to your family, being "different" in the eyes of society. In those moments you need neither perfect answers nor rushed decisions. Just a place where you can stop and breathe.',
      'Мы выбрали это имя не случайно. В жизни каждого человека бывает свой «шторм»: узнавать себя, открыться семье, быть «не таким, как все» в глазах общества. В такие моменты нужны не идеальные ответы и не поспешные решения, а просто место, где можно остановиться и перевести дух.',
      'Bu adı tesadüfen seçmedik. Herkesin hayatında bir "fırtına" anı olur. Kendini tanımak, ailene açılmak, toplumun gözünde "farklı" olmak. O anlarda gereken şey ne kusursuz cevaplar ne de aceleyle verilmiş kararlardır. Sadece durabileceğin, nefes alabileceğin bir yer.'],
    ['Harbor da elə bu məqsədlə var. Sənin liman anın. İstər burda sadəcə oxumağa, istər kömək istəməyə, istərsə də başqasına əl uzatmağa gəl.',
      'That is why Harbor exists. This is your harbor moment. Come just to read, to ask for help, or to reach out to someone else.',
      'Для этого и существует Harbor. Твоя минута в гавани. Приходи просто почитать, попросить о помощи или протянуть руку другим.',
      'Harbor da tam bu amaçla var. Senin liman anın. İster sadece okumaya, ister yardım istemeye, istersen de başkasına el uzatmaya gel.'],
    ['Bizdən xəbərdar ol', 'Stay in touch', 'Будь на связи', 'Bizden haberdar ol'],
    ['Yeni məqalə, podcast bölümü və elanları Telegram kanalımızda paylaşırıq. Emailini soruşmuruq.',
      'We share new articles, podcast episodes and announcements on our Telegram channel. We do not ask for your email.',
      'Новые статьи, выпуски подкаста и объявления мы публикуем в нашем Telegram-канале. Мы не спрашиваем твой email.',
      'Yeni makaleleri, podcast bölümlerini ve duyuruları Telegram kanalımızda paylaşıyoruz. E-postanı sormuyoruz.'],
    ['Telegram kanalına keç', 'Open the Telegram channel', 'Перейти в Telegram-канал', 'Telegram kanalına git'],
    // məqalə, xəbər, podcast
    ['Məqalələr & Bloq', 'Articles & Blog', 'Статьи и блог', 'Makaleler ve Blog'],
    ['Hamısı', 'All', 'Все', 'Tümü'],
    ['Sağlamlıq', 'Health', 'Здоровье', 'Sağlık'],
    ['Hüquq', 'Law', 'Право', 'Hukuk'],
    ['Şəxsi hekayə', 'Personal story', 'Личная история', 'Kişisel hikâye'],
    ['sağlamlıq', 'health', 'здоровье', 'sağlık'],
    ['hüquq', 'law', 'право', 'hukuk'],
    ['hekayə', 'story', 'история', 'hikâye'],
    ['Qafqaz', 'Caucasus', 'Кавказ', 'Kafkasya'],
    ['Dünya', 'World', 'Мир', 'Dünya'],
    ['← Məqalələrə qayıt', '← Back to articles', '← К статьям', '← Makalelere dön'],
    ['← Xəbərlərə qayıt', '← Back to news', '← К новостям', '← Haberlere dön'],
    ['Mənbə:', 'Source:', 'Источник:', 'Kaynak:'],
    ['Bu mətn hələlik yalnız azərbaycan dilindədir.', 'This text is only available in Azerbaijani for now.', 'Этот текст пока доступен только на азербайджанском языке.', 'Bu metin şimdilik yalnızca Azerbaycan dilinde.'],
    ['Hələ məqalə yoxdur.', 'No articles yet.', 'Статей пока нет.', 'Henüz makale yok.'],
    ['Hələ xəbər yoxdur.', 'No news yet.', 'Новостей пока нет.', 'Henüz haber yok.'],
    ['Hələ bölüm yoxdur.', 'No episodes yet.', 'Выпусков пока нет.', 'Henüz bölüm yok.'],
    ['Məqalələr yüklənə bilmədi.', 'Articles could not be loaded.', 'Не удалось загрузить статьи.', 'Makaleler yüklenemedi.'],
    ['Xəbərlər yüklənə bilmədi.', 'News could not be loaded.', 'Не удалось загрузить новости.', 'Haberler yüklenemedi.'],
    ['Bölümlər yüklənə bilmədi.', 'Episodes could not be loaded.', 'Не удалось загрузить выпуски.', 'Bölümler yüklenemedi.'],
    ['Harbor podcast bölümlərində icma üzvləri öz hekayələrini, mütəxəssislər isə sağlamlıq və hüquq mövzularını danışır. Yeni bölüm hər iki həftədən bir yayımlanır.',
      'In the Harbor podcast, community members tell their stories and experts talk about health and law. A new episode comes out every two weeks.',
      'В подкасте Harbor участники сообщества рассказывают свои истории, а специалисты говорят о здоровье и праве. Новый выпуск выходит раз в две недели.',
      "Harbor podcast'inde topluluk üyeleri kendi hikâyelerini, uzmanlar ise sağlık ve hukuk konularını anlatıyor. İki haftada bir yeni bölüm yayımlanıyor."],
    ['Bölüm', 'Episode', 'Выпуск', 'Bölüm'],
    ['dəq', 'min', 'мин', 'dk'],
    ['Dinlə', 'Listen', 'Слушать', 'Dinle'],
    ['Dayandır', 'Pause', 'Пауза', 'Duraklat'],
    ['Tezliklə', 'Coming soon', 'Скоро', 'Yakında'],
    ['Səsi açmaq mümkün olmadı.', 'The audio could not be played.', 'Не удалось воспроизвести аудио.', 'Ses açılamadı.'],
    // dəstək
    ['Verdiyin hər ianə birbaşa iki istiqamətə yönəlir: icma üzvlərinin bildirdiyi ehtiyac əşyalarının alınması və platformanın davamlı fəaliyyəti.',
      'Every donation goes directly to two things: buying the items community members ask for, and keeping the platform running.',
      'Каждое пожертвование идёт на две цели: покупку вещей, о которых просят участники сообщества, и работу платформы.',
      'Verdiğin her bağış doğrudan iki yere gider: topluluk üyelerinin bildirdiği ihtiyaç eşyalarının alınması ve platformun sürekliliği.'],
    ['Bizə kofe al', 'Buy us a coffee', 'Угостить нас кофе', 'Bize kahve ısmarla'],
    ['Ödəniş ayrıca saytda aparılır, kart məlumatın Harbor-a düşmür. Adın və mesajın həmin saytda görünə bilər, istəmirsənsə, əsl adını yazma.',
      'Payment takes place on a separate site, and Harbor never receives your card details. Your name and message may be visible there, so do not use your real name if you prefer to keep it private.',
      'Оплата проходит на отдельном сайте, Harbor не получает данные твоей карты. Имя и сообщение могут быть видны на том сайте; если не хочешь этого, не указывай настоящее имя.',
      "Ödeme ayrı bir sitede yapılır, kart bilgilerin Harbor'a ulaşmaz. Adın ve mesajın o sitede görünebilir; istemiyorsan gerçek adını yazma."],
    ['Onlayn ianə tezliklə açılacaq.', 'Online donations are coming soon.', 'Онлайн-пожертвования скоро появятся.', 'Çevrimiçi bağış yakında açılacak.'],
    ['İndi dəstək olmaq istəyirsənsə,', 'If you would like to support us now,', 'Если хочешь поддержать нас сейчас,', 'Şimdi destek olmak istiyorsan'],
    ['bizə yaz', 'write to us', 'напиши нам', 'bize yaz'],
    // ehtiyaclar
    ['Sənin təhlükəsizliyin birinci yerdədir', 'Your safety comes first', 'Твоя безопасность на первом месте', 'Güvenliğin önce gelir'],
    ['Adını soruşmuruq, rumuz kifayətdir. Yazdıqların göndərilməzdən əvvəl şifrələnir və onu yalnız Harbor komandası oxuya bilir. IP ünvanını müraciətlə birlikdə saxlamırıq. Müraciətlər 30 gündən sonra silinir.',
      'We do not ask for your name; a nickname is enough. What you write is encrypted before it is sent, and only the Harbor team can read it. We do not store your IP address with your request. Requests are deleted after 30 days.',
      'Мы не спрашиваем имя, достаточно псевдонима. Текст шифруется перед отправкой, и прочитать его может только команда Harbor. Мы не сохраняем твой IP-адрес вместе с обращением. Обращения удаляются через 30 дней.',
      'Adını sormuyoruz, takma ad yeterli. Yazdıkların gönderilmeden önce şifrelenir ve yalnızca Harbor ekibi okuyabilir. IP adresini başvurunla birlikte saklamıyoruz. Başvurular 30 gün sonra silinir.'],
    ['Əlaqə üçün adın və nömrən görünməyən ayrıca hesab istifadə et, ev ünvanını yazma. İnternet provayderin bu sayta daxil olduğunu görə bilər. Bunu gizlətmək istəyirsənsə, Tor Browser istifadə et.',
      'For contact, use a separate account that does not show your name or number, and do not write your home address. Your internet provider may be able to see that you visited this site. If you want to hide that, use Tor Browser.',
      'Для связи используй отдельный аккаунт, где не видны твоё имя и номер, и не указывай домашний адрес. Твой интернет-провайдер может видеть, что ты заходишь на этот сайт. Чтобы скрыть это, используй Tor Browser.',
      'İletişim için adının ve numaranın görünmediği ayrı bir hesap kullan, ev adresini yazma. İnternet sağlayıcın bu siteye girdiğini görebilir. Bunu gizlemek istiyorsan Tor Browser kullan.'],
    ['Formalar hazırda bağlıdır', 'The forms are currently closed', 'Формы сейчас закрыты', 'Formlar şu anda kapalı'],
    ['Bizə', 'You can write to us at', 'Нам можно написать на', 'Bize'],
    ['ünvanına yaza bilərsən.', '.', '.', 'adresinden yazabilirsin.'],
    ['Kömək istəyirəm', 'I need help', 'Мне нужна помощь', 'Yardım istiyorum'],
    ['Sənə lazım olan əşyanı bildir. Əsl adını yazmağa ehtiyac yoxdur, rumuz kifayətdir.',
      'Tell us what you need. There is no need for your real name; a nickname is enough.',
      'Напиши, что тебе нужно. Настоящее имя не требуется, достаточно псевдонима.',
      'İhtiyacın olan eşyayı bildir. Gerçek adını yazmana gerek yok, takma ad yeterli.'],
    ['Binder', 'Binder', 'Биндер', 'Binder'],
    ['Body tape', 'Body tape', 'Тейп для тела', 'Vücut bandı'],
    ['Paket / packer', 'Packer', 'Пакер', 'Packer'],
    ['Packer', 'Packer', 'Пакер', 'Packer'],
    ['Gigiyena vasitələri', 'Hygiene products', 'Средства гигиены', 'Hijyen ürünleri'],
    ['Digər', 'Other', 'Другое', 'Diğer'],
    ['Nəyə ehtiyacın var?', 'What do you need?', 'Что тебе нужно?', 'Neye ihtiyacın var?'],
    ['Seç...', 'Choose...', 'Выбери...', 'Seç...'],
    ['Əlavə qeyd (ölçü, təcililik və s.)', 'Note (size, urgency, etc.)', 'Примечание (размер, срочность и т. д.)', 'Ek not (beden, aciliyet vb.)'],
    ['İstəyə bağlı', 'Optional', 'Необязательно', 'İsteğe bağlı'],
    ['Sənə necə çatmaq olar? (anonim rumuz, email, Telegram və s.)', 'How can we reach you? (nickname, email, Telegram, etc.)', 'Как с тобой связаться? (псевдоним, email, Telegram и т. д.)', 'Sana nasıl ulaşabiliriz? (takma ad, e-posta, Telegram vb.)'],
    ['Məs. @rumuz və ya email', 'E.g. @nickname or email', 'Напр. @псевдоним или email', 'Örn. @takmaad veya e-posta'],
    ['Göndər', 'Send', 'Отправить', 'Gönder'],
    ['Qəbul olundu. Komanda tezliklə səninlə əlaqə saxlayacaq.', 'Received. The team will contact you soon.', 'Принято. Команда скоро свяжется с тобой.', 'Alındı. Ekip yakında seninle iletişime geçecek.'],
    ['Kömək etmək istəyirəm', 'I want to help', 'Хочу помочь', 'Yardım etmek istiyorum'],
    ['Əşya bağışlamaq və ya çatdırılmasına dəstək olmaq istəyirsənsə, formu doldur.',
      'Fill in the form if you want to donate items or help deliver them.',
      'Заполни форму, если хочешь передать вещи или помочь с доставкой.',
      'Eşya bağışlamak veya teslimata destek olmak istiyorsan formu doldur.'],
    ['Əşya bağışlaram', 'Donate items', 'Передать вещи', 'Eşya bağışı'],
    ['Pulla dəstək', 'Financial support', 'Помощь деньгами', 'Maddi destek'],
    ['Çatdırılmada köməkçi oluram', 'Help with delivery', 'Помощь с доставкой', 'Teslimata yardım'],
    ['Necə kömək etmək istəyirsən?', 'How would you like to help?', 'Как ты хочешь помочь?', 'Nasıl yardım etmek istersin?'],
    ['Əşya bağışlayacam', 'I will donate items', 'Передам вещи', 'Eşya bağışlayacağım'],
    ['Pulla dəstək olacam', 'I will support financially', 'Помогу деньгами', 'Maddi destek olacağım'],
    ['Çatdırılmada köməkçi olacam', 'I will help with delivery', 'Помогу с доставкой', 'Teslimata yardım edeceğim'],
    ['Əlaqə (email və ya Telegram)', 'Contact (email or Telegram)', 'Контакт (email или Telegram)', 'İletişim (e-posta veya Telegram)'],
    ['Məs. email@domen.com', 'E.g. email@domain.com', 'Напр. email@domain.com', 'Örn. email@domain.com'],
    ['Təşəkkürlər. Tezliklə səninlə əlaqə saxlanılacaq.', 'Thank you. We will contact you soon.', 'Спасибо. Мы скоро свяжемся с тобой.', 'Teşekkürler. Yakında seninle iletişime geçeceğiz.'],
    ['Göndərmək alınmadı. Bir az sonra yenidən cəhd et və ya harbor.contactus@gmail.com ünvanına yaz.',
      'Sending failed. Try again a little later or write to harbor.contactus@gmail.com.',
      'Не удалось отправить. Попробуй ещё раз чуть позже или напиши на harbor.contactus@gmail.com.',
      'Gönderilemedi. Biraz sonra tekrar dene veya harbor.contactus@gmail.com adresine yaz.'],
    // əlaqə, alt hissə
    ['Sualın, təklifin, əməkdaşlıq fikrin var, ya da sadəcə bizimlə əlaqə saxlamaq istəyirsən? Aşağıdakı email ünvanına yaza bilərsən.',
      'Do you have a question, a suggestion or an idea for working together, or would you simply like to get in touch? Write to the email address below.',
      'Есть вопрос, предложение, идея сотрудничества или просто хочешь связаться с нами? Напиши на адрес ниже.',
      'Bir sorun, önerin, iş birliği fikrin mi var ya da sadece bizimle iletişime geçmek mi istiyorsun? Aşağıdaki e-posta adresine yazabilirsin.'],
    ['Yazışmalar məxfi saxlanılır. Cavab adətən bir neçə gün ərzində gəlir.',
      'We keep correspondence confidential. We usually reply within a few days.',
      'Мы сохраняем переписку в тайне. Обычно отвечаем в течение нескольких дней.',
      'Yazışmalar gizli tutulur. Genellikle birkaç gün içinde yanıt veririz.'],
    ['Qafqazın trans və kuir icması üçün media. İcma üçün, icma tərəfindən.',
      'Media for the trans and queer community of the Caucasus. For the community, by the community.',
      'Медиа для транс- и квир-сообщества Кавказа. Для сообщества, силами сообщества.',
      "Kafkasya'nın trans ve kuir topluluğu için medya. Topluluk için, topluluk tarafından."],
    ['Səhifələr', 'Pages', 'Страницы', 'Sayfalar'],
    ['Bizi izlə', 'Follow us', 'Мы в соцсетях', 'Bizi takip et'],
    ['Harbor. İcma üçün, icma tərəfindən. © 2027', 'Harbor. For the community, by the community. © 2027', 'Harbor. Для сообщества, силами сообщества. © 2027', 'Harbor. Topluluk için, topluluk tarafından. © 2027'],
    ["Baxış rejimi: bu səhifədəki qaralamaları ziyarətçilər görmür.", "Preview mode: visitors cannot see the drafts on this page.", "Режим просмотра: посетители не видят черновики на этой странице.", "Önizleme modu: ziyaretçiler bu sayfadaki taslakları görmez."],
    ["Axtarış", "Search", "Поиск", "Arama"],
    ["Məqalə, xəbər və podcast axtar", "Search articles, news and podcasts", "Искать статьи, новости и подкасты", "Makale, haber ve podcast ara"],
    ["Heç nə tapılmadı.", "Nothing found.", "Ничего не найдено.", "Hiçbir şey bulunamadı."],
    ["Tünd rejim", "Dark mode", "Тёмная тема", "Koyu tema"],
    ["Açıq rejim", "Light mode", "Светлая тема", "Açık tema"],
    ["Linki kopyala", "Copy link", "Скопировать ссылку", "Bağlantıyı kopyala"],
    ["Link kopyalandı", "Link copied", "Ссылка скопирована", "Bağlantı kopyalandı"],
    ["Məlumat", "Information", "Информация", "Bilgi"],
    ["Təcili kömək", "Urgent help", "Срочная помощь", "Acil yardım"],
    ["Suallar", "Questions", "Вопросы", "Sorular"],
    ["Məxfilik", "Privacy", "Конфиденциальность", "Gizlilik"],
    ["Təhlükədəsən?", "Are you in danger?", "Ты в опасности?", "Tehlikede misin?"],
    ["Təcili kömək səhifəsinə keç", "Go to the urgent help page", "Открыть страницу срочной помощи", "Acil yardım sayfasına git"],
    ["Hekayəni göndər", "Send your story", "Поделиться историей", "Hikâyeni gönder"],
    ["Yaşadığını, öyrəndiyini və ya başqalarına demək istədiyini yaz. Dərc etməzdən əvvəl adları, yerləri və səni tanıda biləcək detalları çıxarırıq.", "Write about what you have lived through, what you have learned or what you want to tell others. Before publishing, we remove names, places and details that could identify you.", "Напиши о том, что тебе довелось пережить, понять или хочется сказать другим. Перед публикацией мы убираем имена, места и детали, по которым тебя могут узнать.", "Yaşadıklarını, öğrendiklerini veya başkalarına söylemek istediklerini yaz. Yayımlamadan önce adları, yerleri ve seni tanıtabilecek ayrıntıları çıkarırız."],
    ["Yazdıqların göndərilməzdən əvvəl şifrələnir və onu yalnız Harbor komandası oxuya bilir. Başqa insanların adını və ünvanını yazma.", "What you write is encrypted before it is sent, and only the Harbor team can read it. Do not include the names or addresses of other people.", "Текст шифруется перед отправкой, и прочитать его может только команда Harbor. Не указывай имена и адреса других людей.", "Yazdıkların gönderilmeden önce şifrelenir ve yalnızca Harbor ekibi okuyabilir. Başkalarının adını ve adresini yazma."],
    ["Limit doldu. Artıq hissə kəsilib, davamını ayrıca göndər.", "Limit reached. Any extra text was cut off, so please send the rest separately.", "Достигнут лимит. Лишний текст обрезан, отправь продолжение отдельно.", "Sınıra ulaşıldı. Fazlası kesildi, devamını ayrıca gönder."],
    ["işarəli xanaları doldurmaq vacibdir.", "marks a required field.", "отмечены обязательные поля.", "işaretli alanları doldurmak zorunludur."],
    ["Bu xananı doldur.", "Please fill in this field.", "Заполни это поле.", "Bu alanı doldur."],
    ["Birini seç.", "Please choose an option.", "Выбери вариант.", "Birini seç."],
    ["Hekayən", "Your story", "Твоя история", "Hikâyen"],
    ["Dərc edə bilərik?", "May we publish it?", "Можно опубликовать?", "Yayımlayabilir miyiz?"],
    ["Bəli, adsız", "Yes, without a name", "Да, без имени", "Evet, isimsiz"],
    ["Bəli, rumuzla", "Yes, with a nickname", "Да, под псевдонимом", "Evet, takma adla"],
    ["Xeyr, yalnız komanda oxusun", "No, only the team should read it", "Нет, пусть прочитает только команда", "Hayır, yalnızca ekip okusun"],
    ["Rumuz və ya əlaqə", "Nickname or contact", "Псевдоним или контакт", "Takma ad veya iletişim"],
    ["Təşəkkürlər. Hekayən bizə çatdı.", "Thank you. We have received your story.", "Спасибо. Мы получили твою историю.", "Teşekkürler. Hikâyen bize ulaştı."],
  ];
  const MONTHS = {
    az: ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ru: ['янв.', 'февр.', 'марта', 'апр.', 'мая', 'июня', 'июля', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'],
    tr: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
  };
  const dict = new Map(ROWS.map((r) => [r[0], r]));
  const KEY = 'harbor-dil';

  let lang = 'az';
  try {
    const wanted = new URLSearchParams(location.search).get('lang') || localStorage.getItem(KEY);
    if (LANGS.includes(wanted)) lang = wanted;
  } catch { /* yaddaş bağlıdırsa, azərbaycanca */ }

  const t = (az) => (dict.get(az) || [])[LANGS.indexOf(lang)] || az;

  // Səhifədəki sabit mətnləri bir dəfə yadda saxlayır, dil dəyişəndə əvəz edir.
  const texts = [];
  const attrs = [];
  function scan(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const key = node.data.trim().replace(/\s+/g, ' ');
      if (dict.has(key)) texts.push([node, key, /^\s/.test(node.data) ? ' ' : '', /\s$/.test(node.data) ? ' ' : '']);
    }
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach((el) => {
      ['placeholder', 'aria-label', 'title'].forEach((a) => {
        if (dict.has(el.getAttribute(a))) attrs.push([el, a, el.getAttribute(a)]);
      });
    });
  }
  function apply() {
    document.documentElement.lang = lang;
    texts.forEach(([node, key, a, b]) => {
      const s = t(key);
      node.data = (s === '.' ? '' : a) + s + b;
    });
    attrs.forEach(([el, a, key]) => el.setAttribute(a, t(key)));
  }
  function set(next) {
    if (!LANGS.includes(next)) return;
    lang = next;
    try { localStorage.setItem(KEY, next); } catch { /* vacib deyil */ }
    apply();
  }

  // "2026-09-12" və köhnə "12 Sen 2026" formatlarını oxuyur
  function parseDate(s) {
    s = String(s || '').trim();
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return [+m[1], +m[2], +m[3]];
    m = s.match(/^(\d{1,2})\s+(\S{3})\S*\s+(\d{4})$/);
    const i = m ? MONTHS.az.indexOf(m[2].toLocaleLowerCase('az')) : -1;
    return i < 0 ? null : [+m[3], i + 1, +m[1]];
  }
  const dateKey = (s) => { const d = parseDate(s); return d ? d[0] * 10000 + d[1] * 100 + d[2] : 0; };
  const formatDate = (s) => { const d = parseDate(s); return d ? `${d[2]} ${MONTHS[lang][d[1] - 1]} ${d[0]}` : String(s || ''); };

  // Paneldən gələn yazının tərcüməsi; yoxdursa, azərbaycancası
  const has = (item, f) => lang === 'az' || !!(item[lang] && String(item[lang][f] || '').trim());
  const field = (item, f) => String((lang !== 'az' && has(item, f) ? item[lang][f] : item[f]) || '');

  return { t, scan, apply, set, has, field, dateKey, formatDate, dict, get lang() { return lang; } };
})();
