/* «Штаб Valorant» — данные и логика. Учебный проект. */
const AGENTS = [
  { id:'jett', name:'Джетт', role:'Дуэлянт', short:'Самая мобильный агент, вход в атаку через рывок.',
    description:'Джетт из Южной Кореи — эталонный дуэлянт. Она первой забирается на точки благодаря вертикальной мобильности и уходит из опасных позиций рывком. Требует хорошей реакции: чем точнее игрок стреляет, тем полезнее Джетт.',
    abilities:{ C:'Клаудбёрст — облачко дыма, можно бросить в полёт. Хорошо для быстрого прохода и смены позиции.',
      Q:'Апдрафт — подъём вверх. Позволяет запрыгивать на высокие позиции, например ящики на A-сайте.',
      E:'Тейлвинд — рывок в направлении движения. Основной инструмент входа и отступления.',
      X:'Блейд Сторм — метательные ножи с высокой точностью. Попадания восстанавливают ножи, убийства дают усиленные ножи.' },
    tip:'Подойдёт игрокам с быстрым прицелом, которые не боятся заходить первыми.' },
  { id:'phoenix', name:'Феникс', role:'Дуэлянт', short:'Самодостаточный дуэлянт: вспышки, огонь и самосохранение.',
    description:'Феникс из Великобритании ведёт за собой команду, ослепляя противников и отвоёвывая пространство огнём. Уникальность — способность лечить себя и вернуться после смерти в ультимейте.',
    abilities:{ C:'Блейз — стена огня. Блокирует обзор и наносит урон, себя Феникс может проходить без вреда и лечиться.',
      Q:'Кёрвболл — изогнутая вспышка, ослепляет тех, кто смотрит. Бросается влево или вправо.',
      E:'Хот Хендс — огненный шар. Создаёт зону огня: врагам урон, Фениксу — лечение.',
      X:'Ран Ит Бэк — Феникс получает метку и продолжает бой; после смерти возвращается в точку активации с частью здоровья.' },
    tip:'Хороший выбор для новичков: ошибки у других дуэлянтов стоят дороже.' },
  { id:'reyna', name:'Рейна', role:'Дуэлянт', short:'Вампирша-одиночка: лечится орбами убитых врагов.',
    description:'Рейна из Мексики создана для агрессивной игры. Каждое убийство даёт ей ресурс: лечение, невидимость или усиление. Сила растёт с уверенностью игрока — агрессия вознаграждается.',
    abilities:{ C:'Леер — ослепляющий глаз. Работает сквозь стены, враги видят его и могут сломать выстрелом.',
      Q:'Девор — поглощение орба убитого врага лечит Рейну.',
      E:'Дисмисс — невидимость на несколько секунд. Можно отступить или резко сменить позицию.',
      X:'Императрица — усиление скорости атаки, перезарядки и дальности способностей.' },
    tip:'Подойдёт тем, кто рассчитывает на свой скилл в дуэлях один на один.' },
  { id:'sage', name:'Сейдж', role:'Страж', short:'Лекарь команды: лечит союзников и воскрешает павших.',
    description:'Сейдж из Китая — опора команды. Она закрывает проходы ледяными стенами, замедляет наступление врагов и возвращает убитого союзника в бой. Часто игрок за Сейдж отвечает за спокойствие команды.',
    abilities:{ C:'Барриер Орб — ледяная стена. Ставится вертикально и горизонтально, в том числе под ногами.',
      Q:'Слоу Орб — зона замедления. Враги внутри двигаются медленно и издают звук.',
      E:'Хилинг Орб — лечение союзника или себя. Перезаряжается после использования.',
      X:'Резурекция — воскрешение убитого союзника с полным здоровьем. Нужен близкий контакт.' },
    tip:'Для тех, кто любит поддерживать команду и думать о позициях, а не только о фрагах.' },
  { id:'killjoy', name:'Килджой', role:'Страж', short:'Техно-гений: турели, сигнализация и глобальный захват.',
    description:'Килджой из Германии удерживает территорию с помощью техники. Пока она грамотно расставила турели и сигнализацию, врагам тяжело зайти на сайт даже без её присутствия.',
    abilities:{ C:'Наносварм — роящийся снаряд: область урона, которую враги должны нейтрализовать.',
      Q:'Алярмбот — турель-датчик. Обнаруживает врага и стреляет, снижая его здоровье и обзор.',
      E:'Туррет — автоматическая турель. Сканирует и стреляет по врагам в секторе.',
      X:'Локдаун — большая зона захвата. Враги внутри не могут двигаться и стрелять, пока Килджой жива.' },
    tip:'Лучший выбор для «анкерной» защиты: держать сайт в одиночку.' },
  { id:'cypher', name:'Кайпер', role:'Страж', short:'Шпион: камеры, ловушки и информация о всей карте.',
    description:'Кайпер из Марокко живёт информацией. Ловушки и камеры дают команде карту движения врагов, а его ультимейт вскрывает позиции всей команды противника.',
    abilities:{ C:'Трепвайр — растяжка между стенами. Враг, попавший в неё, обездвижен и выстрел виден команде.',
      Q:'Кибер Кейдж — цилиндр дыма, сквозь который враг виден силуэтом, если подходит вплотную.',
      E:'Спайкам — камера. Транслирует обзор, метит врагов для команды и может стрелять дротиком.',
      X:'Неурал Тифт — извлечение информации из тела убитого врага: на карте открываются позиции всей его команды.' },
    tip:'Для внимательных игроков, которые любят читать карту и расставлять ловушки.' },
  { id:'sova', name:'Сова', role:'Инициатор', short:'Лучник-разведчик: дроны, молнии и разведстрелы.',
    description:'Сова из России добывает информацию для команды: дрон показывает обстановку, а разведстрела подсвечивает врагов сквозь стены. Его комбо «разведка — выстрел» часто решает раунды.',
    abilities:{ C:'Аул Дрон — управляемый дрон. Помечает врагов и может стрелять дротиком.',
      Q:'Шок Болт — взрывной снаряд с уроном по области. Хорошо вышибать спрятавшихся.',
      E:'Рекон Болт — стрела с датчиком. Подсвечивает врагов, попавших в сектор обзора.',
      X:'Хантерс Фьюри — серия мощных энергетических выстрелов сквозь стены. Урон зависит от количества подсвеченных врагов.' },
    tip:'Для игроков, которые любят командную работу и планирование.' },
  { id:'breach', name:'Брич', role:'Инициатор', short:'Штурмовик: сотрясает землю, вспышки сквозь стены.',
    description:'Брич из Швеции готовит атаку: вспышки проходят сквозь стены, сотрясение сбивает врагов с ног, а ультимейт накрывает коридор серией взрывов.',
    abilities:{ C:'Афтершок — заряд сквозь стену. Наносит урон всем в узкой зоне за препятствием.',
      Q:'Флешпойнт — тройная вспышка сквозь стену. Ослепляет всех в конусе.',
      E:'Фолт Лайн — подземная волна. Враги в зоне сбиваются с ног и не могут стрелять.',
      X:'Роллинг Тандер — серия мощных сотрясений вдоль линии. Дезориентирует и отбрасывает врагов.' },
    tip:'Для агрессивной поддержки: врываться вместе с дуэлянтами и открывать углы.' },
  { id:'omen', name:'Омен', role:'Контроллер', short:'Мистик-телепортёр: дымы, телепорты и непредсказуемость.',
    description:'Омен — загадочный странник. Его дымы складываются в непроницаемые стены, а телепорты позволяют появляться там, где его не ждут. Отличный выбор для креативных тактиков.',
    abilities:{ C:'Шраудед Степ — короткий телепорт в пределах прямой видимости.',
      Q:'Параноия — ослепляющий снаряд, проходящий сквозь стены.',
      E:'Дарк Ковер — дым-сфера, которую можно передвигать в полёте. Можно разместить далеко, видя сцену «изнутри».',
      X:'Фром зе Шедоус — телепорт в любую точку карты по выбору. Можно прервать, чтобы сбить противников с толку.' },
    tip:'Для тех, кто любит обманывать врагов и играть на карте головой.' },
  { id:'brimstone', name:'Бримстоун', role:'Контроллер', short:'Командир: точные дымы с воздуха и огненные зоны.',
    description:'Бримстоун из США — старший командир отряда. Он управляет дымами с высоты, поджигает точки с воздуха и усиливает команду. Простой и надёжный контроллер.',
    abilities:{ C:'Стим Бикон — маяк усиления: скорость атаки и перезарядки для команды.',
      Q:'Инсендиари — огненная граната. Зона урона по площади, хороша для выкуривания.',
      E:'Скай Смоук — три дымовых заряда с карты, управляются с высоты через миникарту.',
      X:'Орбитал Страйк — мощный удар с орбиты. Большая зона урона, отлично зачищает сайты.' },
    tip:'Классический выбор для тех, кто хочет простые и понятные инструменты.' }
];

