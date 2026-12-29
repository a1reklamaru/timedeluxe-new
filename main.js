'use strict';

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const dialog = $('dialog[aria-labelledby="panel-title"]');
const storyDialog = $('#visit-story');
const panel = $('#panel');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const players = $$('.film');
const hall = $('#hall video');
let firstVisit = true;

function visible(node) {
  const box = node.getBoundingClientRect();
  return box.height > 0 && box.bottom > 0 && box.top < window.innerHeight && !document.hidden;
}
function pauseOthers(current) {
  for (const node of players) {
    const video = $('video', node);
    if (video !== current) video.pause();
  }
}
function showControls(node) {
  const v = $('video', node), button = $('.player', node);
  const running = !v.paused && !v.ended;
  node.classList.toggle('playing', running);
  node.classList.toggle('ended', v.ended);
  node.classList.toggle('started', !v.ended && !v.error && (running || v.currentTime > 0));
  const verb = running ? 'Приостановить' : v.ended ? 'Повторить' : v.currentTime ? 'Продолжить' : 'Смотреть';
  button.setAttribute('aria-label', verb + ' ' + button.dataset.name);
}
function playback(v) {
  pauseOthers(v);
  v.muted = true;
  v.play().catch(() => showControls(v.closest('.film')));
}
const screenObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const v = $('video', entry.target);
    if (!entry.isIntersecting) v.pause();
    if (v === hall && entry.intersectionRatio > .15 && firstVisit && !document.hidden && !dialog.open && !storyDialog.open) {
      firstVisit = false;
      if (!reduceMotion.matches && !navigator.connection?.saveData && !location.hash) playback(v);
    }
  }
}, {threshold: [0,.15]});
for (const node of players) {
  const video = $('video', node), btn = $('.player', node);
  video.muted = true;
  btn.addEventListener('click', () => {
    firstVisit = false;
    if (video.paused) playback(video);
    else video.pause();
  });
  video.addEventListener('play', () => {
    if (!visible(node) || dialog.open || storyDialog.open) {video.pause(); return;}
    pauseOthers(video);
    showControls(node);
  });
  for (const event of ['playing','pause','ended','error']) video.addEventListener(event, () => showControls(node));
  // Если браузер не декодирует ролик, остаётся исходная фотография.
  const fallback = () => {btn.hidden = true; node.classList.remove('started','playing','ended');};
  video.addEventListener('error', fallback);
  video.addEventListener('emptied', () => {
    node.classList.remove('started','playing','ended');
    if (!video.getAttribute('src')) fallback();
  });
  video.addEventListener('loadeddata', () => {btn.hidden = false;});
  if (video.error) fallback();
  screenObserver.observe(node);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseOthers();
  else if (firstVisit) {
    screenObserver.unobserve($('#hall'));
    screenObserver.observe($('#hall'));
  }
});
window.addEventListener('pagehide', () => pauseOthers());
reduceMotion.addEventListener('change', () => {if (reduceMotion.matches) pauseOthers();});

function slide(baku) {
  firstVisit = false;
  pauseOthers();
  for (const v of $$('.hero video')) {
    if (v.currentTime) v.currentTime = 0;
    showControls(v.closest('.film'));
  }
  $('#moscow-copy').hidden = $('#hall').hidden = baku;
  $('#baku-copy').hidden = $('#baku').hidden = !baku;
  $('#season').textContent = baku ? 'AFW × TiMe Deluxe' : 'Сезоны на Тверской';
  $('.slide').classList.toggle('previous',baku);
  $('.slide').setAttribute('aria-label',baku ? 'Вернуться в московский зал' : 'Следующий слайд — показ в Баку');
}
$('.slide').addEventListener('click', () => slide($('#baku').hidden));
let touch;
$('.hero-stage').addEventListener('touchstart', e => {touch = e.touches[0];},{passive:true});
$('.hero-stage').addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > 2*Math.abs(dy)) slide(dx < 0);
  touch = null;
},{passive:true});

