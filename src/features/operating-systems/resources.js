import { html } from '../../shared/html.js';
import { $, esc } from '../../shared/dom.js';
import { icon } from '../../shared/icons.js';
import { courseHref } from '../../core/navigation.js';
import { button } from '../../shared/ui.js';
import { course, data, lectures } from '../../core/state.js';

function osSources() {
  $('#main').innerHTML = html`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">${esc(course().title)}</span>
      <h1>Всё для подготовки</h1>
      <p>Конспекты лекций, вопросы рубежной аттестации и самостоятельная работа.</p>
    </div>
    <div class="resource-grid">
      ${data.sourceDocuments
        .map(
          (d) =>
            html`<article class="resource-card">
              <span class="how-icon ${d.route === 'scheduling' ? 'mint' : 'purple'}"
                >${icon(d.route === 'scheduling' ? 'cpu' : 'book')}</span
              >
              <h2>${esc(d.title)}</h2>
              <p>${esc(d.description)}</p>
              ${button('Открыть', `#${d.route}`, 'secondary', 'chevron')}
            </article>`,
        )
        .join('')}
    </div>
    <div class="section-heading compact">
      <div>
        <h2>Лекции по порядку</h2>
        <p>Учебное изложение основных тем из презентаций преподавателя.</p>
      </div>
    </div>
    <div class="course-source-list">
      ${lectures
        .map(
          (l) =>
            html`<article>
              <span class="source-number">${String(l.number).padStart(2, '0')}</span>
              <div>
                <h3><a href="${courseHref(`lecture/${l.id}`)}">${esc(l.title)}</a></h3>
                <p>${esc(l.original)} · ${l.slideCount} слайдов</p>
              </div>
              <a
                class="text-link"
                href="${courseHref(`lecture/${l.id}`)}"
                aria-label="Читать: ${esc(l.title)}"
                >Читать ${icon('chevron')}</a
              >
            </article>`,
        )
        .join('')}
    </div>
    <div class="source-note">
      <h3>Как пользоваться материалами</h3>
      <p>
        После каждой лекции пройди квиз и повтори определения на карточках. Для устной аттестации
        используй планы ответов: сначала вспомни тему самостоятельно, затем открой подсказку.
      </p>
    </div>
  </div>`;
}

export { osSources };
