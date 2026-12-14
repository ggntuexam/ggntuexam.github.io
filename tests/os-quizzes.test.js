import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const root = new URL('../', import.meta.url);
const json = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const normalized = (text) =>
  text.normalize('NFKC').toLocaleLowerCase('ru').replace(/\s+/g, ' ').trim();
const readLessons = async () => {
  const manifest = await json('content/operating-systems/course.json');
  return Promise.all(manifest.lectures.map((file) => json('content/operating-systems/' + file)));
};

test('OS quiz banks cover the revised lesson sections and provide complete single-choice questions', async () => {
  const lessons = await readLessons();
  const prompts = new Set();
  const positions = new Set();
  for (const lesson of lessons) {
    assert.ok(lesson.questions.length >= 10, `${lesson.id}: not enough topic variety`);
    const headings = new Set(lesson.sections.map((section) => section.heading));
    const covered = new Set();
    for (const question of lesson.questions) {
      assert.ok(headings.has(question.section), `${lesson.id}: unknown source section`);
      covered.add(question.section);
      assert.equal(question.options.length, 4);
      assert.ok(
        Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4,
      );
      positions.add(question.correct);
      for (const text of [question.prompt, question.explanation, ...question.options]) {
        assert.equal(typeof text, 'string');
        assert.ok(text.trim());
        assert.ok(!/[\r\n]/.test(text), `${lesson.id}: multiline text in an inline quiz`);
        // Shell operators such as == and ** are literal code, not Markdown highlights.
        assert.ok(!/```|<\/?(?:strong|em|mark|script)>/.test(text), `${lesson.id}: raw markup`);
      }
      const prompt = normalized(question.prompt);
      assert.ok(!prompts.has(prompt), `${lesson.id}: duplicate prompt`);
      prompts.add(prompt);
      assert.equal(
        new Set(question.options.map(normalized)).size,
        4,
        `${lesson.id}: repeated option`,
      );
      assert.ok(question.explanation.length > 20);
      assert.notEqual(
        normalized(question.explanation),
        normalized(question.options[question.correct]),
      );
    }
    assert.deepEqual(covered, headings, `${lesson.id}: a lesson section has no question`);
  }
  assert.ok(prompts.size >= 20);
  assert.equal(positions.size, 4);
});

test('All OS topic quizzes, quick quiz and exam use the new bank with namespaced links and preserved progress', async () => {
  const lessons = await readLessons();
  const byPrompt = new Map(
    lessons.flatMap((lesson) =>
      lesson.questions.map((question) => [question.prompt, { ...question, lecture: lesson.id }]),
    ),
  );
  const dom = new JSDOM(await readFile(new URL('index.html', root), 'utf8'), {
    url: 'https://os-quiz.test/',
  });
  const { window } = dom;
  const { document } = window;
  window.scrollTo = () => {};
  window.HTMLElement.prototype.scrollIntoView = () => {};
  const previous = Object.fromEntries(
    ['window', 'document', 'location', 'localStorage', 'matchMedia', 'fetch'].map((key) => [
      key,
      globalThis[key],
    ]),
  );
  Object.assign(globalThis, {
    window,
    document,
    location: window.location,
    localStorage: window.localStorage,
    matchMedia: () => ({ matches: true }),
  });
  globalThis.fetch = async (url) => ({
    ok: true,
    json: () => json(new URL(url).pathname.slice(1)),
  });
  const oldAttempt = {
    topic: 'os-processes',
    exam: false,
    score: 3,
    total: 5,
    date: '2026-12-01T10:00:00.000Z',
    duration: 120,
  };
  const seed = {
    read: ['os-basics'],
    saved: ['os-memory'],
    known: ['os-basics:0'],
    reviewed: [1, 15],
    attempts: [oldAttempt],
  };
  const statisticsSeed = {
    read: ['averages'],
    saved: ['sampling-theory'],
    known: ['statistics-intro:0'],
    attempts: [{ topic: 'all', score: 4, total: 5, date: '2026-12-01T09:00:00.000Z' }],
  };
  localStorage.setItem('ggntu-os-progress-v1', JSON.stringify(seed));
  localStorage.setItem('statistica-progress-v1', JSON.stringify(statisticsSeed));
  const { route } = await import('../src/core/router.js');
  const { stopQuiz } = await import('../src/pages/quizzes.js');
  const nav = async (hash) => {
    location.hash = hash;
    await route();
  };
  const click = (selector) => {
    const element = document.querySelector(selector);
    assert.ok(element, selector);
    element.click();
  };
  const currentQuestion = () => {
    const prompt = document.querySelector('.question-card h1').textContent.trim();
    const question = byPrompt.get(prompt);
    assert.ok(question, `Question outside updated OS bank: ${prompt}`);
    assert.deepEqual(
      [...document.querySelectorAll('.answer-option > span:nth-child(2)')].map(
        (element) => element.textContent,
      ),
      question.options,
    );
    assert.equal(document.querySelector('.quiz-close').getAttribute('href'), '#os/quiz');
    return question;
  };
  const resultIs = (score, total) => {
    assert.match(
      document.querySelector('.result-score').textContent.replace(/\s+/g, ' '),
      new RegExp(`${score}\\s*\\/\\s*${total}`),
    );
    assert.equal(document.querySelectorAll('.review-item').length, total);
    for (const item of document.querySelectorAll('.review-item')) {
      const question = byPrompt.get(item.querySelector('h3').textContent);
      assert.equal([...item.querySelectorAll('p')].at(-1).textContent, question.explanation);
      assert.equal(item.querySelector('a').getAttribute('href'), '#os/lecture/' + question.lecture);
    }
  };
  try {
    for (const topic of [...lessons.map((lesson) => lesson.id), 'all']) {
      await nav('#os/quiz/' + topic);
      assert.equal(document.querySelector('#quiz-next').disabled, true);
      const shown = new Set();
      for (let index = 0; index < 5; index++) {
        const question = currentQuestion();
        if (topic !== 'all') assert.equal(question.lecture, topic);
        assert.ok(!shown.has(question.prompt));
        shown.add(question.prompt);
        const selected = index === 0 ? (question.correct + 1) % 4 : question.correct;
        click(`[data-answer="${selected}"]`);
        click('#quiz-next');
        assert.equal(
          document.querySelector('.answer-feedback p').textContent,
          question.explanation,
        );
        assert.equal(
          Number(document.querySelector('.answer-option.correct').dataset.answer),
          question.correct,
        );
        assert.equal(
          document.querySelector('.answer-feedback a').getAttribute('href'),
          '#os/lecture/' + question.lecture,
        );
        if (index === 0) assert.ok(document.querySelector('.answer-option.incorrect'));
        click('#quiz-next');
      }
      resultIs(4, 5);
    }
    await nav('#os/exam');
    assert.ok(document.querySelector('#exam-timer'));
    assert.equal(document.querySelector('#footer').hidden, true);
    const shown = new Set();
    for (let index = 0; index < 20; index++) {
      const question = currentQuestion();
      assert.ok(!shown.has(question.prompt));
      shown.add(question.prompt);
      assert.equal(document.querySelector('.answer-feedback'), null);
      click(`[data-answer="${question.correct}"]`);
      click('#quiz-next');
    }
    resultIs(20, 20);
    assert.equal(document.querySelector('.result-actions a').getAttribute('href'), '#os/exam');
    await nav('#os/practice');
    assert.equal(document.querySelector('[data-reviewed="1"]').checked, true);
    assert.equal(document.querySelector('[data-reviewed="15"]').checked, true);
    assert.equal(document.querySelector('#footer').hidden, false);
    const stored = JSON.parse(localStorage.getItem('ggntu-os-progress-v1'));
    for (const field of ['read', 'saved', 'known', 'reviewed'])
      assert.deepEqual(stored[field], seed[field]);
    assert.deepEqual(stored.attempts[0], oldAttempt);
    assert.equal(stored.attempts.length, 14);
    assert.equal(stored.attempts.at(-1).exam, true);
    assert.equal(stored.attempts.at(-1).score, 20);
    assert.deepEqual(JSON.parse(localStorage.getItem('statistica-progress-v1')), statisticsSeed);
    await nav('#quiz/statistics-intro');
    assert.equal(document.querySelector('.quiz-close').getAttribute('href'), '#quiz');
    assert.deepEqual(JSON.parse(localStorage.getItem('ggntu-os-progress-v1')), stored);
  } finally {
    stopQuiz();
    dom.window.close();
    Object.assign(globalThis, previous);
  }
});