// Все действия с данными ограничены текущей вкладкой.
const saved = new Set(), basket = new Set(), drafts = new Map();
const items = {
  falls: ['Украшение «Хрустальный водопад»','falls.png','Колье из чешского хрусталя с подвесками.','001169','143 777 ₽',false],
  cascade: ['Колье «Карамельный каскад»','cascade.png','Колье с кристаллами и каскадом цепочек из коллекции «Драгоценная».','003578-1','130 977 ₽',true]
};
const menus = {
  navigation:['Меню',['search','catalog','#gastronomy','services','business','about','#events','contact','#address']],
  catalog:['Все подборки',['gifts','#jewelry','bracelets','rings','summer','bouquet','tea','menu','pack']],
  gifts:['Подарки',['falls','cascade','summer','rings','bouquet','pack']],
  services:['Услуги',['tea','shoot','meet','journey','pack','delivery']],
  tour:['Экскурс по галерее',['#top','#visit','#gastronomy','#jewelry','#photo','#flowers','#evening','#events','#travel','#address']]
};
const labels = {
  '#top':'Московский зал','#visit':'Что здесь есть','#gastronomy':'Гастрономия','#jewelry':'Украшения','#photo':'Фотосессия',
  '#flowers':'Цветы под заказ','#evening':'Свой вечер','#events':'Афиша','#travel':'Тревел консьерж','#address':'Как добраться',
  catalog:'Каталог и подборки', search:'Поиск', contact:'Связаться', about:'О галерее', business:'Компаниям и бизнесу',
  menu:'Чай и кофе · Меню',tea:'Время чая на Тверской',shoot:'Фотосессия с украшениями',meet:'Обсудить свой вечер',
  bouquet:'Цветы под заказ',journey:'Тревел консьерж', archive:'Афиша и архив',opening:'Открытие галереи на Тверской',bracelets:'Браслеты',flowerInfo:'Как выбрать букет',gatsby:'Авторский букет Gatsby',air:'Композиция Love In The Air',show:'Azerbaijan Fashion Week × TiMe Deluxe',
  summer:'Лето любви',rings:'Кольца',pack:'Упаковка подарков',delivery:'Доставка и самовывоз',
  book:'Выбрать время для столика', route:'Как добраться',telegram:'Telegram',max:'Max',basket:'Корзина',favorites:'Избранное',
  ...Object.fromEntries(Object.entries(menus).map(([key,[title]])=>[key,title])),
  ...Object.fromEntries(Object.entries(items).map(([key,[title]])=>[key,title]))
};
const thumbs = {gifts:'presents.jpg',falls:'falls.png',cascade:'cascade.png',tea:'afternoon.png',menu:'tea.png',summer:'summer.jpg',rings:'rings.webp',bouquet:'flowers.jpg',shoot:'ring.jpg',meet:'friends.jpg',journey:'travel.jpg','#jewelry':'cascade.png'};
const list = keys => '<div class="list">'+keys.map(key => {
  const content = (thumbs[key] ? `<img src="assets/${thumbs[key]}" alt="" width="56" height="56">` : '')+(activePanel==='opening'&&key==='#photo'?'Фото у витрины':activePanel==='opening'&&key==='#evening'?'Гости вечера':labels[key]);
  return key.startsWith('#') ? `<a href="${key}">${content}</a>` : `<button data-open="${key}">${content}</button>`;
}).join('')+'</div>';
const textBlock = s => `<p>${s}</p>`;
const note = s => `<p class="note">${s}</p>`;
const button = (key,text=labels[key]) => `<button class="frame" data-open="${key}">${text}</button>`;
const actions = (...buttons) => `<div class="actions">${buttons.join('')}</div>`;
const visual = src => `<img class="visual" src="assets/${src}" alt="" width="480" height="350">`;
const nav = (anchor,text=labels[anchor]) => `<a class="frame" href="${anchor}">${text}</a>`;
const details = {
  about:['На углу 1-й Тверской-Ямской и Оружейного переулка когда-то играли спектакли 4-й студии МХАТ. Теперь здесь наша галерея.', ['tea','route']],
  bracelets:['В коллекции «Византия» есть браслеты «Аметистовый вечер» и «Вдохновение Византии». Уточнить размер и наличие можно в галерее.',['contact','#jewelry']],
  flowerInfo:['Скажите, для кого букет, какие цветы любит получатель и на какую сумму вы рассчитываете. Можно выбрать букет, композицию в коробке или обсудить свой вариант с флористом.',['gatsby','air','bouquet']],
  gatsby:['Белые и кремовые пионовидные розы, каллы и амарант с бордовыми акцентами.',['bouquet','contact']],
  air:['Пионовидные розы, гортензия и ранункулюсы в плетёной сумке. Этой композиции сейчас нет в наличии. Можно обсудить похожий вариант.',['bouquet','contact']],
  business:['Корпоративные подарки, деловые встречи и камерные мероприятия в галерее. Начните с выбора повода и числа гостей.',['meet','gifts','contact']],
  summer:['В летней коллекции — украшения с мотивами цветов и ягод. Уточнить, что есть в витрине, можно у команды галереи.',['#jewelry','contact']],
  rings:['Кольца можно рассмотреть и примерить в галерее. Узнайте у консьержа, есть ли нужный размер.',['#jewelry','contact']],
  pack:['Выберите упаковку к подарку вместе с консьержем. В салоне можно обсудить оформление и состав набора.',['gifts','contact']],
  delivery:['Украшения можно забрать в салоне. Доставка СДЭК по России оплачивается отдельно. Стоимость и сроки зависят от адреса.',['route','contact']],
  tea:['Программа чаепития на Тверской объединяет несколько подач, от бокала игристого до чая с десертами. Уточните у консьержа состав сета и удобное время.',['contact','menu']],
  journey:['Консьерж поможет выбрать направление, составить маршрут и спланировать поездку под ваши даты и интересы.',['contact']],
  opening:['22 декабря в Москве открылась галерея TiMe Deluxe. На фотографиях с вечера гости примеряют украшения и встречаются за столом в кафе-гостиной.',['#photo','#evening']],
  show:['На юбилейной неделе моды в Баку TiMe Deluxe представил коллекцию украшений «Талисман».',[]],
  menu:['Из меню на Тверской',['tea','book']],
  route:['Москва, 1-я Тверская-Ямская, 2А. Левое крыло Vesper на Тверской. Галерея открыта ежедневно с 9:00 до 21:00.',[]],
  contact:['Ежедневно с 9:00 до 21:00 по московскому времени.', ['telegram','max','route']]
};
const contactInfo = '<p>+7 (499) 490-27-27<br>concierge@timedeluxe.art</p>';
const topics = {
  meet:['Свой вечер на Тверской','Выберите желаемую дату и количество гостей. Формат встречи и свободное время нужно согласовать с консьержем.','Хочу провести встречу в галерее'],
  shoot:['Фотосессия с украшениями','Узнайте, что входит в съёмку, можно ли совместить её с чаепитием и посмотреть примеры работ.','Интересует фотосессия с украшениями. Подскажите условия, стоимость и можно ли совместить её с чаепитием'],
  book:['Столик в кафе-гостиной','Выберите желаемое время визита. Наличие свободных столиков уточняет консьерж.','Хотим забронировать столик в кафе-гостиной'],
  bouquet:['Выбрать букет','Подберите оформление к подарку или встрече. Состав и стоимость зависят от сезонных цветов.','Интересует букет']
};
function requestDraft(key) {
  const flowers = key === 'bouquet';
  return textBlock(topics[key][1])+
    `<form id="draft">
      ${flowers ? '<label>Оформление<select name="design"><option>Классический букет</option><option>В шляпной коробке</option><option>На выбор флориста</option></select></label>' : ''}
      <label>Желаемая дата<input type="date" name="day" autocomplete="off" required></label>
      ${key==='book'?'<label>Время<input type="time" name="time" min="09:00" max="20:59" required autocomplete="off"></label>':''}
      ${flowers?'':'<label>Количество гостей<input type="number" inputmode="numeric" name="people" min="1" value="2" autocomplete="off" required></label>'}
      <p class="note">Демонстрационная версия. Заявка останется в этой вкладке и не будет отправлена.</p>
      ${actions('<button class="frame primary" type="submit">Посмотреть черновик</button>','<button type="button" class="inline" data-open="contact">Контакты</button>')}
      <p class="result" role="status"></p>
    </form>`;
}
function item(key) {
  const [,photo,description,number,price,available]=items[key];
  return visual(photo)+textBlock(description)+note('Артикул '+number)+textBlock(price+(available?'':' · Нет в наличии'))+
    actions(`<button data-like="${key}" class="frame" aria-pressed="${saved.has(key)}">${saved.has(key)?'Убрать из избранного':'В избранное'}</button>`,
      available?`<button class="frame primary" data-cart="${key}">${basket.has(key)?'Открыть корзину':'В корзину'}</button>`:button('contact','Уточнить наличие'))+
    note('Данные из каталога на момент сборки. В демонстрационной версии оформление заказа отключено.');
}
// Даты начала в Москве. В афишу попадают только подтверждённые события.
const calendar = [
  {day:'2026-12-22',city:'Москва',key:'opening',short:'Открытие галереи'},
  {day:'2026-07-20',city:'Баку',key:'show',short:'Показ в Баку'}
];
function schedule() {
  const parts=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Europe/Moscow'}).formatToParts(new Date());
  const date=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  const today=[date.year,date.month,date.day].join('-');
  const sorted=calendar.slice().sort((a,b)=>a.day.localeCompare(b.day));
  return {upcoming:sorted.filter(e=>e.day>=today),past:sorted.filter(e=>e.day<today).reverse()};
}
function eventRows(rows) {
  return '<div class="list">'+rows.map(e=>'<button data-open="'+e.key+'"><span><small class="event-date">'+e.day.split('-').reverse().join('.')+' · '+e.city+'</small>'+labels[e.key]+'</span></button>').join('')+'</div>';
}
function eventPanel() {
  const {upcoming,past}=schedule();
  const next=upcoming.length ? eventRows(upcoming) : textBlock('Новые даты пока не объявлены.');
  return next+(past.length?'<h3>Прошедшие события</h3>'+eventRows(past):'')+actions(nav('#evening','Провести свой вечер'));
}
const {upcoming,past}=schedule();
$('#event-highlights').textContent=(upcoming.length?upcoming:past).slice(0,2).map(e=>e.short).join(' · ');
function contents(key) {
  if(key==='archive')return eventPanel();
  if (menus[key]) return list(menus[key][1]);
  if (items[key]) return item(key);
  if (topics[key]) return requestDraft(key);
  if (key==='search') return '<label>Поиск по главной<input name="find" type="search" placeholder="Например, подарок…" autocomplete="off"></label><div class="matches" aria-live="polite"></div>';
  if (key==='telegram'||key==='max') return contactInfo+actions(`<a href="${key==='telegram'?'https://t.me/timedeluxe':'https://max.ru/u/f9LHodD0cOKYFSGm0kJbEr1nyRVha8d-fj5Jf6Fu8c085eKjSWB_W3yOITA'}" class="frame" target="_blank" rel="noopener noreferrer">Открыть ${labels[key]} ↗</a>`)+note('Ссылка откроет мессенджер. Сообщение не отправляется.');
  if (key==='favorites'||key==='basket') {
    const collection=key==='favorites'?saved:basket;
    if (!collection.size) return textBlock(key==='basket'?'Корзина пока пуста.':'Понравившиеся украшения можно сохранить из карточки изделия.')+actions(nav('#jewelry','К украшениям'));
    return list(Array.from(collection))+(key==='basket'?actions('<button class="frame" data-clear>Очистить корзину</button>')+note('Просмотр без оформления заказа и оплаты.'):note('Избранное хранится до перезагрузки страницы.'));
  }
  const [description,links]=details[key];
  let extra='';
  if(key==='menu') extra='<div class="list"><p>Кофе доппио</p><p>Протеиновая конфета «Финик»</p><p>Конфета с розмарином, кешью и розовой гималайской солью в тёмном шоколаде</p></div>';
  if(key==='about') extra=textBlock('Заходите с подругой на чай. Пока накрывают на стол, можно примерить серьги у витрины или выбрать подарок.');
  if(key==='contact') extra=contactInfo+textBlock('PR-служба и коллаборации<br>+7 (969) 873-32-97');
  if(key==='show') extra=actions('<button data-watch class="frame primary">Смотреть показ</button>',nav('#events'));
  if(key==='route') extra=contactInfo+actions('<a class="frame" target="_blank" rel="noopener noreferrer" href="https://yandex.ru/maps/?rtext=~55.770876,37.595111">Маршрут в Яндекс Картах ↗</a>');
  return textBlock(description)+extra+(links.length?list(links):'');
}
const stack=[];
let activePanel;
function bindDraft(key) {
  const form = $('#draft');
  const today = new Date();
  today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
  form.elements.day.min=today.toISOString().slice(0,10);
  function read() {return Object.fromEntries(new FormData(form));}
  const draft=drafts.get(key);
  if (draft) for(const [field,value] of Object.entries(draft)) form.elements[field].value=value;
  const result=$('.result',form);
  form.addEventListener('input',()=>{drafts.set(key,read());result.textContent='';});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=read();
    drafts.set(key,data);
    const date=data.day.split('-').reverse().join('.');
    const info = [data.design, date, data.time, data.people ? 'Гостей — '+data.people : null].filter(Boolean).join(' · ');
    result.textContent='Добрый день! '+topics[key][2]+'.\n'+info+'.\n\nЧерновик не отправлен.';
    result.scrollIntoView({block:'nearest'});
  });
}
function searchResults() {
  const clean=s=>s.toLowerCase().replaceAll('ё','е').trim();
  const q=clean($('[name=find]').value).slice(0,65);
  const keys=['gifts','falls','cascade','bracelets','rings','summer','menu','tea','shoot','meet','bouquet','gatsby','air','archive','opening','show','route','contact','journey','pack','delivery','business'];
  const synonyms={meet:'свой вечер мероприятие праздник гости',book:'столик',menu:'кафе гастрономия бронь столик десерт доппио',route:'адрес вход тверская часы работы',shoot:'съемка',contact:'телефон',gifts:'подарок украшения',bouquet:'букет',archive:'афиша события'};
  const result=keys.filter(k=>clean(labels[k]+' '+(synonyms[k]||'')).includes(q));
  $('.matches').innerHTML=result.length?list(result):textBlock('Ничего не найдено. Попробуйте «чай» или «фото».');
}
function display(key,remember=true) {
  if(dialog.open&&remember) stack.push(activePanel);
  activePanel=key;
  $('.prev').hidden=!stack.length;
  const title=topics[key]?.[0]||labels[key];
  panel.innerHTML=`<h2 id="panel-title">${title}</h2>`+contents(key);
  if(topics[key]) bindDraft(key);
  if(!dialog.open) { pauseOthers(); dialog.showModal(); }
  dialog.scrollTop=0;
  if(key==='search'){
    const input=$('[name=find]');
    input.addEventListener('input',searchResults);
    input.focus();searchResults();
  } else $('.dismiss').focus({preventScroll:true});
}
function updateCounts() {
  for(const [key,collection] of [['favorites',saved],['basket',basket]]){
    const counter=$('.icon[data-open="'+key+'"] span');
    counter.hidden=!collection.size;
    counter.textContent=collection.size;
  }
}
dialog.addEventListener('close',()=>{stack.length=0;panel.replaceChildren();});
$('.dismiss').addEventListener('click',()=>dialog.close());
$('.prev').addEventListener('click',()=>display(stack.pop(),false));
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
document.addEventListener('click',e=>{
  const target=e.target.closest('button,a');
  if(!target)return;
  if(target.matches('dialog a[href^="#"]')){dialog.close();storyDialog.close();}
  const {open,like,cart}=target.dataset;
  if(open) display(open);
  if(like){
    if(saved.has(like))saved.delete(like);else saved.add(like);
    target.setAttribute('aria-pressed',String(saved.has(like)));
    target.textContent=saved.has(like)?'Убрать из избранного':'В избранное';
    updateCounts();
  }
  if(cart){basket.add(cart);updateCounts();display('basket');}
  if(target.hasAttribute('data-clear')){basket.clear();updateCounts();display('basket',false);}
  if(target.hasAttribute('data-watch')){
    dialog.close();storyDialog.close();slide(true);
    window.scrollTo({top:0,behavior:'instant'});
    playback($('#baku video'));
  }
});

