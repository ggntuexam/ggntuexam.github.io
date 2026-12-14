import { html } from '../shared/html.js';
import { $ } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { button } from '../shared/ui.js';
import { courseHref } from '../core/navigation.js';
import { courseId, course, lectures, store } from '../core/state.js';
import { lectureCard } from '../components/lecture-card.js';

const homeCopy = {
  informatics: {
    headline: 'Разберись в информатике.',
    introduction: 'Системы счисления, архитектура и устройства компьютера:',
    description: 'конспекты по записям занятий Хавы Сейтхамзатовны, карточки и квизы.',
    symbols: ['1010₂', 'CPU'],
    materials: 'От кодирования<br>до устройства компьютера',
    question: 'Чему равна сумма<br>1 + 1 в двоичной<br>системе счисления?',
    distractor: '11₂',
    answer: '10₂',
    explanation: 'В разряде пишем 0, единицу переносим в следующий.',
    study: 'Понятные объяснения, проверенные вычисления и схемы.',
  },
  statistics: {
    headline: 'Пойми статистику.',
    introduction: 'Всё для экзамена по статистическим методам анализа данных:',
    description: 'понятные объяснения, формулы и практика в одном месте.',
    symbols: ['x̄', 'σ²'],
    materials: 'От первого понятия<br>до последней формулы',
    question: 'Что показывает<br>среднее квадратическое<br>отклонение?',
    distractor: 'Среднее значение признака',
    answer: 'Разброс значений вокруг среднего',
    explanation: 'Верно! Чем больше σ, тем сильнее разброс.',
    study: 'Объяснения, примеры и формулы для понимания каждой темы.',
  },
  os: {
    headline: 'Разберись в ОС.',
    introduction: 'Процессы, память, Windows и Linux:',
    description: 'понятные лекции, команды и практика в одном месте.',
    symbols: ['>_', '{ }'],
    materials: 'От устройства ядра<br>до командной строки',
    question: 'Что происходит<br>при вытеснении<br>процесса?',
    distractor: 'Процесс завершается',
    answer: 'Процесс уступает процессор',
    explanation: 'Контекст сохраняется для продолжения работы.',
    study: 'Устройство ОС, команды и примеры по материалам лекций.',
  },
  mathematics: {
    headline: 'Пойми математику.',
    introduction: 'Матрицы, линейные системы и векторы:',
    description: 'конспекты по материалам Эсмиры Докуевны, карточки и квизы.',
    symbols: ['det A', 'a⃗ · b⃗'],
    materials: 'От матриц<br>до векторной алгебры',
    question: 'Чему равен определитель<br>матрицы с рядами<br>(1, 2) и (3, 4)?',
    distractor: '2',
    answer: '−2',
    explanation: '1 · 4 − 2 · 3 = −2.',
    study: 'Определения, формулы и решения с пояснениями.',
  },
  mathematics2: {
    headline: 'Пойми математику.',
    introduction: 'Дифференциальные уравнения и ряды:',
    description: 'материалы 2 курса Эсмиры Докуевны, карточки и квизы.',
    symbols: ['y′', 'Σ aₙ'],
    materials: 'От дифференциальных уравнений<br>до рядов',
    question: 'Какая функция<br>решает уравнение<br>y′ = 2x?',
    distractor: 'y = 2x + C',
    answer: 'y = x² + C',
    explanation: 'Производная x² + C равна 2x.',
    study: 'Определения, методы и разобранные решения с проверенными вычислениями.',
  },
};

function home() {
  const next = lectures.find((l) => !store.read.includes(l.id)) || lectures[0];
  const copy = homeCopy[courseId];
  $('#main').innerHTML = html`<section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-content">
        <span class="hero-pill">${icon('check')}По твоим лекциям. Без регистрации.</span>
        <h1>${copy.headline}<br /><span>Сдай с уверенностью.</span></h1>
        <p class="hero-description">
          ${copy.introduction}<br class="desktop-break" />
          ${copy.description}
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
      <span class="hero-scribble scribble-left">${copy.symbols[0]}</span
      ><span class="hero-scribble scribble-right">${copy.symbols[1]}</span>
    </section>
    <div class="container">
      <section class="materials-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">Твоя база знаний</span>
            <h2>${copy.materials}</h2>
            <p>Выбирай тему, разбирайся в теории и сразу закрепляй.</p>
          </div>
          <a class="text-link" href="${courseHref(`lectures`)}">Все конспекты ${icon('chevron')}</a>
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
          <h3>${copy.question}</h3>
          <div class="preview-option">${copy.distractor}</div>
          <div class="preview-option correct">${icon('check')}${copy.answer}</div>
          <div class="preview-explanation">${copy.explanation}</div>
          <div class="preview-dots"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </section>
      <section class="how-section">
        <h2>Подготовка, которая<br />складывается в результат</h2>
        <div class="how-grid">
          <article>
            <span class="how-icon mint">${icon('book')}</span>
            <h3>Разберись в теме</h3>
            <p>${copy.study}</p>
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
