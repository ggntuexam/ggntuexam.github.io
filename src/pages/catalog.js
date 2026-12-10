import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { courseId, course, lectures, store } from '../core/state.js';
import { plural } from '../shared/format.js';
import { lectureCard } from '../components/lecture-card.js';

function catalog(query = '') {
  $('#main').innerHTML = html`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">${esc(course().title)}</span>
      <h1>Материалы к экзамену</h1>
      <p>
        ${courseId === 'os' ? 'Лекции от основ ОС до сценариев Bash: теория, команды и примеры.' : 'Все темы из конспекта: теория, примеры и формулы для повторения.'}
      </p>
    </div>
    <div class="catalog-toolbar">
      <div class="search-field">
        ${icon('search')}<input
          id="catalog-search"
          type="search"
          value="${esc(query)}"
          placeholder="Поиск по темам и определениям"
          aria-label="Поиск по лекциям"
        />
      </div>
      <label class="saved-filter"
        ><input type="checkbox" id="saved-only" />${icon('bookmark')}Сохранённые</label
      >
    </div>
    <div class="filter-row" role="group" aria-label="Разделы">
      <button class="filter-chip selected" data-filter="all">Все темы</button>${course()
        .categories.map((c) => html`<button class="filter-chip" data-filter="${c}">${c}</button>`)
        .join('')}
    </div>
    <p id="search-count" class="result-count" aria-live="polite"></p>
    <div id="catalog-grid" class="lesson-grid"></div>
  </div>`;
  let category = 'all';
  const update = () => {
    const q = $('#catalog-search').value.toLocaleLowerCase('ru').trim();
    const saved = $('#saved-only').checked;
    const list = lectures.filter(
      (l) =>
        (category === 'all' || l.category === category) &&
        (!saved || store.saved.includes(l.id)) &&
        (!q || JSON.stringify(l).toLocaleLowerCase('ru').includes(q)),
    );
    $('#search-count').textContent =
      `${list.length} ${plural(list.length, ['тема', 'темы', 'тем'])}`;
    $('#catalog-grid').innerHTML = list.length
      ? list.map(lectureCard).join('')
      : html`<div class="empty-state">
          ${icon('search')}
          <h2>Ничего не нашлось</h2>
          <p>Попробуй другое слово или выбери все темы.</p>
          <button class="button primary" id="clear-search">Сбросить фильтры</button>
        </div>`;
    if ($('#clear-search'))
      $('#clear-search').onclick = () => {
        $('#catalog-search').value = '';
        $('#saved-only').checked = false;
        category = 'all';
        document
          .querySelectorAll('[data-filter]')
          .forEach((b) => b.classList.toggle('selected', b.dataset.filter === 'all'));
        update();
      };
  };
  $('#catalog-search').oninput = update;
  $('#saved-only').onchange = update;
  document.querySelectorAll('[data-filter]').forEach(
    (b) =>
      (b.onclick = () => {
        category = b.dataset.filter;
        document
          .querySelectorAll('[data-filter]')
          .forEach((x) => x.classList.toggle('selected', x === b));
        update();
      }),
  );
  update();
}

export { catalog };
