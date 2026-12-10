import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { courseHref } from '../core/navigation.js';
import { button, toast } from '../shared/ui.js';
import { persist } from '../core/progress.js';
import { notFound } from './not-found.js';
import { courseId, lectures, store, findLecture, sourceImage } from '../core/state.js';
import { sourceLabel } from '../shared/course-format.js';
import { minutes, qLabel } from '../shared/format.js';

function lectureView(id) {
  const l = findLecture(id);
  if (!l) return notFound();
  const i = lectures.indexOf(l),
    read = store.read.includes(id);
  $('#main').innerHTML = html`<div class="container page">
    <div class="breadcrumbs">
      <a href="${courseHref(`lectures`)}">Все материалы</a>${icon('chevron')}<span
        >${esc(l.category)}</span
      >
    </div>
    <div class="reading-layout">
      <aside class="reading-sidebar">
        <span class="eyebrow">В этой лекции</span>
        <nav aria-label="Содержание лекции">
          ${l.sections.map((s, i) => html`<a href="${courseHref(`section-${i}`)}" data-section="${i}" class="${i === 0 ? 'current' : ''}">${esc(s.heading)}</a>`).join('')}
        </nav>
        <div class="sidebar-quiz">
          ${icon('bolt')}
          <h3>Закрепим?</h3>
          <p>${qLabel(Math.min(5, l.questions.length))} по этой теме</p>
          ${button('Начать квиз', `#quiz/${l.id}`, 'primary')}
        </div>
      </aside>
      <article class="lecture-article">
        <div class="lecture-category ${l.color}">${icon(l.icon)}${esc(l.category)}</div>
        <h1>${esc(l.title)}</h1>
        <p class="lecture-lead">${esc(l.description)}</p>
        <div class="reading-meta">
          <span>${icon('clock')}${minutes(l.minutes)} на чтение</span
          ><span>${icon('image')}${sourceLabel(l)}</span
          ><button
            class="inline-save ${store.saved.includes(id) ? 'is-saved' : ''}"
            data-save="${id}"
            aria-pressed="${store.saved.includes(id)}"
          >
            ${icon('bookmark')}Сохранить
          </button>
        </div>
        <div class="article-divider"></div>
        ${l.sections
          .map(
            (s, i) =>
              html`<section class="article-section" id="section-${i}">
                <h2>${esc(s.heading)}</h2>
                ${(s.paragraphs || []).map((p) => html`<p>${esc(p)}</p>`).join('')}${
                  s.formula
                    ? html`<div class="formula-box">
                        <span>Формула</span>
                        <div>${esc(s.formula)}</div>
                      </div>`
                    : ''
                }${s.code ? html`<pre class="code-block"><code>${esc(s.code)}</code></pre>` : ''}${
                  s.example
                    ? html`<div class="example-box">
                        <span>${icon('chart')}Разберём на примере</span>
                        <p>${esc(s.example)}</p>
                      </div>`
                    : ''
                }
              </section>`,
          )
          .join('')}${
          l.terms?.length
            ? html`<section class="article-section">
                <h2>Запомни главное</h2>
                <dl class="terms-list">
                  ${l.terms
                    .map(
                      (t) =>
                        html`<div>
                          <dt>${esc(t.term)}</dt>
                          <dd>${esc(t.definition)}</dd>
                        </div>`,
                    )
                    .join('')}
                </dl>
                <a class="text-link" href="${courseHref(`flashcards/${id}`)}"
                  >${icon('cards')}Повторить на карточках</a
                >
              </section>`
            : ''
        }${
          l.notes?.length
            ? html`<div class="source-note">
                <h3>Уточнения к конспекту</h3>
                ${l.notes.map((n) => html`<p>${esc(n)}</p>`).join('')}
              </div>`
            : ''
        }${
          courseId === 'os'
            ? html`<section class="article-section source-section">
                <h2>Материал лекции</h2>
                <p>
                  ${esc(l.original)} · ${l.slideCount} слайдов. Здесь основные темы изложены для
                  повторения перед экзаменом.
                </p>
                <div class="course-resource-links">
                  ${button('Все материалы курса', '#sources', 'secondary', 'book')}${l.id === 'os-processes' ? button('Тренажёр планирования', '#scheduling', 'primary', 'cpu') : ''}${button('Вопросы аттестации', '#practice', 'secondary', 'cards')}
                </div>
              </section>`
            : html`<section class="article-section source-section">
                <h2>Оригинальный конспект</h2>
                <p>
                  Сверь объяснение с записью преподавателя. Фотографии можно увеличить и повернуть.
                </p>
                <div class="source-thumbnails">
                  ${l.pages.map((p) => html`<button data-source="${p}" class="source-thumb"><img src="${sourceImage(p)}" loading="lazy" alt="Страница ${p} рукописного конспекта" /><span>Страница ${p}${icon('zoom')}</span></button>`).join('')}
                </div>
              </section>`
        }
        <div class="lecture-complete">
          <div>
            ${icon('check')}
            <h3>Ещё одна тема стала понятнее</h3>
            <p>Отметь лекцию и проверь себя на практике.</p>
          </div>
          <button class="button ${read ? 'secondary' : 'primary'}" id="mark-read">
            ${icon('check')}${read ? 'Тема изучена' : 'Отметить изученной'}</button
          >${button('Пройти квиз', `#quiz/${id}`, 'secondary', 'bolt')}
        </div>
        <div class="lecture-pagination">
          ${
            i > 0
              ? html`<a href="${courseHref(`lecture/${lectures[i - 1].id}`)}"
                  >${icon('back')}<span
                    >Предыдущая тема<strong>${esc(lectures[i - 1].title)}</strong></span
                  ></a
                >`
              : '<span></span>'
          }${
            i < lectures.length - 1
              ? html`<a href="${courseHref(`lecture/${lectures[i + 1].id}`)}"
                  ><span>Следующая тема<strong>${esc(lectures[i + 1].title)}</strong></span
                  >${icon('chevron')}</a
                >`
              : ''
          }
        </div>
      </article>
    </div>
  </div>`;
  document.querySelectorAll('[data-section]').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        $(`#section-${a.dataset.section}`).scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
        document
          .querySelectorAll('[data-section]')
          .forEach((x) => x.classList.toggle('current', x === a));
      }),
  );
  $('#mark-read').onclick = () => {
    store.read = store.read.includes(id) ? store.read.filter((x) => x !== id) : [...store.read, id];
    persist();
    const b = $('#mark-read');
    b.innerHTML = icon('check') + (store.read.includes(id) ? 'Тема изучена' : 'Отметить изученной');
    b.className = `button ${store.read.includes(id) ? 'secondary' : 'primary'}`;
    toast(store.read.includes(id) ? 'Тема отмечена. Отличный шаг к экзамену!' : 'Отметка снята');
  };
}

export { lectureView };
