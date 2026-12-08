(function () {
  'use strict';

  var PHONE = '994553912020';

  // ------------------------------------------------------------------ texts
  var T = {
    buy: { az: 'Alış', ru: 'Купить', en: 'Buy' },
    sell: { az: 'Evini sat', ru: 'Продать', en: 'Sell' },
    about: { az: 'Haqqımızda', ru: 'О нас', en: 'About us' },
    back: { az: 'Ana səhifəyə qayıt', ru: 'На главную', en: 'Back to home' },
    h1: { az: 'Arzuladığınız evi tapın', ru: 'Найдите дом своей мечты', en: 'Find your dream home' },
    ownerCta: { az: 'Evinizi satırsınız?', ru: 'Продаёте дом?', en: 'Selling your home?' },
    area: { az: 'Ərazi', ru: 'Район', en: 'Area' },
    tikili: { az: 'Tikili', ru: 'Тип дома', en: 'Building' },
    rooms: { az: 'Otaq sayı', ru: 'Комнат', en: 'Rooms' },
    price: { az: 'Qiymət, AZN', ru: 'Цена, AZN', en: 'Price, AZN' },
    all: { az: 'Hamısı', ru: 'Все', en: 'All' },
    any: { az: 'İstənilən', ru: 'Любое', en: 'Any' },
    newB: { az: 'Yeni tikili', ru: 'Новостройка', en: 'New build' },
    oldB: { az: 'Köhnə tikili', ru: 'Вторичка', en: 'Resale' },
    min: { az: 'Min', ru: 'От', en: 'Min' },
    max: { az: 'Max', ru: 'До', en: 'Max' },
    noLimit: { az: 'Limitsiz', ru: 'Без лимита', en: 'No limit' },
    apply: { az: 'Tətbiq et', ru: 'Применить', en: 'Apply' },
    search: { az: 'Axtar', ru: 'Найти', en: 'Search' },
    forSale: { az: 'Satışda olan evlər', ru: 'Дома на продажу', en: 'Homes for sale' },
    saved: { az: 'Seçilmişlər', ru: 'Избранное', en: 'Saved' },
    premium: { az: 'Premium', ru: 'Премиум', en: 'Premium' },
    waWrite: { az: 'WhatsApp ilə yaz', ru: 'Написать в WhatsApp', en: 'Message on WhatsApp' },
    waSend: { az: 'WhatsApp ilə göndər', ru: 'Отправить в WhatsApp', en: 'Send on WhatsApp' },
    empty: { az: 'Hələ seçilmiş elan yoxdur. Bəyəndiyiniz evlərdə ulduza toxunun.', ru: 'В избранном пока пусто. Нажмите на звезду у понравившегося дома.', en: 'No saved homes yet. Tap the star on the homes you like.' },
    noResults: { az: 'Uyğun elan tapılmadı. Filtrləri dəyişib yenidən yoxlayın.', ru: 'Подходящих объявлений не найдено. Измените фильтры.', en: 'No matching listings. Try changing the filters.' },
    ownersKicker: { az: 'Ev sahibləri üçün', ru: 'Владельцам', en: 'For owners' },
    ownersTitle: { az: 'Evinizi bizimlə satın', ru: 'Продайте дом с нами', en: 'Sell your home with us' },
    ownersText: { az: 'Evinizin şəkil və videolarını WhatsApp ilə göndərin, ünvanı, otaq sayını və qiyməti yazın. Elanı biz hazırlayırıq.', ru: 'Отправьте фото и видео дома в WhatsApp, укажите адрес, количество комнат и цену. Объявление мы подготовим сами.', en: 'Send photos and videos of your home on WhatsApp with the address, number of rooms and price. We prepare the listing.' },
    step1: { az: 'Şəkil və video göndərin', ru: 'Отправьте фото и видео', en: 'Send photos and video' },
    step2: { az: 'Elanı biz yerləşdiririk', ru: 'Мы размещаем объявление', en: 'We publish the listing' },
    step3: { az: 'Makler alıcı ilə görüşür', ru: 'Маклер встречается с покупателем', en: 'Our agent meets the buyer' },
    footer: { az: 'Daşınmaz əmlak agentliyi · Bakı', ru: 'Агентство недвижимости · Баку', en: 'Real estate agency · Baku' },
    tabAll: { az: 'Əmlak', ru: 'Недвижимость', en: 'Listings' },
    tabFav: { az: 'Seçilmişlər', ru: 'Избранное', en: 'Saved' },
    addFav: { az: 'Seçilmişlərə əlavə et', ru: 'Добавить в избранное', en: 'Save' },
    removeFav: { az: 'Seçilmişlərdən çıxar', ru: 'Убрать из избранного', en: 'Remove from saved' },
    // listing page
    listingNo: { az: 'Elan №', ru: 'Объявление №', en: 'Listing №' },
    photos: { az: 'foto', ru: 'фото', en: 'photos' },
    video: { az: 'Video', ru: 'Видео', en: 'Video' },
    details: { az: 'Əsas məlumat', ru: 'Основное', en: 'Details' },
    descTitle: { az: 'Təsvir', ru: 'Описание', en: 'Description' },
    sArea: { az: 'Sahə', ru: 'Площадь', en: 'Area' },
    sFloor: { az: 'Mərtəbə', ru: 'Этаж', en: 'Floor' },
    sRen: { az: 'Təmir', ru: 'Ремонт', en: 'Renovation' },
    sDoc: { az: 'Sənəd', ru: 'Документ', en: 'Documents' },
    renYes: { az: 'Təmirli', ru: 'С ремонтом', en: 'Renovated' },
    renNo: { az: 'Təmirsiz', ru: 'Без ремонта', en: 'Not renovated' },
    kupcaYes: { az: 'Kupça var', ru: 'Есть купча', en: 'Title deed' },
    kupcaNo: { az: 'Kupça yoxdur', ru: 'Без купчи', en: 'No title deed' },
    auto: { az: 'Mesaj avtomatik yazılır:', ru: 'Сообщение заполнится автоматически:', en: 'The message is filled in for you:' },
    note: { az: 'Bütün suallar üçün yalnız UĞUR.AZ ilə əlaqə saxlayın. Maklerimiz baxış vaxtını sizinlə razılaşdıracaq.', ru: 'По всем вопросам обращайтесь только в UĞUR.AZ. Наш маклер согласует с вами время просмотра.', en: 'Please contact UĞUR.AZ only for all questions. Our agent will arrange a viewing time with you.' },
    notFound: { az: 'Elan tapılmadı.', ru: 'Объявление не найдено.', en: 'Listing not found.' },
    // about page
    aboutH1: { az: 'UĞUR.AZ — Bakıda etibarlı daşınmaz əmlak agentliyi', ru: 'UĞUR.AZ — надёжное агентство недвижимости в Баку', en: 'UĞUR.AZ — a trusted real estate agency in Baku' },
    aboutLead: { az: 'Biz ev almaq və satmaq istəyənlər üçün prosesi sadə, təhlükəsiz və şəffaf edirik. Hər elanı özümüz yoxlayır, hər müştəri ilə şəxsən işləyirik.', ru: 'Мы делаем покупку и продажу жилья простой, безопасной и прозрачной. Каждое объявление проверяем сами и с каждым клиентом работаем лично.', en: 'We make buying and selling a home simple, safe and transparent. We check every listing ourselves and work with every client personally.' },
    howTitle: { az: 'Necə işləyirik', ru: 'Как мы работаем', en: 'How we work' },
    how1: { az: 'Siz WhatsApp ilə yazırsınız — tək nömrə, sürətli cavab.', ru: 'Вы пишете в WhatsApp — один номер, быстрый ответ.', en: 'You message us on WhatsApp — one number, quick reply.' },
    how2: { az: 'Sizə şəxsi makler təyin olunur.', ru: 'Вам назначается личный маклер.', en: 'You get your own personal agent.' },
    how3: { az: 'Makler baxışı təşkil edir və alqı-satqını sona qədər müşayiət edir.', ru: 'Маклер организует просмотр и сопровождает сделку до конца.', en: 'Your agent arranges the viewing and guides the deal to the end.' },
    whyTitle: { az: 'Niyə UĞUR.AZ', ru: 'Почему UĞUR.AZ', en: 'Why UĞUR.AZ' },
    why1t: { az: 'Yoxlanılmış elanlar', ru: 'Проверенные объявления', en: 'Verified listings' },
    why1: { az: 'Hər evi özümüz görürük və çəkirik.', ru: 'Каждый дом мы видим и снимаем сами.', en: 'We visit and photograph every home ourselves.' },
    why2t: { az: 'Şəxsi makler', ru: 'Личный маклер', en: 'Personal agent' },
    why2: { az: 'Bir sual üçün bir insan.', ru: 'Один человек по всем вопросам.', en: 'One person for all your questions.' },
    why3t: { az: 'Şəffaf şərtlər', ru: 'Прозрачные условия', en: 'Transparent terms' },
    why3: { az: 'Gizli ödənişlər yoxdur.', ru: 'Никаких скрытых платежей.', en: 'No hidden fees.' },
    foundersTitle: { az: 'Təsisçilər', ru: 'Основатели', en: 'Founders' },
    founder: { az: 'Təsisçi', ru: 'Основатель', en: 'Founder' },
    f1: { az: 'Ayxan Əsgərov', ru: 'Айхан Асгаров', en: 'Aykhan Asgarov' },
    f2: { az: 'Yusif Qəribov', ru: 'Юсиф Гарибов', en: 'Yusif Garibov' },
    ctaTitle: { az: 'Sualınız var?', ru: 'Есть вопросы?', en: 'Have a question?' }
  };

  var DIST = {
    binaqadi: { az: 'Binəqədi', ru: 'Бинагади', en: 'Binagadi' },
    narimanov: { az: 'Nərimanov', ru: 'Нариманов', en: 'Narimanov' },
    nasimi: { az: 'Nəsimi', ru: 'Насими', en: 'Nasimi' },
    nizami: { az: 'Nizami', ru: 'Низами', en: 'Nizami' },
    sabail: { az: 'Səbail', ru: 'Сабаил', en: 'Sabail' },
    sabunchu: { az: 'Sabunçu', ru: 'Сабунчу', en: 'Sabunchu' },
    surakhani: { az: 'Suraxanı', ru: 'Сураханы', en: 'Surakhani' },
    xatai: { az: 'Xətai', ru: 'Хатаи', en: 'Khatai' },
    xazar: { az: 'Xəzər', ru: 'Хазар', en: 'Khazar' },
    yasamal: { az: 'Yasamal', ru: 'Ясамал', en: 'Yasamal' },
    qaradag: { az: 'Qaradağ', ru: 'Гарадаг', en: 'Garadagh' },
    pirallahi: { az: 'Pirallahı', ru: 'Пираллахи', en: 'Pirallahi' },
    absheron: { az: 'Abşeron', ru: 'Абшерон', en: 'Absheron' },
    mardakan: { az: 'Mərdəkan', ru: 'Мардакан', en: 'Mardakan' },
    novxani: { az: 'Novxanı', ru: 'Новханы', en: 'Novkhani' }
  };
  var DIST_LIST = ['binaqadi', 'narimanov', 'nasimi', 'nizami', 'sabail', 'sabunchu', 'surakhani', 'xatai', 'xazar', 'yasamal', 'qaradag', 'pirallahi', 'absheron'];
  var REGION = { mardakan: 'xazar', novxani: 'absheron' };
  var RAYON = { binaqadi: 1, narimanov: 1, nasimi: 1, nizami: 1, sabail: 1, sabunchu: 1, surakhani: 1, xatai: 1, xazar: 1, yasamal: 1, qaradag: 1, pirallahi: 1, absheron: 1 };

  // --------------------------------------------------------------- storage
  function load(key, fallback) { try { var v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  var lang = load('ugur_lang', 'az');
  if (!/^(az|ru|en)$/.test(lang)) lang = 'az';
  var favs = load('ugur_favs', {});

  function t(key) { var o = T[key]; return o ? o[lang] : key; }
  function L(o) { return o[lang]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' AZN'; }
  function dots(v) { var d = String(v || '').replace(/\D/g, '').replace(/^0+/, ''); return d.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function num(s) { return parseInt(String(s || '').replace(/\D/g, ''), 10) || 0; }
  function wa(text) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text); }
  function listingUrl(id) { return location.origin + location.pathname.replace(/[^/]*$/, '') + 'elan.html?id=' + id; }

  function titleOf(l) {
    if (l.kind === 'house') return L({ az: 'Həyət evi · ' + l.rooms + ' otaq', ru: 'Частный дом · ' + l.rooms + ' комн.', en: 'House · ' + l.rooms + ' rooms' });
    if (l.kind === 'villa') return L({ az: 'Villa · ' + l.rooms + ' otaq', ru: 'Вилла · ' + l.rooms + ' комн.', en: 'Villa · ' + l.rooms + ' rooms' });
    return L({ az: l.rooms + ' otaqlı · ' + l.area + ' m²', ru: l.rooms + '-комн. · ' + l.area + ' м²', en: l.rooms + '-room · ' + l.area + ' m²' });
  }
  function distName(d) {
    var n = DIST[d] ? L(DIST[d]) : d;
    return RAYON[d] ? n + L({ az: ' r.', ru: ' р-н', en: '' }) : n;
  }
  function subOf(l) { return l.kind === 'flat' ? (l.tikili === 'new' ? t('newB') : t('oldB')) + ' · ' + distName(l.district) : distName(l.district); }
  function listingMsg(l) {
    return L({ az: 'Salam! Bu elanla maraqlanıram: №', ru: 'Здравствуйте! Меня интересует объявление №', en: 'Hello! I am interested in listing №' }) + l.id + ' — ' + titleOf(l) + ', ' + money(l.price) + '\n' + listingUrl(l.id);
  }
  var OWNER_MSG = {
    az: 'Salam! Evimi UĞUR.AZ vasitəsilə satmaq istəyirəm.\nÜnvan:\nOtaq sayı:\nSahə (m²):\nQiymət:\nŞəkil və videoları göndərirəm.',
    ru: 'Здравствуйте! Хочу продать дом через UĞUR.AZ.\nАдрес:\nКомнат:\nПлощадь (м²):\nЦена:\nОтправляю фото и видео.',
    en: 'Hello! I would like to sell my home through UĞUR.AZ.\nAddress:\nRooms:\nArea (m²):\nPrice:\nSending photos and videos.'
  };
  var GENERAL_MSG = { az: 'Salam! UĞUR.AZ saytından yazıram.', ru: 'Здравствуйте! Пишу с сайта UĞUR.AZ.', en: 'Hello! I am writing from the UĞUR.AZ website.' };

  var ICON = {
    star: '<svg width="20" height="20" viewBox="0 0 24 24" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
    house: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#8A9099" stroke-width="1.3" aria-hidden="true"><path d="M3 11 L12 4 L21 11 V20 H3 Z"/><path d="M9 20 V14 H15 V20"/></svg>',
    chat: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.3z"/></svg>',
    chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6E747D" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C7AD7F" stroke-width="2.5" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8A9099" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'
  };

  // ------------------------------------------------------- shared chrome
  function applyTexts() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
    document.querySelectorAll('[data-t-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-t-aria'))); });
    document.querySelectorAll('[data-wa]').forEach(function (el) {
      var k = el.getAttribute('data-wa');
      el.href = wa(k === 'owner' ? L(OWNER_MSG) : L(GENERAL_MSG));
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function initChrome(onLang) {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        lang = b.getAttribute('data-lang');
        save('ugur_lang', lang);
        applyTexts();
        if (onLang) onLang();
      });
    });
    applyTexts();
  }

  // ---------------------------------------------------------------- home
  function initHome() {
    var S = { open: null, erazi: 0, tikili: 0, otaq: 0, min: '', max: '', applied: {}, chip: 0 };
    var fieldsEl = document.getElementById('fields');
    var gridEl = document.getElementById('grid');

    function view() { return location.hash === '#secilmisler' ? 'fav' : 'all'; }

    function defs() {
      return [
        { key: 'erazi', label: t('area'), search: true, cls: 'f-wide', opts: [t('all')].concat(DIST_LIST.map(function (d) { return L(DIST[d]); })) },
        { key: 'tikili', label: t('tikili'), cls: 'f-mid', opts: [t('all'), t('newB'), t('oldB')] },
        { key: 'otaq', label: t('rooms'), cls: 'f-mid', opts: [t('any'), '1', '2', '3', '4', '5+'] }
      ];
    }
    function presets() {
      var up = function (n) { return lang === 'az' ? n + '-dək' : lang === 'ru' ? 'до ' + n : 'up to ' + n; };
      var over = function (n) { return lang === 'az' ? n + '-dan çox' : lang === 'ru' ? 'от ' + n : 'over ' + n; };
      return [[t('all'), '', ''], [up('200.000'), '', '200.000'], [up('300.000'), '', '300.000'], [up('500.000'), '', '500.000'], [up('1.000.000'), '', '1.000.000'], [over('1.000.000'), '1.000.000', '']];
    }

    function renderFields() {
      var html = defs().map(function (d) {
        var idx = S[d.key], isOpen = S.open === d.key;
        var panel = isOpen ? '<div class="panel" role="listbox">' + d.opts.map(function (o, i) {
          return '<button type="button" class="opt' + (i === idx ? ' sel' : '') + '" data-pick="' + d.key + ':' + i + '">' + esc(o) + (i === idx ? ICON.check : '') + '</button>';
        }).join('') + '</div>' : '';
        return '<div class="field ' + d.cls + '"><button type="button" class="fbtn' + (isOpen ? ' open' : '') + '" data-toggle="' + d.key + '" aria-expanded="' + isOpen + '">' +
          '<span class="fcol"><span class="flabel">' + esc(d.label) + '</span><span class="fval">' + (d.search ? ICON.search : '') + esc(d.opts[idx]) + '</span></span>' + ICON.chev + '</button>' + panel + '</div>';
      }).join('');
      var pOpen = S.open === 'qiymet';
      var pVal = !S.min && !S.max ? t('all') : (S.min || '0') + ' – ' + (S.max || '∞');
      var pPanel = pOpen ? '<div class="panel price-panel">' +
        '<div class="mm"><label>' + esc(t('min')) + '<input id="pmin" inputmode="numeric" placeholder="0" value="' + esc(S.min) + '"></label>' +
        '<label>' + esc(t('max')) + '<input id="pmax" inputmode="numeric" placeholder="' + esc(t('noLimit')) + '" value="' + esc(S.max) + '"></label></div>' +
        '<div class="plist">' + presets().map(function (p, i) {
          var sel = p[1] === S.min && p[2] === S.max;
          return '<button type="button" class="opt' + (sel ? ' sel' : '') + '" data-preset="' + i + '">' + esc(p[0]) + (sel ? ICON.check : '') + '</button>';
        }).join('') + '</div>' +
        '<button type="button" class="btn-gold" data-close="1">' + esc(t('apply')) + '</button></div>' : '';
      html += '<div class="field f-price"><button type="button" class="fbtn' + (pOpen ? ' open' : '') + '" data-toggle="qiymet" aria-expanded="' + pOpen + '">' +
        '<span class="fcol"><span class="flabel">' + esc(t('price')) + '</span><span class="fval">' + esc(pVal) + '</span></span>' + ICON.chev + '</button>' + pPanel + '</div>';
      html += '<a href="#elanlar" class="btn-navy search-btn" id="doSearch">' + esc(t('search')) + '</a>';
      fieldsEl.innerHTML = html;

      var pmin = document.getElementById('pmin'), pmax = document.getElementById('pmax');
      [[pmin, 'min'], [pmax, 'max']].forEach(function (pair) {
        if (!pair[0]) return;
        pair[0].addEventListener('input', function () {
          var pos = pair[0].value.length;
          S[pair[1]] = dots(pair[0].value);
          pair[0].value = S[pair[1]];
          try { pair[0].setSelectionRange(pos, pos); } catch (e) {}
          fieldsEl.querySelectorAll('.plist .opt').forEach(function (o) { o.classList.remove('sel'); var c = o.querySelector('svg'); if (c) c.remove(); });
          var v = fieldsEl.querySelector('.f-price .fval');
          if (v) v.textContent = !S.min && !S.max ? t('all') : (S.min || '0') + ' – ' + (S.max || '∞');
        });
      });
    }

    fieldsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-toggle],[data-pick],[data-preset],[data-close],#doSearch');
      if (!b) return;
      if (b.id === 'doSearch') {
        S.open = null; S.chip = 0;
        S.applied = { erazi: S.erazi, tikili: S.tikili, otaq: S.otaq, min: S.min, max: S.max };
        renderFields(); renderChips(); renderList();
        return; // the link itself scrolls to #elanlar
      }
      if (b.dataset.toggle) { S.open = S.open === b.dataset.toggle ? null : b.dataset.toggle; renderFields(); return; }
      if (b.dataset.pick) { var p = b.dataset.pick.split(':'); S[p[0]] = +p[1]; S.open = null; renderFields(); return; }
      if (b.dataset.preset) { var pr = presets()[+b.dataset.preset]; S.min = pr[1]; S.max = pr[2]; S.open = null; renderFields(); return; }
      if (b.dataset.close) { S.open = null; renderFields(); }
    });
    document.addEventListener('click', function (e) {
      if (S.open && e.target.isConnected && !fieldsEl.contains(e.target)) { S.open = null; renderFields(); }
    });

    function renderChips() {
      var labels = [t('all'), L({ az: '1–2 otaq', ru: '1–2 комн.', en: '1–2 rooms' }), L({ az: '3 otaq', ru: '3 комн.', en: '3 rooms' }), L({ az: '4+ otaq', ru: '4+ комн.', en: '4+ rooms' })];
      document.getElementById('chips').innerHTML = labels.map(function (l, i) {
        return '<button type="button" class="chip' + (i === S.chip ? ' on' : '') + '" data-chip="' + i + '">' + esc(l) + '</button>';
      }).join('');
    }
    document.getElementById('chips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-chip]'); if (!b) return;
      S.chip = +b.dataset.chip; S.otaq = 0; S.applied.otaq = 0;
      renderChips(); renderFields(); renderList();
    });

    function pass(l) {
      var a = S.applied, region = REGION[l.district] || l.district;
      if (S.chip === 1 && l.rooms > 2) return false;
      if (S.chip === 2 && l.rooms !== 3) return false;
      if (S.chip === 3 && l.rooms < 4) return false;
      if (a.erazi && region !== DIST_LIST[a.erazi - 1]) return false;
      if (a.tikili === 1 && l.tikili !== 'new') return false;
      if (a.tikili === 2 && l.tikili !== 'old') return false;
      if (a.otaq && a.otaq <= 4 && l.rooms !== a.otaq) return false;
      if (a.otaq === 5 && l.rooms < 5) return false;
      if (a.min && l.price < num(a.min)) return false;
      if (a.max && l.price > num(a.max)) return false;
      return true;
    }

    function card(l) {
      var f = !!favs[l.id];
      var photo = l.photos && l.photos[0] ? '<img src="' + esc(l.photos[0]) + '" alt="" loading="lazy">' : ICON.house;
      return '<article class="card">' +
        '<div class="card-photo"><a href="elan.html?id=' + l.id + '" class="ph">' + photo + '</a>' +
        '<span class="badge-no">№' + l.id + '</span>' +
        (l.premium ? '<span class="badge-prem">' + esc(t('premium')) + '</span>' : '') +
        '<button type="button" class="star' + (f ? ' on' : '') + '" data-fav="' + l.id + '" aria-pressed="' + f + '" aria-label="' + esc(f ? t('removeFav') : t('addFav')) + '">' + ICON.star + '</button></div>' +
        '<a href="elan.html?id=' + l.id + '" class="card-body"><span class="price">' + money(l.price) + '</span><span class="title">' + esc(titleOf(l)) + '</span><span class="sub">' + esc(subOf(l)) + '</span></a>' +
        '<div class="card-foot"><a class="btn-outline" href="' + wa(listingMsg(l)) + '">' + ICON.chat + esc(t('waWrite')) + '</a></div>' +
        '</article>';
    }

    function renderList() {
      var v = view();
      document.body.classList.toggle('view-fav', v === 'fav');
      var list = v === 'fav' ? window.LISTINGS.filter(function (l) { return favs[l.id]; }) : window.LISTINGS.filter(pass);
      document.getElementById('heading').textContent = v === 'fav' ? t('saved') : t('forSale');
      var n = list.length;
      document.getElementById('count').textContent = L({ az: n + ' elan', ru: 'Объявлений: ' + n, en: n + (n === 1 ? ' listing' : ' listings') });
      gridEl.innerHTML = list.map(card).join('');
      var empty = document.getElementById('empty');
      empty.hidden = n !== 0;
      empty.textContent = v === 'fav' ? t('empty') : t('noResults');
      renderTabbar();
    }

    gridEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fav]'); if (!b) return;
      var id = b.dataset.fav;
      if (favs[id]) delete favs[id]; else favs[id] = true;
      save('ugur_favs', favs);
      renderList();
    });

    window.addEventListener('hashchange', function () { renderList(); if (view() === 'fav') window.scrollTo(0, 0); });

    initChrome(function () { renderFields(); renderChips(); renderList(); });
    renderFields(); renderChips(); renderList();
  }

  // --------------------------------------------------------------- tab bar
  function renderTabbar() {
    var bar = document.querySelector('.tabbar'); if (!bar) return;
    var isFav = location.hash === '#secilmisler' && document.body.dataset.page === 'home';
    var isAll = document.body.dataset.page === 'home' && !isFav;
    bar.querySelector('[data-tab="all"]').classList.toggle('on', isAll);
    bar.querySelector('[data-tab="fav"]').classList.toggle('on', isFav);
    var c = Object.keys(favs).filter(function (k) { return favs[k]; }).length;
    var badge = bar.querySelector('.count');
    badge.textContent = c; badge.hidden = c === 0;
  }

  // ------------------------------------------------------------- listing
  function initListing() {
    var id = num(new URLSearchParams(location.search).get('id'));
    var root = document.getElementById('listing');
    function render() {
      var l = window.LISTINGS.filter(function (x) { return x.id === id; })[0];
      if (!l) { root.innerHTML = '<p class="empty">' + esc(t('notFound')) + '</p>'; return; }
      document.title = 'UĞUR.AZ — №' + l.id;
      var photos = l.photos || [];
      var main = photos[0] ? '<img src="' + esc(photos[0]) + '" alt="">' : ICON.house.replace('width="44" height="44"', 'width="72" height="72"');
      var thumbs = [1, 2, 3].map(function (i) { return '<div class="thumb">' + (photos[i] ? '<img src="' + esc(photos[i]) + '" alt="" loading="lazy">' : '') + '</div>'; }).join('');
      var vid = l.video ? '<a class="thumb video" href="' + esc(l.video) + '" target="_blank" rel="noopener">' : '<div class="thumb video">';
      var vidEnd = l.video ? '</a>' : '</div>';
      var specs = [
        [t('rooms'), l.rooms], [t('sArea'), l.area + (lang === 'ru' ? ' м²' : ' m²')], [t('sFloor'), l.floor],
        [t('sRen'), l.renovated ? t('renYes') : t('renNo')], [t('sDoc'), l.kupca ? t('kupcaYes') : t('kupcaNo')],
        [t('tikili'), l.tikili === 'new' ? t('newB') : t('oldB')]
      ];
      var msg = listingMsg(l);
      root.innerHTML =
        '<div class="crumbs"><a href="index.html" class="back" aria-label="' + esc(t('back')) + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14243A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg></a>' +
        '<nav aria-label="crumbs"><a href="index.html">' + esc(t('buy')) + '</a><span>/</span><span>' + esc(L(DIST[l.district] || { az: l.district, ru: l.district, en: l.district })) + ' · №' + l.id + '</span></nav></div>' +
        '<div class="l-wrap"><div class="l-main">' +
        '<div class="gallery"><div class="g-main">' + main + (photos.length ? '<span class="g-count">1 / ' + photos.length + ' ' + esc(t('photos')) + '</span>' : '') + '</div>' + thumbs +
        vid + '<svg width="22" height="22" viewBox="0 0 24 24" fill="#C7AD7F" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' + esc(t('video')) + vidEnd + '</div>' +
        '<section class="box"><h2>' + esc(t('details')) + '</h2><div class="specs">' + specs.map(function (s) { return '<div><span>' + esc(s[0]) + '</span><b>' + esc(s[1]) + '</b></div>'; }).join('') + '</div>' +
        (l.desc ? '<h2>' + esc(t('descTitle')) + '</h2><p>' + esc(L(l.desc)) + '</p>' : '') + '</section></div>' +
        '<aside class="box l-side"><div class="l-top"><span class="muted">' + esc(t('listingNo')) + l.id + '</span>' + (l.kind === 'flat' ? '<span class="badge-line">' + esc(l.tikili === 'new' ? t('newB') : t('oldB')) + '</span>' : '') + '</div>' +
        '<span class="l-price">' + money(l.price) + '</span><div><b class="l-title">' + esc(titleOf(l)) + '</b><span class="muted">' + esc(distName(l.district)) + '</span></div>' +
        '<a class="btn-navy big" href="' + wa(msg) + '">' + ICON.chat.replace('width="16" height="16"', 'width="20" height="20"') + esc(t('waWrite')) + '</a>' +
        '<div class="auto"><span class="muted small">' + esc(t('auto')) + '</span><span>' + esc(msg) + '</span></div>' +
        '<p class="muted small">' + esc(t('note')) + '</p></aside></div>';
    }
    initChrome(render);
    render();
    renderTabbar();
  }

  // --------------------------------------------------------------- start
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.dataset.page;
    if (page === 'home') initHome();
    else if (page === 'listing') initListing();
    else { initChrome(); renderTabbar(); }
  });
})();
