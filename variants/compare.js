'use strict';

(() => {
  const bar = document.getElementById('review-bar');
  const section = document.getElementById('jewelry');
  const salon = document.getElementById('td-atelier');
  const feedback = bar.querySelector('.review-feedback');
  const copy = bar.querySelector('.review-copy');
  const tabs = [...bar.querySelectorAll('[data-view]')];
  const layouts = new Map([
    ['catalog', '1 «Каталог»'],
    ['compact', '2 «Компактно» (фото на 30% меньше)'],
    ['side', '3 «Подписи сбоку»'],
    ['original', '4 «Сейчас» (оставить как есть)']
  ]);
  const modes = new Map([
    ['collections', 'Коллекции'],
    ['types', 'По видам'],
    ['sets', 'Комплекты'],
    ['gifts', 'В подарок']
  ]);
  let layout, mode, timer;
  let revision = 0;

  function linkFor(view) {
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('v', view);
    if (view === 'catalog') url.searchParams.set('start', mode);
    url.hash = 'jewelry';
    return url.href;
  }

  function clearFeedback() {
    revision++;
    clearTimeout(timer);
    feedback.replaceChildren();
    feedback.hidden = true;
  }

  function choose(view) {
    clearFeedback();
    layout = view;
    for (const part of section.querySelectorAll('[data-preview]')) {
      part.hidden = part.dataset.preview !== view;
    }
    for (const tab of tabs) {
      if (tab.dataset.view === view) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
      tab.href = linkFor(tab.dataset.view);
    }
    if (view === 'catalog') {
      salon.dispatchEvent(new CustomEvent('startcatalog', {detail: mode}));
    }
  }

  function fromAddress() {
    const query = new URLSearchParams(location.search);
    const view = query.get('v');
    const start = query.get('start');
    const next = layouts.has(view) ? view : 'catalog';
    const first = modes.has(start) ? start : 'collections';
    if (layout !== next || (next === 'catalog' && mode !== first)) {
      mode = first;
      choose(next);
    }
  }

  function align() {
    section.scrollIntoView({block: 'start', behavior: 'instant'});
  }

  for (const tab of tabs) {
    tab.addEventListener('click', e => {
      if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      choose(tab.dataset.view);
      history.replaceState(null, '', linkFor(layout));
      align();
    });
  }

  salon.addEventListener('catalogmode', e => {
    if (!modes.has(e.detail) || mode === e.detail) return;
    clearFeedback();
    mode = e.detail;
    tabs.find(tab => tab.dataset.view === 'catalog').href = linkFor('catalog');
    history.replaceState(null, '', linkFor(layout));
    align();
  });

  copy.addEventListener('click', async () => {
    clearFeedback();
    const id = revision;
    let text = 'Выбираю вариант ' + layouts.get(layout) + '.';
    if (layout === 'catalog') text += ' Сначала показываем раздел «' + modes.get(mode) + '».';
    text += '\n' + linkFor(layout);
    try {
      await navigator.clipboard.writeText(text);
      if (id !== revision) return;
      feedback.hidden = false;
      feedback.textContent = 'Ответ со ссылкой скопирован. Вставьте его в чат.';
      timer = setTimeout(clearFeedback, 3500);
    } catch {
      if (id !== revision) return;
      const field = document.createElement('textarea');
      field.value = text;
      field.rows = 6;
      field.readOnly = true;
      field.setAttribute('aria-label', 'Текст ответа');
      const close = document.createElement('button');
      close.type = 'button';
      close.textContent = 'Закрыть';
      close.addEventListener('click', () => { clearFeedback(); copy.focus(); });
      feedback.hidden = false;
      feedback.append('Скопируйте ответ и вставьте в чат', field, close);
      field.focus();
      field.select();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !feedback.hidden) {
      clearFeedback();
      copy.focus({preventScroll: true});
    }
  });
  window.addEventListener('popstate', fromAddress);
  fromAddress();
  if (!location.hash || location.hash === '#jewelry') {
    align();
    document.fonts.ready.then(() => {
      if (Math.abs(section.getBoundingClientRect().top - bar.offsetHeight) < 180) align();
    });
  }
})();
