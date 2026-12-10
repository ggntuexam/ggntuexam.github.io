import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { courseHref } from '../core/navigation.js';
import { button } from '../shared/ui.js';
import { lectures, store, best, findLecture } from '../core/state.js';

function progress() {
  const totalTerms = lectures.reduce((n, l) => n + l.terms.length, 0),
    average = store.attempts.length
      ? Math.round(
          store.attempts.reduce((n, a) => n + (a.score / a.total) * 100, 0) / store.attempts.length,
        )
      : 0;
  $('#main').innerHTML = html`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">Каждый шаг считается</span>
      <h1>Твоя подготовка в цифрах</h1>
      <p>Прогресс сохраняется в этом браузере на этом устройстве.</p>
    </div>
    <div class="progress-stats">
      <article>
        <span>${icon('book')}Изучено тем</span
        ><strong>${store.read.length}<small> / ${lectures.length}</small></strong>
        <div class="quiz-progress">
          <span style="width:${(store.read.length / lectures.length) * 100}%"></span>
        </div>
      </article>
      <article>
        <span>${icon('bolt')}Пройдено тестов</span><strong>${store.attempts.length}</strong>
        <p>Средний результат: ${average}%</p>
      </article>
      <article>
        <span>${icon('cards')}Знакомых карточек</span
        ><strong>${store.known.length}<small> / ${totalTerms}</small></strong>
        <p>Повторение превращается в знание</p>
      </article>
    </div>
    <div class="section-heading compact">
      <h2>Темы курса</h2>
      ${button('Продолжить подготовку', `#lecture/${(lectures.find((l) => !store.read.includes(l.id)) || lectures[0]).id}`, 'primary', 'book')}
    </div>
    <div class="progress-topics">
      ${lectures.map((l) => html`<div><span class="progress-check ${store.read.includes(l.id) ? 'done' : ''}">${store.read.includes(l.id) ? icon('check') : icon(l.icon)}</span><a href="${courseHref(`lecture/${l.id}`)}">${esc(l.title)}</a><span>${store.read.includes(l.id) ? 'Изучено' : 'Можно начать'}</span><a class="text-link" href="${courseHref(`quiz/${l.id}`)}">${best(l.id) ? `${best(l.id)}% в квизе` : 'Пройти квиз'}</a></div>`).join('')}
    </div>
    <div class="section-heading compact"><h2>Последние результаты</h2></div>
    ${
      store.attempts.length
        ? html`<div class="attempts">
            ${[...store.attempts]
              .reverse()
              .slice(0, 10)
              .map(
                (a) =>
                  html`<div>
                    <span class="topic-icon ${a.exam ? 'mint' : 'purple'}"
                      >${icon(a.exam ? 'trophy' : 'bolt')}</span
                    >
                    <div>
                      <strong
                        >${a.exam ? 'Пробный экзамен' : a.topic === 'all' ? 'Квиз по всему курсу' : esc(findLecture(a.topic)?.title || a.topic)}</strong
                      ><span
                        >${new Date(a.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}</span
                      >
                    </div>
                    <b>${a.score} / ${a.total}</b
                    ><span>${Math.round((a.score / a.total) * 100)}%</span>
                  </div>`,
              )
              .join('')}
          </div>`
        : html`<div class="empty-state">
            <h3>Первый квиз ещё впереди</h3>
            <p>Начни с пяти вопросов — это займёт всего несколько минут.</p>
            ${button('Попробовать квиз', '#quiz/all', 'primary', 'bolt')}
          </div>`
    }
  </div>`;
}

export { progress };
