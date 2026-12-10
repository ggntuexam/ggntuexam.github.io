import { academicContext } from '../core/state.js';
import {
  FACULTIES,
  DEFAULT_CONTEXT,
  academicHref,
  subjectsFor,
  subjectHref,
} from '../core/academics.js';
import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';

export function program() {
  const { facultyId, year } = academicContext;
  const subjects = subjectsFor(academicContext);
  $('#main').innerHTML = subjects.length
    ? html`<div class="container page program-page">
        <div class="page-heading">
          <span class="eyebrow">${esc(FACULTIES[facultyId].short)} · ${year} курс</span>
          <h1>Выбери предмет</h1>
          <p>Лекции, квизы и карточки для твоего факультета и курса.</p>
        </div>
        <div class="program-subjects">
          ${subjects
            .map(
              ([id, subject]) =>
                html`<a class="program-subject" href="${subjectHref(id)}">
                  <span class="program-subject-icon">${icon(id === 'os' ? 'cpu' : 'chart')}</span>
                  <h2>${esc(subject.title)}</h2>
                  <span class="text-link">Открыть материалы ${icon('chevron')}</span>
                </a>`,
            )
            .join('')}
        </div>
      </div>`
    : html`<div class="container page program-page program-empty">
        <span class="program-empty-icon">${icon('book')}</span>
        <span class="eyebrow">${esc(FACULTIES[facultyId].short)} · ${year} курс</span>
        <h1>Материалы пока не добавлены</h1>
        <p>
          Для выбранных факультета и курса ещё нет предметов.<br />Выбери другой факультет или курс
          в блоке выше.
        </p>
        <a class="button primary" href="${academicHref(DEFAULT_CONTEXT)}"
          >Открыть материалы ИПИТ · 2 курс ${icon('chevron')}</a
        >
      </div>`;
}
