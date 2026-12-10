import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { courseHref } from '../core/navigation.js';
import { persist } from '../core/progress.js';
import { notFound } from './not-found.js';
import { lectures, store, findLecture } from '../core/state.js';

let flash = null;

function flashcards(topic = 'all') {
  if (topic !== 'all' && !findLecture(topic)) return notFound();
  const cards = lectures
    .filter((l) => topic === 'all' || l.id === topic)
    .flatMap((l) => l.terms.map((t, i) => ({ ...t, id: `${l.id}:${i}`, lecture: l.id })));
  flash = { cards, index: 0, flipped: false };
  $('#main').innerHTML = html`<div class="container page flash-page">
    <div class="page-heading">
      <span class="eyebrow">Вспомни, прежде чем подсмотреть</span>
      <h1>Главное — на карточках</h1>
      <p>Прочитай термин, вспомни определение и переверни карточку.</p>
    </div>
    <label class="select-label"
      >Тема<select id="flash-topic">
        <option value="all">Все темы</option>
        ${lectures.map((l) => html`<option value="${l.id}" ${topic === l.id ? 'selected' : ''}>${esc(l.title)}</option>`).join('')}
      </select></label
    >
    <div id="flash-content"></div>
  </div>`;
  $('#flash-topic').onchange = (e) => (location.hash = courseHref(`flashcards/${e.target.value}`));
  renderFlash();
}

function renderFlash() {
  if (!flash.cards.length) {
    $('#flash-content').innerHTML = '<p>В этой теме пока нет карточек.</p>';
    return;
  }
  if (flash.index >= flash.cards.length) {
    $('#flash-content').innerHTML = html`<div class="flash-done">
      ${icon('trophy')}
      <h2>Все карточки просмотрены</h2>
      <p>
        Отмечено знакомых: ${flash.cards.filter((c) => store.known.includes(c.id)).length} из
        ${flash.cards.length}.
      </p>
      <button class="button primary" id="flash-restart">Повторить ещё раз</button>
    </div>`;
    $('#flash-restart').onclick = () => {
      flash.index = 0;
      flash.flipped = false;
      renderFlash();
    };
    return;
  }
  const c = flash.cards[flash.index];
  $('#flash-content').innerHTML = html`<div class="flash-meta">
      <span>${esc(findLecture(c.lecture).title)}</span
      ><strong>${flash.index + 1} / ${flash.cards.length}</strong>
    </div>
    <div class="quiz-progress">
      <span style="width:${(flash.index / flash.cards.length) * 100}%"></span>
    </div>
    <button
      class="flash-card ${flash.flipped ? 'flipped' : ''}"
      id="flip-card"
      aria-label="${flash.flipped ? 'Показать термин' : 'Показать определение'}"
    >
      <span class="flash-card-label"
        >${flash.flipped ? 'Определение' : 'Что означает этот термин?'}</span
      ><strong>${esc(flash.flipped ? c.definition : c.term)}</strong
      ><span class="flash-hint"
        >${icon('rotate')}${flash.flipped ? 'Нажми, чтобы вернуться к термину' : 'Нажми, чтобы увидеть ответ'}</span
      >
    </button>
    <div class="flash-actions">
      ${flash.flipped ? html`<button class="button secondary" id="flash-again">Ещё повторю</button><button class="button primary" id="flash-known">${icon('check')}Это я знаю</button>` : html`<button class="button primary" id="flash-reveal">Показать определение</button>`}
    </div>
    <p class="muted centered">
      ${icon('cards')}Знакомых карточек:
      ${flash.cards.filter((c) => store.known.includes(c.id)).length} из ${flash.cards.length}
    </p>`;
  $('#flip-card').onclick = () => {
    flash.flipped = !flash.flipped;
    renderFlash();
  };
  if ($('#flash-reveal'))
    $('#flash-reveal').onclick = () => {
      flash.flipped = true;
      renderFlash();
    };
  if ($('#flash-known'))
    $('#flash-known').onclick = () => {
      if (!store.known.includes(c.id)) store.known.push(c.id);
      persist();
      flash.index++;
      flash.flipped = false;
      renderFlash();
    };
  if ($('#flash-again'))
    $('#flash-again').onclick = () => {
      store.known = store.known.filter((x) => x !== c.id);
      persist();
      flash.index++;
      flash.flipped = false;
      renderFlash();
    };
}

export { flashcards };