const MAPS = [
  { id:'haven', name:'Haven', subtitle:'Три площадки атаки', 
    feature:'Единственная карта в игре с тремя сайтами: A, B и C. Команда защиты должна растянуться, а атакующим проще выбрать слабое звено и атаковать неожиданную сторону.',
    zones:[
      {x:5,y:70,w:22,h:25,label:'Spawn атак.',cls:'spawn-atk'},
      {x:8,y:8,w:20,h:20,label:'A Long',cls:'corridor'},
      {x:14,y:32,w:14,h:16,label:'A Window',cls:'corridor'},
      {x:30,y:10,w:20,h:20,label:'A Site',cls:'site'},
      {x:36,y:38,w:22,h:22,label:'Mid Courtyard',cls:'corridor'},
      {x:36,y:68,w:18,h:16,label:'C Long',cls:'corridor'},
      {x:58,y:10,w:20,h:22,label:'B Site',cls:'site'},
      {x:58,y:38,w:20,h:22,label:'C Link',cls:'corridor'},
      {x:58,y:68,w:20,h:22,label:'C Site',cls:'site'},
      {x:82,y:6,w:16,h:88,label:'Spawn защ.',cls:'spawn-def'}
    ]},
  { id:'pearl', name:'Pearl', subtitle:'Подводный город',
    feature:'Карта без вертикальности и спецмеханик: чистый тактический стиль. Мид и A Main — главные точки борьбы. Подходит любителям классических позиционных дуэлей.',
    zones:[
      {x:5,y:38,w:20,h:28,label:'Spawn атак.',cls:'spawn-atk'},
      {x:10,y:6,w:22,h:22,label:'A Main',cls:'corridor'},
      {x:32,y:8,w:20,h:22,label:'A Site',cls:'site'},
      {x:30,y:40,w:24,h:24,label:'Mid Connector',cls:'corridor'},
      {x:10,y:72,w:22,h:20,label:'B Main',cls:'corridor'},
      {x:32,y:72,w:20,h:22,label:'B Site',cls:'site'},
      {x:62,y:8,w:22,h:24,label:'A Link',cls:'corridor'},
      {x:62,y:40,w:22,h:24,label:'Mid Top',cls:'corridor'},
      {x:62,y:72,w:22,h:22,label:'B Link',cls:'corridor'},
      {x:88,y:6,w:8,h:88,label:'Spawn защ.',cls:'spawn-def'}
    ]},
  { id:'split', name:'Split', subtitle:'Вертикальный город',
    feature:'Карта построена на вертикальности: канаты (rope) позволяют подняться на «небесные» позиции, а Heaven над сайтами даёт защитникам преимущество высоты.',
    zones:[
      {x:5,y:38,w:20,h:28,label:'Spawn атак.',cls:'spawn-atk'},
      {x:10,y:6,w:22,h:22,label:'A Main',cls:'corridor'},
      {x:10,y:72,w:22,h:22,label:'B Main',cls:'corridor'},
      {x:32,y:6,w:20,h:22,label:'A Site + Heaven',cls:'site'},
      {x:32,y:72,w:20,h:22,label:'B Site + Heaven',cls:'site'},
      {x:32,y:40,w:20,h:22,label:'Mid',cls:'corridor'},
      {x:54,y:6,w:20,h:20,label:'A Rafters',cls:'corridor'},
      {x:54,y:72,w:20,h:20,label:'B Rafters',cls:'corridor'},
      {x:60,y:38,w:22,h:24,label:'Mid Mail',cls:'corridor'},
      {x:86,y:6,w:10,h:88,label:'Spawn защ.',cls:'spawn-def'}
    ]}
];
MAPS.sort((a, b) => ['haven', 'split', 'pearl'].indexOf(a.id) - ['haven', 'split', 'pearl'].indexOf(b.id));

