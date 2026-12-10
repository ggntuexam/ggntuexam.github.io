import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { courseHref } from '../core/navigation.js';
import { button } from '../shared/ui.js';
import { persist } from '../core/progress.js';
import { notFound } from './not-found.js';
import { lectures, bank, store, findLecture, best } from '../core/state.js';
import { qLabel, shuffle } from '../shared/format.js';

let quiz = null,
  quizTimer = null;

function quizHub() {
  $('#main').innerHTML = html`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">Маленькая практика — большой результат</span>
      <h1>Проверь, что запомнил</h1>
      <p>Выбери быстрый квиз по теме или устрой себе репетицию экзамена.</p>
    </div>
    <div class="quiz-modes">
      <article class="mode-card purple">
        <span class="mode-icon">${icon('bolt')}</span>
        <div>
          <span>Быстрое повторение</span>
          <h2>Пять вопросов.<br />Три минуты для себя.</h2>
          <p>Случайные вопросы по всему курсу.<br />Разбор сразу после каждого ответа.</p>
          ${button('Начать быстрый квиз', '#quiz/all', 'primary', 'bolt')}
        </div>
        <span class="mode-watermark">5</span>
      </article>
      <article class="mode-card dark">
        <span class="mode-icon">${icon('trophy')}</span>
        <div>
          <span>Пробный экзамен</span>
          <h2>Готов к экзамену?<br />Давай проверим.</h2>
          <p>20 вопросов, 15 минут.<br />Все ответы и объяснения — в конце.</p>
          ${button('Пройти пробный экзамен', '#exam', 'lime', 'trophy')}
        </div>
      </article>
    </div>
    <div class="section-heading compact">
      <div>
        <h2>Или закрепи конкретную тему</h2>
        <p>В каждом квизе до 5 вопросов из выбранной лекции.</p>
      </div>
    </div>
    <div class="topic-quiz-grid">
      ${lectures
        .map(
          (l) =>
            html`<a class="topic-quiz" href="${courseHref(`quiz/${l.id}`)}"
              ><span class="topic-icon ${l.color}">${icon(l.icon)}</span>
              <div>
                <h3>${esc(l.title)}</h3>
                <span
                  >${qLabel(Math.min(5, l.questions.length))} ·
                  ${best(l.id) ? `лучший результат ${best(l.id)}%` : 'ещё не пройден'}</span
                >
              </div>
              ${icon('chevron')}</a
            >`,
        )
        .join('')}
    </div>
  </div>`;
}