// У каждого направления своя история. Ссылка под обложкой открывает раздел напрямую.
const visitStories = {
  gifts: [
    ['presents.jpg','Выбираем подарок','Можно начать с любимого цвета. Как насчёт красного?','Браслет с красными камнями и венецианская маска'],
    ['cascade.png','«Карамельный каскад»','Примерьте колье перед зеркалом. Посмотрите, как ложатся цепочки и как меняется цвет камней.','Колье с золотистыми камнями','cascade','Рассмотреть колье'],
    ['flowers.jpg','И букет к нему','К золотистым камням мы бы выбрали цветы в кремовых тонах.','Светлый букет в шляпной коробке','bouquet','Выбрать цветы']
  ],
  menu: [
    ['hall-mobile.jpg','Встретимся на Тверской?','Заходите в левое крыло Vesper. Здесь, рядом с витринами, наша кафе-гостиная.','Интерьер галереи на Тверской'],
    ['tea.png','Чай у окна','За окном шумит Тверская. На столе уже чай, а на этажерке — угощения.','Чайный стол у окна'],
    ['afternoon.png','«Время чая»','Для долгой встречи с друзьями у нас есть отдельная программа. Начинаем с игристого, завершаем чаем с десертами.','Гости за столом с десертами','tea','Посмотреть программу']
  ],
  shoot: [
    ['ring.jpg','Кольцо в кадре','Иногда для портрета достаточно рук. Вот такой момент поймал фотограф на открытии.','Примерка кольца крупным планом'],
    ['guests.jpg','Вместе с подругами','А когда вы в последний раз фотографировались все вместе?','Гости на открытии галереи'],
    ['hall-mobile.jpg','Съёмка в галерее','Где сделаем первые кадры? У витрин, у окна или за чайным столом?','Витрины и кресла в галерее']
  ],
  meet: [
    ['friends.jpg','Вечер на Тверской','Первые гости, первые фотографии. Так мы встречали друзей на открытии галереи.','Две гостьи в галерее'],
    ['evening.jpg','За одним столом','Здесь можно собрать друзей, например на день рождения.','Гости за столом на открытии'],
    ['hall-mobile.jpg','Кого пригласим?','Расскажите, что хотите отметить и сколько будет гостей. Консьерж подскажет, как устроить встречу.','Интерьер галереи для встречи']
  ],
  bouquet: [
    ['flowers.jpg','Букет для встречи','Какой букет вы хотели бы вручить за чайным столом?','Букет в светлой коробке'],
    ['presents.jpg','Букет и украшение','Если подарок уже выбран, покажите его фотографию. Так проще подобрать цветы в тон.','Маска и браслет с красными камнями'],
    ['tea.png','К какому дню?','Назовите консьержу дату встречи и любимые цветы. Он уточнит, что будет в наличии.','Сервированный стол в кафе-гостиной']
  ],
  archive: [
    ['guests.jpg','Открытие галереи','Пока одни гости выбирали украшения, другие уже собирались за столом.','Гости галереи за столом'],
    ['ring.jpg','У витрин','Между встречами и фотографиями успели примерить украшения.','Гостья примеряет кольцо'],
    ['evening.jpg','За чайным столом','Вечер продолжился в кафе-гостиной. В архиве можно посмотреть и другие события TiMe Deluxe.','Гости в кафе-гостиной']
  ]
};