/* Рендер карточек агентов (agents.html) */
function renderAgents() {
  const grid = document.getElementById('agentsGrid');
  if (!grid) return;
  const search = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const role = document.getElementById('roleFilter')?.value || 'all';
  const list = AGENTS.filter(a => {
    const roleOk = role === 'all' || a.role === role;
    const hay = (a.name + ' ' + a.short + ' ' + a.description + ' ' + a.tip).toLowerCase();
    return roleOk && (!search || hay.includes(search));
  });
  const countEl = document.getElementById('countInfo');
  if (countEl) countEl.textContent = 'Найдено агентов: ' + list.length;
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = '<p class="empty">Ничего не найдено</p><button class="btn" id="resetBtn">Сбросить</button>';
    document.getElementById('resetBtn').onclick = () => {
      document.getElementById('searchInput').value = '';
      document.getElementById('roleFilter').value = 'all';
      renderAgents();
    };
    return;
  }
  list.forEach(a => {
    const card = document.createElement('a');
    card.className = 'card agent-card';
    card.href = 'agent.html?id=' + a.id;
    card.innerHTML = '<span class="role-badge role-' + a.role.toLowerCase() + '">' + a.role + '</span>' +
      '<h3>' + a.name + '</h3><p>' + a.short + '</p><span class="more">Подробнее →</span>';
    grid.appendChild(card);
  });
}