function startQuiz(topic = 'all', exam = false) {
  if (topic !== 'all' && !findLecture(topic)) return notFound();
  clearInterval(quizTimer);
  const pool = topic === 'all' ? bank : bank.filter((q) => q.lecture === topic);
  quiz = {
    topic,
    exam,
    questions: shuffle(pool).slice(0, exam ? 20 : 5),
    index: 0,
    answers: [],
    selected: null,
    revealed: false,
    deadline: Date.now() + 15 * 60 * 1000,
    started: Date.now(),
  };
  renderQuestion();
  if (exam)
    quizTimer = setInterval(() => {
      if (!quiz || !quiz.exam) return;
      const remaining = Math.max(0, Math.ceil((quiz.deadline - Date.now()) / 1000));
      if ($('#exam-timer'))
        $('#exam-timer').textContent =
          `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
      if (remaining === 0) finishQuiz(true);
    }, 1000);
}

function renderQuestion() {
  const q = quiz.questions[quiz.index];
  const total = quiz.questions.length;
  const feedback = quiz.revealed && !quiz.exam;
  $('#main').innerHTML = html`<div class="quiz-page">
    <div class="quiz-top">
      <a href="${courseHref(`quiz`)}" class="quiz-close" aria-label="Выйти из квиза"
        >${icon('close')}</a
      ><span
        >${quiz.exam ? 'Пробный экзамен' : quiz.topic === 'all' ? 'Быстрый квиз по всему курсу' : esc(findLecture(quiz.topic).title)}</span
      >${quiz.exam ? html`<span class="timer">${icon('clock')}<b id="exam-timer">${Math.floor(Math.max(0, quiz.deadline - Date.now()) / 60000)}:${String(Math.floor(Math.max(0, quiz.deadline - Date.now()) / 1000) % 60).padStart(2, '0')}</b></span>` : html`<span>${quiz.index + 1} / ${total}</span>`}
    </div>
    <div class="quiz-progress"><span style="width:${(quiz.index / total) * 100}%"></span></div>
    <div class="question-card">
      <span class="question-kicker"
        >${quiz.exam ? `Вопрос ${quiz.index + 1} из ${total}` : esc(findLecture(q.lecture).category)}</span
      >
      <h1>${esc(q.prompt)}</h1>
      <div class="answer-options" role="group" aria-label="Варианты ответа">
        ${q.options.map((o, i) => html`<button class="answer-option ${quiz.selected === i ? 'chosen' : ''} ${feedback && i === q.correct ? 'correct' : ''} ${feedback && quiz.selected === i && i !== q.correct ? 'incorrect' : ''}" data-answer="${i}" ${feedback ? 'disabled' : ''}><span class="answer-letter">${feedback && i === q.correct ? icon('check') : ['А', 'Б', 'В', 'Г'][i]}</span><span>${esc(o)}</span>${quiz.selected === i && !feedback ? '<span class="selection-dot"></span>' : ''}</button>`).join('')}
      </div>
      ${
        feedback
          ? html`<div
              class="answer-feedback ${quiz.selected === q.correct ? 'success' : 'try-again'}"
              role="status"
            >
              <strong
                >${icon(quiz.selected === q.correct ? 'check' : 'book')}${quiz.selected === q.correct ? 'Всё верно!' : 'Разберёмся вместе'}</strong
              >
              <p>${esc(q.explanation)}</p>
              <a href="${courseHref(`lecture/${q.lecture}`)}">Вернуться к материалу</a>
            </div>`
          : ''
      }
      <div class="question-bottom">
        <span
          >${quiz.exam ? 'Выбери один ответ. Разбор будет в конце.' : feedback ? 'Ещё немного — и тема закрепится.' : 'Ошибаться здесь — часть подготовки.'}</span
        ><button class="button primary" id="quiz-next" ${quiz.selected === null ? 'disabled' : ''}>
          ${feedback || quiz.exam ? (quiz.index === total - 1 ? 'Посмотреть результат' : 'Следующий вопрос') : 'Проверить ответ'}
        </button>
      </div>
    </div>
    <p class="quiz-footnote">
      ${icon('book')}Все вопросы составлены по материалам твоего конспекта
    </p>
  </div>`;
  document.querySelectorAll('[data-answer]').forEach(
    (b) =>
      (b.onclick = () => {
        quiz.selected = Number(b.dataset.answer);
        renderQuestion();
      }),
  );
  $('#quiz-next').onclick = () => {
    if (quiz.selected === null) return;
    if (!quiz.exam && !quiz.revealed) {
      quiz.revealed = true;
      quiz.answers[quiz.index] = quiz.selected;
      renderQuestion();
      return;
    }
    quiz.answers[quiz.index] = quiz.selected;
    if (quiz.index + 1 >= total) finishQuiz();
    else {
      quiz.index++;
      quiz.selected = null;
      quiz.revealed = false;
      renderQuestion();
      window.scrollTo(0, 0);
    }
  };
}

function finishQuiz(timedOut = false) {
  clearInterval(quizTimer);
  if (!quiz) return;
  const done = quiz;
  quiz = null;
  const score = done.questions.filter((q, i) => q.correct === done.answers[i]).length,
    percent = Math.round((score / done.questions.length) * 100);
  store.attempts.push({
    topic: done.topic,
    exam: done.exam,
    score,
    total: done.questions.length,
    date: new Date().toISOString(),
    duration: Math.round((Date.now() - done.started) / 1000),
  });
  store.attempts = store.attempts.slice(-100);
  persist();
  $('#main').innerHTML = html`<div class="container result-page">
    <div class="result-hero">
      <div class="result-icon">${icon(percent >= 80 ? 'trophy' : 'chart')}</div>
      <span class="eyebrow"
        >${timedOut ? 'Время вышло' : done.exam ? 'Пробный экзамен завершён' : 'Квиз пройден'}</span
      >
      <h1>
        ${percent >= 80 ? 'Хорошо получается!' : percent >= 50 ? 'Знания складываются.' : 'Теперь понятно, что повторить.'}
      </h1>
      <p>
        ${percent >= 80 ? 'Ты уверенно разбираешься в теме. Продолжай в том же духе.' : 'Разбери ответы ниже и вернись к темам, которые пока вызывают вопросы.'}
      </p>
      <div class="result-score">
        <strong>${score}<span> / ${done.questions.length}</span></strong
        ><span>${percent}% правильных ответов</span>
      </div>
      <div class="result-actions">
        ${button('Попробовать ещё раз', done.exam ? '#exam' : `#quiz/${done.topic}`, 'primary', 'rotate')}${button('К материалам', '#lectures', 'secondary', 'book')}
      </div>
    </div>
    <div class="section-heading compact"><h2>Разбор ответов</h2></div>
    <div class="answer-review">
      ${done.questions
        .map(
          (q, i) =>
            html`<article class="review-item">
              <span class="review-mark ${q.correct === done.answers[i] ? 'success' : 'wrong'}"
                >${icon(q.correct === done.answers[i] ? 'check' : 'close')}</span
              >
              <div>
                <span class="eyebrow">Вопрос ${i + 1}</span>
                <h3>${esc(q.prompt)}</h3>
                <p>
                  Твой ответ:
                  <strong
                    >${done.answers[i] === undefined ? 'Нет ответа' : esc(q.options[done.answers[i]])}</strong
                  >
                </p>
                ${q.correct !== done.answers[i] ? html`<p class="correct-text">Правильный ответ: ${esc(q.options[q.correct])}</p>` : ''}
                <p>${esc(q.explanation)}</p>
                <a class="text-link" href="${courseHref(`lecture/${q.lecture}`)}"
                  >${esc(findLecture(q.lecture).title)} ${icon('chevron')}</a
                >
              </div>
            </article>`,
        )
        .join('')}
    </div>
  </div>`;
  const retry = $('.result-actions a');
  retry.onclick = (e) => {
    e.preventDefault();
    startQuiz(done.topic, done.exam);
    window.scrollTo(0, 0);
  };
  window.scrollTo(0, 0);
}

function stopQuiz() {
  clearInterval(quizTimer);
  quiz = null;
}

export { quizHub, startQuiz, stopQuiz };
