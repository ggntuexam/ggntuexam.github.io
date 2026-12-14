import { html } from '../shared/html.js';
import { esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { courseHref } from '../core/navigation.js';
import { store } from '../core/state.js';
import { minutes } from '../shared/format.js';
import { sectionLabel } from '../shared/course-format.js';
import { illustration } from './lesson-illustrations.js';

function lectureCard(l, i = 0) {
  const read = store.read.includes(l.id);
  return html`<article class="lesson-card">
    <a
      class="lesson-art ${esc(l.color || 'purple')}"
      href="${courseHref(`lecture/${l.id}`)}"
      tabindex="-1"
      aria-hidden="true"
      >${illustration(l, i)}<span class="art-label">${esc(l.category)}</span
      >${read ? html`<span class="read-chip">${icon('check')}Изучено</span>` : ''}</a
    >
    <div class="lesson-card-body">
      <div class="lesson-meta">
        <span>${icon('book')}${sectionLabel(l)}</span
        ><button
          class="save-button icon-button ${store.saved.includes(l.id) ? 'is-saved' : ''}"
          data-save="${l.id}"
          aria-label="${store.saved.includes(l.id) ? 'Убрать из сохранённого' : 'Сохранить лекцию'}: ${esc(l.title)}"
          aria-pressed="${store.saved.includes(l.id)}"
        >
          ${icon('bookmark')}
        </button>
      </div>
      <h3><a href="${courseHref(`lecture/${l.id}`)}">${esc(l.title)}</a></h3>
      <p>${esc(l.description)}</p>
      <div class="card-bottom">
        <span>${icon('clock')}${minutes(l.minutes)}</span
        ><a href="${courseHref(`quiz/${l.id}`)}" class="quiz-link">${icon('bolt')}Быстрый квиз</a>
      </div>
    </div>
  </article>`;
}

export { lectureCard };