/* Рендер страницы агента (agent.html?id=...) */
function renderAgentPage() {
  const box = document.getElementById('agentPage');
  if (!box) return;
  const id = new URLSearchParams(location.search).get('id') || '';
  const a = AGENTS.find(x => x.id === id);
  if (!a) {
    box.innerHTML = '<p class="empty">Агент не найден. Вернитесь на страницу «Агенты».</p>';
    document.title = 'Штаб Valorant — агент не найден';
    return;
  }
  document.title = 'Штаб Valorant — ' + a.name;
  box.innerHTML =
    '<span class="role-badge role-' + a.role.toLowerCase() + '">' + a.role + '</span>' +
    '<h1>' + a.name + '</h1>' +
    '<p class="lead">' + a.short + '</p>' +
    '<p>' + a.description + '</p>' +
    '<h2>Способности</h2>' +
    '<div class="abilities">' +
      Object.entries(a.abilities).map(([k, v]) =>
        '<div class="ability"><span class="ability-key">' + k + '</span><p>' + v + '</p></div>').join('') +
    '</div>' +
    '<h2>Кому подойдёт</h2><p>' + a.tip + '</p>' +
    '<a class="btn" href="agents.html">← Все агенты</a>';
}

/* Рендер страницы карт (maps.html) */
let currentMap = 'haven';
function renderMaps() {
  const tabs = document.getElementById('mapTabs');
  const panel = document.getElementById('mapPanel');
  if (!tabs || !panel) return;
  tabs.innerHTML = '';
  MAPS.forEach(m => {
    const b = document.createElement('button');
    b.className = 'btn map-tab' + (m.id === currentMap ? ' active' : '');
    b.textContent = m.name;
    b.onclick = () => { currentMap = m.id; renderMaps(); };
    tabs.appendChild(b);
  });
  const m = MAPS.find(x => x.id === currentMap);
  document.title = 'Штаб Valorant — ' + m.name;
  const sites = m.zones.filter(z => z.cls === 'site').map(z => z.label.replace(' + Heaven','')).join(', ');
  panel.innerHTML =
    '<h2>' + m.name + ' <span class="map-sub">' + m.subtitle + '</span></h2>' +
    '<p>' + m.feature + '</p>' +
    '<p class="sites">Сайты на карте: ' + sites + '</p>' +
    drawMapSvg(m) +
    '<p class="note">Изображение карты добавлено в учебный проект.</p>';
}

function drawMapSvg(m) {
  const imageFiles = {
    haven: 'images/haven.jpeg',
    split: 'images/split.jpeg',
    pearl: 'images/pearl.jpeg'
  };
  const src = imageFiles[m.id];
  if (!src) return '';
  return '<img class="map-image" src="' + src + '" alt="Карта Valorant ' + m.name + '" loading="lazy">';
}

/* Инициализация при загрузке страницы */
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (menuBtn && nav) menuBtn.addEventListener('click', () => nav.classList.toggle('open'));

  if (document.getElementById('agentsGrid')) {
    renderAgents();
    document.getElementById('searchInput').addEventListener('input', renderAgents);
    document.getElementById('roleFilter').addEventListener('change', renderAgents);
  }
  renderAgentPage();
  renderMaps();

  /* Форма заявки (index.html) */
  const form = document.getElementById('signupForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('formMsg');
      if (name.length < 2 || name.length > 60) {
        msg.textContent = 'Имя должно быть от 2 до 60 символов.';
        msg.className = 'form-msg error';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        msg.textContent = 'Введите корректный адрес почты.';
        msg.className = 'form-msg error';
        return;
      }
      const list = JSON.parse(localStorage.getItem('valorantEntries') || '[]');
      list.push({ name, email, date: new Date().toLocaleString('ru-RU') });
      localStorage.setItem('valorantEntries', JSON.stringify(list));
      msg.textContent = 'Заявка на «Штаб-Кубок» сохранена в браузере!';
      msg.className = 'form-msg ok';
      form.reset();
      renderEntries();
    });
    renderEntries();
  }
});

function renderEntries() {
  const box = document.getElementById('entriesList');
  if (!box) return;
  const list = JSON.parse(localStorage.getItem('valorantEntries') || '[]');
  if (!list.length) {
    box.innerHTML = '<p class="empty">Заявок пока нет.</p>';
    return;
  }
  box.innerHTML = list.map((it, i) =>
    '<div class="entry"><span>' + it.name + ' — ' + it.email + '</span>' +
    '<button class="btn small" data-i="' + i + '">Удалить</button></div>').join('');
  box.querySelectorAll('button[data-i]').forEach(b =>
    b.addEventListener('click', () => {
      const l = JSON.parse(localStorage.getItem('valorantEntries') || '[]');
      l.splice(Number(b.dataset.i), 1);
      localStorage.setItem('valorantEntries', JSON.stringify(l));
      renderEntries();
    }));
}