function initVisitStories(viewer) {
  const find = selector => $(selector, viewer);
  const photo = find('.story-image'), play = find('.story-play'), go = find('.story-go');
  const prev = find('.story-prev'), next = find('.story-next'), bars = $$('.story-progress i', viewer);
  const opening = new Set(['guests.jpg','friends.jpg','ring.jpg','evening.jpg']);
  const duration = 6000;
  let cover, frames, step, destination, playing = false, timer, elapsed = 0, last, touchStart;
  function progress(portion) {
    bars[step].style.setProperty('--portion', String(portion));
  }
  function setPlaying(on) {
    cancelAnimationFrame(timer);
    playing = on;
    play.classList.toggle('playing', on);
    play.setAttribute('aria-label', on ? 'Приостановить показ' : 'Включить автоматическую смену кадров');
    if(on){
      last = performance.now();
      timer = requestAnimationFrame(tick);
    }
  }
  function tick(now) {
    if(!playing || !viewer.open) return;
    elapsed += Math.max(now - last, 0);
    last = now;
    progress(Math.min(1,elapsed / duration));
    if(elapsed >= duration){
      if(step === frames.length - 1){
        setPlaying(false);
        elapsed = 0;
        return;
      }
      paint(step + 1);
    }
    timer = requestAnimationFrame(tick);
  }
  function paint(position) {
    step = position;
    elapsed = 0;
    last = performance.now();
    const [file,title,text,alt,action,label] = frames[step];
    destination = action || cover.dataset.story;
    photo.dataset.file = file;
    photo.alt = alt;
    photo.src = 'assets/' + file;
    find('.story-copy small').textContent = opening.has(file) ? 'Открытие галереи · 22 декабря' : '1-я Тверская-Ямская, 2А';
    find('.story-copy h2').textContent = title;
    find('.story-copy p').textContent = text;
    go.textContent = label || cover.nextElementSibling.textContent;
    bars.forEach((bar,i) => bar.style.setProperty('--portion', i < step || (i === step && !playing) ? '1' : '0'));
    const first = step === 0, final = step === frames.length - 1;
    if(first && document.activeElement === prev) next.focus({preventScroll:true});
    prev.disabled = first;
    next.setAttribute('aria-label', final ? 'Вернуться ко всем историям' : 'Следующий кадр');
    if(final) cover.classList.add('seen');
  }
  function change(direction) {
    if(!viewer.open || dialog.open) return;
    if(step + direction === frames.length) viewer.close();
    else if(step + direction >= 0) paint(step + direction);
  }
  for(const button of $$('.cover[data-story]')){
    button.addEventListener('click', () => {
      firstVisit = false;
      pauseOthers();
      cover = button;
      frames = visitStories[cover.dataset.story];
      find('.story-icon').src = $('img',cover).src;
      find('#story-name').textContent = cover.textContent.trim();
      setPlaying(false);
      paint(0);
      viewer.showModal();
      viewer.scrollTop = 0;
    });
  }
  go.addEventListener('click', () => {
    setPlaying(false);
    display(destination);
  });
  play.addEventListener('click', () => setPlaying(!playing));
  find('.story-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', e => {if(e.target === viewer) viewer.close();});
  viewer.addEventListener('close', () => {
    setPlaying(false);
    touchStart = null;
  });
  prev.addEventListener('click', () => change(-1));
  next.addEventListener('click', () => change(1));
  viewer.addEventListener('keydown', e => {
    if(e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    change(e.key === 'ArrowRight' ? 1 : -1);
  });
  viewer.addEventListener('touchstart', e => {
    touchStart = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  viewer.addEventListener('touchcancel', () => {touchStart = null;});
  viewer.addEventListener('touchend', e => {
    if(!touchStart) return;
    const dx = e.changedTouches[0].clientX - touchStart.clientX;
    const dy = e.changedTouches[0].clientY - touchStart.clientY;
    touchStart = null;
    if(Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.35){
      if(e.cancelable) e.preventDefault();
      change(dx < 0 ? 1 : -1);
    }
  }, {passive:false});
  document.addEventListener('visibilitychange', () => {if(document.hidden) setPlaying(false);});
  window.addEventListener('pagehide', () => setPlaying(false));
}
initVisitStories(storyDialog);
