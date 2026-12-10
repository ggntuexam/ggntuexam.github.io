import { html } from '../../shared/html.js';
import { $, esc } from '../../shared/dom.js';
import { icon } from '../../shared/icons.js';
import { courseHref } from '../../core/navigation.js';
import { button } from '../../shared/ui.js';
import { persist } from '../../core/progress.js';
import { store, data } from '../../core/state.js';
import { plural } from '../../shared/format.js';

function osPractice() {
  store.reviewed = Array.isArray(store.reviewed) ? store.reviewed : [];
  $('#main').innerHTML = html`<div class="container page practice-page">
    <div class="page-heading">
      <span class="eyebrow">От теории к ответу на экзамене</span>
      <h1>Аттестация и практика</h1>
      <p>30 вопросов к первой рубежной аттестации и задания для самостоятельной работы.</p>
    </div>
    <div class="notice">
      ${icon('cards')}
      <p>
        Сформулируй ответ своими словами. Открой план, проверь ключевые понятия и отметь тему,
        которую уже можешь объяснить.
      </p>
    </div>
    <div class="practice-actions">
      ${button('Тренажёр планирования', '#scheduling', 'primary', 'cpu')}${button('Квиз по всему курсу', '#quiz/all', 'secondary', 'bolt')}
    </div>
    <div class="section-heading compact">
      <h2>Вопросы к аттестации</h2>
      <span id="assessment-count" class="muted" aria-live="polite"></span>
    </div>
    <div class="assessment-list">
      ${data.assessment
        .map(
          (q) =>
            html`<details class="assessment-item">
              <summary>
                <span class="source-number">${String(q.number).padStart(2, '0')}</span
                ><span>${esc(q.title)}</span>${icon('chevron')}
              </summary>
              <div class="assessment-answer">
                <span class="eyebrow">План ответа</span>
                <p>${esc(q.answer)}</p>
                <a class="text-link" href="${courseHref(`lecture/${q.lecture}`)}"
                  >Повторить лекцию ${icon('chevron')}</a
                ><label class="assessment-check"
                  ><input
                    type="checkbox"
                    data-reviewed="${q.number}"
                    ${store.reviewed.includes(q.number) ? 'checked' : ''}
                  />Могу объяснить самостоятельно</label
                >
              </div>
            </details>`,
        )
        .join('')}
    </div>
    <section class="homework-section">
      <div class="page-heading">
        <span class="eyebrow">Самостоятельная работа · до 10 баллов</span>
        <h2>Исследуй свою ОС</h2>
        <p>Выбери Windows или Linux, выполни задания на своём компьютере и подготовь отчёт.</p>
      </div>
      <div class="homework-grid">
        ${data.homework
          .map(
            (h, i) =>
              html`<article class="homework-card">
                <div class="homework-top">
                  <span>Задание ${i + 1}</span
                  ><b>${h.points} ${plural(h.points, ['балл', 'балла', 'баллов'])}</b>
                </div>
                <h3>${esc(h.title)}</h3>
                <ol>
                  ${h.items.map((item) => html`<li>${esc(item)}</li>`).join('')}
                </ol>
              </article>`,
          )
          .join('')}
      </div>
      <div class="notice">
        ${icon('terminal')}
        <p>
          Для команд и сценария повтори лекции по CMD/PowerShell или Bash. При сравнении замеров
          сохраняй одинаковые условия и объясняй наблюдения, а не только показывай снимки экрана.
        </p>
      </div>
      <div class="practice-actions">
        ${button('CMD и PowerShell', '#lecture/os-powershell', 'secondary', 'terminal')}${button('Команды и Bash', '#lecture/os-bash', 'secondary', 'terminal')}
      </div>
    </section>
  </div>`;
  const count = () =>
    ($('#assessment-count').textContent =
      `Могу объяснить: ${store.reviewed.length} из ${data.assessment.length}`);
  document.querySelectorAll('[data-reviewed]').forEach(
    (input) =>
      (input.onchange = () => {
        const n = Number(input.dataset.reviewed);
        store.reviewed = input.checked
          ? [...new Set([...store.reviewed, n])]
          : store.reviewed.filter((x) => x !== n);
        persist();
        count();
      }),
  );
  count();
}

export { osPractice };
