import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const root = new URL('../', import.meta.url);
const json = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const normalized = (text) =>
  text.normalize('NFKC').toLocaleLowerCase('ru').replace(/\s+/g, ' ').trim();
const readLessons = async () => {
  const manifest = await json('content/statistics/course.json');
  return Promise.all(manifest.lectures.map((file) => json('content/statistics/' + file)));
};

test('Statistics questions reference taught sections and provide complete unambiguous single-choice data', async () => {
  const lessons = await readLessons();
  const prompts = new Set();
  const positions = new Set();
  let count = 0;
  for (const lesson of lessons) {
    assert.ok(
      lesson.questions.length >= 5,
      `${lesson.id}: not enough questions for a full topic quiz`,
    );
    const sections = new Set(lesson.sections.map((section) => section.heading));
    const covered = new Set();
    for (const question of lesson.questions) {
      assert.ok(
        sections.has(question.section),
        `${lesson.id}: question has no matching lesson section`,
      );
      covered.add(question.section);
      assert.equal(typeof question.prompt, 'string');
      assert.ok(question.prompt.trim());
      const prompt = normalized(question.prompt);
      assert.ok(!prompts.has(prompt), `${lesson.id}: duplicate prompt`);
      prompts.add(prompt);
      assert.equal(question.options.length, 4);
      assert.equal(
        new Set(question.options.map(normalized)).size,
        4,
        `${lesson.id}: repeated option`,
      );
      assert.ok(question.options.every((option) => typeof option === 'string' && option.trim()));
      assert.ok(
        Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4,
      );
      positions.add(question.correct);
      assert.equal(typeof question.explanation, 'string');
      assert.ok(question.explanation.trim().length > 20);
      assert.notEqual(
        normalized(question.explanation),
        normalized(question.options[question.correct]),
      );
      for (const text of [question.prompt, question.explanation, ...question.options]) {
        assert.ok(
          !/\*\*|==|<\/?(?:strong|em|mark|script)>/.test(text),
          `${lesson.id}: literal markup`,
        );
      }
      count++;
    }
    assert.ok(covered.size >= 3, `${lesson.id}: questions only repeat one part of the lesson`);
  }
  assert.ok(count >= 20, 'The full-course exam needs at least 20 distinct questions');
  assert.equal(positions.size, 4, 'Correct answers should not always occupy one position');
});

test('Updated statistics banks work in every topic quiz and the full exam while retaining both courses progress', async () => {
  const lessons = await readLessons();
  const byPrompt = new Map(
    lessons.flatMap((lesson) =>
      lesson.questions.map((question) => [question.prompt, { ...question, lecture: lesson.id }]),
    ),
  );
  const dom = new JSDOM(await readFile(new URL('index.html', root), 'utf8'), {
    url: 'https://quiz.test/',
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
    topic: 'averages',
    exam: false,
    score: 3,
    total: 5,
    date: '2026-12-01T10:00:00.000Z',
    duration: 120,
  };
  const seed = {
    read: ['averages'],
    saved: ['sampling-theory'],
    known: ['statistics-intro:0'],
    attempts: [oldAttempt],
  };
  const osSeed = { read: ['os-basics'], saved: [], known: [], attempts: [] };
  localStorage.setItem('statistica-progress-v1', JSON.stringify(seed));
  localStorage.setItem('ggntu-os-progress-v1', JSON.stringify(osSeed));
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
    assert.ok(question, `Question outside updated statistics bank: ${prompt}`);
    assert.deepEqual(
      [...document.querySelectorAll('.answer-option > span:nth-child(2)')].map(
        (element) => element.textContent,
      ),
      question.options,
    );
    return question;
  };
  try {
    for (const lesson of lessons) {
      await nav('#quiz/' + lesson.id);
      assert.equal(document.querySelector('#quiz-next').disabled, true);
      for (let index = 0; index < 5; index++) {
        const question = currentQuestion();
        assert.equal(question.lecture, lesson.id);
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
          '#lecture/' + lesson.id,
        );
        if (index === 0) assert.ok(document.querySelector('.answer-option.incorrect'));
        click('#quiz-next');
      }
      assert.match(
        document.querySelector('.result-score').textContent.replace(/\s+/g, ' '),
        /4\s*\/\s*5/,
      );
      assert.equal(document.querySelectorAll('.review-item').length, 5);
    }
    await nav('#exam');
    assert.ok(document.querySelector('#exam-timer'));
    assert.equal(document.querySelector('#footer').hidden, true);
    for (let index = 0; index < 20; index++) {
      const question = currentQuestion();
      assert.equal(document.querySelector('.answer-feedback'), null);
      click(`[data-answer="${question.correct}"]`);
      click('#quiz-next');
    }
    assert.match(
      document.querySelector('.result-score').textContent.replace(/\s+/g, ' '),
      /20\s*\/\s*20/,
    );
    assert.equal(document.querySelectorAll('.review-item').length, 20);
    for (const item of document.querySelectorAll('.review-item')) {
      const question = byPrompt.get(item.querySelector('h3').textContent);
      assert.equal([...item.querySelectorAll('p')].at(-1).textContent, question.explanation);
      assert.equal(item.querySelector('a').getAttribute('href'), '#lecture/' + question.lecture);
    }
    await nav('#');
    assert.equal(document.querySelector('#footer').hidden, false);
    const stored = JSON.parse(localStorage.getItem('statistica-progress-v1'));
    assert.deepEqual(stored.read, seed.read);
    assert.deepEqual(stored.saved, seed.saved);
    assert.deepEqual(stored.known, seed.known);
    assert.deepEqual(stored.attempts[0], oldAttempt);
    assert.equal(stored.attempts.length, 13);
    assert.equal(stored.attempts.at(-1).exam, true);
    assert.equal(stored.attempts.at(-1).score, 20);
    assert.deepEqual(JSON.parse(localStorage.getItem('ggntu-os-progress-v1')), osSeed);
  } finally {
    stopQuiz();
    dom.window.close();
    Object.assign(globalThis, previous);
  }
});
