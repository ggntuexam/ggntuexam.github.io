import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { courseHref } from '../core/navigation.js';
import { courseId, data, lectures } from '../core/state.js';
import { osSources } from '../features/operating-systems/resources.js';

function sources() {
  if (courseId === 'os') return osSources();
  $('#main').innerHTML = html`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">Из тетради — в понятную систему</span>
      <h1>Твой оригинальный конспект</h1>
      <p>
        Все 23 фотографии, на которых основаны материалы и вопросы.<br />Открой страницу, увеличь
        запись или перейди к объяснению.
      </p>
    </div>
    <div class="notice">
      ${icon('book')}
      <p>
        Фото сгруппированы по темам в лекциях. Нумерация здесь соответствует порядку имён исходных
        файлов, а не порядку занятий.
      </p>
    </div>
    <div class="source-grid">
      ${data.sources
        .map((s) => {
          const related = lectures.filter((l) => l.pages.includes(s.page));
          return html`<article class="source-card">
            <button class="source-photo" data-source="${s.page}">
              <img src="${s.file}" alt="Страница ${s.page} рукописных лекций" loading="lazy" /><span
                >${icon('zoom')}Открыть фото</span
              >
            </button>
            <div>
              <h2>Страница ${s.page}</h2>
              ${related.map((l) => html`<a href="${courseHref(`lecture/${l.id}`)}">${esc(l.title)}${icon('chevron')}</a>`).join('')}
            </div>
          </article>`;
        })
        .join('')}
    </div>
  </div>`;
}

export { sources };
