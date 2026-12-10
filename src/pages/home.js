import { html } from '../shared/html.js';
import { $ } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { button } from '../shared/ui.js';
import { courseHref } from '../core/navigation.js';
import { courseId, course, lectures, store } from '../core/state.js';
import { lectureCard } from '../components/lecture-card.js';

function home() {
  const next = lectures.find((l) => !store.read.includes(l.id)) || lectures[0];
  $('#main').innerHTML = html`<section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-content">
        <span class="hero-pill">${icon('check')}По твоим лекциям. Без регистрации.</span>
        <h1>
          ${courseId === 'os' ? 'Разберись в ОС.' : 'Пойми статистику.'}<br /><span
            >Сдай с уверенностью.</span
          >
        </h1>
        <p class="hero-description">
          ${courseId === 'os' ? 'Процессы, память, Windows и Linux:' : 'Всё для экзамена по статистическим методам анализа данных:'}<br
            class="desktop-break"
          />
          ${courseId === 'os' ? 'понятные лекции, команды и практика в одном месте.' : 'понятные объяснения, формулы и практика в одном месте.'}
        </p>
        <div class="hero-actions">
          ${button('Начать подготовку', `#lecture/${next.id}`, 'light', 'book')}${button('Проверить себя', '#quiz', 'ghost', 'bolt')}
        </div>
        <div class="hero-benefits">
          <span>${icon('check')}Лекции простым языком</span
          ><span>${icon('check')}Тесты с объяснениями</span
          ><span>${icon('check')}В своём темпе</span>
        </div>
      </div>
      <span class="hero-scribble scribble-left">${courseId === 'os' ? '>_' : 'x̄'}</span
      ><span class="hero-scribble scribble-right">${courseId === 'os' ? '{ }' : 'σ²'}</span>
    </section>
    <div class="container">
      <section class="materials-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">Твоя база знаний</span>
            <h2>
              ${courseId === 'os' ? 'От устройства ядра<br>до командной строки' : 'От первого понятия<br>до последней формулы'}
            </h2>
            <p>Выбирай тему, разбирайся в теории и сразу закрепляй.</p>
          </div>
          <a class="text-link" href="${courseHref(`lectures`)}">Все материалы ${icon('chevron')}</a>
        </div>
        <div class="filter-row" role="group" aria-label="Разделы лекций">
          ${['Все темы', ...course().categories].map((c, i) => html`<button class="filter-chip ${i === 0 ? 'selected' : ''}" data-home-filter="${c}">${c}</button>`).join('')}
        </div>
        <div id="home-grid" class="lesson-grid">
          ${lectures.slice(0, 6).map(lectureCard).join('')}
        </div>
      </section>
      <section class="practice-banner">
        <div>
          <span class="banner-pill">${icon('bolt')}5 вопросов · около 3 минут</span>
          <h2>Прочитал? Теперь<br />проверь, что запомнил.</h2>
          <p>Короткий квиз покажет, что уже получается,<br />а к чему стоит вернуться.</p>
          ${button('Пройти быстрый квиз', '#quiz/all', 'light', 'bolt')}
        </div>
        <div class="quiz-preview" aria-hidden="true">
          <div class="preview-top"><span>Проверим интуицию?</span><span>01 / 05</span></div>
          <h3>
            ${courseId === 'os' ? 'Что происходит<br>при вытеснении<br>процесса?' : 'Что показывает<br>среднее квадратическое<br>отклонение?'}
          </h3>
          <div class="preview-option">
            ${courseId === 'os' ? 'Процесс завершается' : 'Среднее значение признака'}
          </div>
          <div class="preview-option correct">
            ${icon('check')}${courseId === 'os' ? 'Процесс уступает процессор' : 'Разброс значений вокруг среднего'}
          </div>
          <div class="preview-explanation">
            ${courseId === 'os' ? 'Контекст сохраняется для продолжения работы.' : 'Верно! Чем больше σ, тем сильнее разброс.'}
          </div>
          <div class="preview-dots"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </section>
      <section class="how-section">
        <h2>Подготовка, которая<br />складывается в результат</h2>
        <div class="how-grid">
          <article>
            <span class="how-icon mint">${icon('book')}</span>
            <h3>Разберись в теме</h3>
            <p>
              ${courseId === 'os' ? 'Устройство ОС, команды и примеры по материалам лекций.' : 'Объяснения, примеры и формулы. Оригинальный конспект всегда рядом.'}
            </p>
          </article>
          <article>
            <span class="how-icon purple">${icon('cards')}</span>
            <h3>Запомни главное</h3>
            <p>Повторяй определения по карточкам и отмечай то, что уже знаешь.</p>
          </article>
          <article>
            <span class="how-icon peach">${icon('bolt')}</span>
            <h3>Закрепи практикой</h3>
            <p>Проходи короткие квизы или пробный экзамен с разбором ответов.</p>
          </article>
        </div>
      </section>
    </div>`;
  document.querySelectorAll('[data-home-filter]').forEach(
    (b) =>
      (b.onclick = () => {
        document
          .querySelectorAll('[data-home-filter]')
          .forEach((x) => x.classList.toggle('selected', x === b));
        $('#home-grid').innerHTML = lectures
          .filter((l) => b.dataset.homeFilter === 'Все темы' || l.category === b.dataset.homeFilter)
          .slice(0, 6)
          .map(lectureCard)
          .join('');
      }),
  );
}

export { home };
