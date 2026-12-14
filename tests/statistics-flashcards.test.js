import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const root = new URL('../', import.meta.url);
const json = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const readLessons = async () => {
  const manifest = await json('content/statistics/course.json');
  return Promise.all(manifest.lectures.map((file) => json('content/statistics/' + file)));
};
const normalized = (text) =>
  text.normalize('NFKC').toLocaleLowerCase('ru').replace(/\s+/g, ' ').trim();

// Published positional identities: saved "known" keys refer to these original concepts.
const legacyTerms = {
  'statistics-intro': ['Статистические методы', 'Интерпретация', 'Прогноз'],
  'statistical-methods-practice': [
    'Описательная статистика',
    'Статистический вывод',
    'Группировка',
    'Частота',
  ],
  averages: [
    'Абсолютная величина',
    'Относительная величина',
    'Частота fᵢ',
    'Взвешенная средняя',
    'Средняя геометрическая',
  ],
  'variation-theory': [
    'Вариация',
    'Размах',
    'Дисперсия',
    'Стандартное отклонение',
    'Межгрупповая дисперсия',
    'Эмпирическое корреляционное отношение η',
  ],
  'variation-practice': ['Частота fᵢ', 'Середина интервала', 'Коэффициент вариации'],
  'variance-practice': [
    'Внутригрупповая дисперсия',
    'Межгрупповая дисперсия',
    'Корреляционное отношение η',
  ],
  'sampling-theory': [
    'Генеральная совокупность',
    'Выборочная доля w',
    'Стандартная ошибка',
    'Предельная ошибка',
    'Бесповторный отбор',
  ],
  'pair-regression': [
    'Поле корреляции',
    'Стохастическая связь',
    'Остаток',
    'Метод наименьших квадратов',
  ],
  'nonlinear-regression': [
    'Линеаризация',
    'Полиномиальная регрессия',
    'Степенная модель',
    'Эластичность',
  ],
  'multiple-regression': [
    'Множественная регрессия',
    'Остаток',
    'Мультиколлинеарность',
    'R²',
    'F-критерий',
    'Спецификация модели',
  ],
  'time-series': [
    'Уровень ряда',
    'Цепной показатель',
    'Базисный показатель',
    'Средняя хронологическая',
  ],
};

test('Statistics flashcards link to lesson sections, stay concise and keep published card identities', async () => {
  const lessons = await readLessons();
  for (const lesson of lessons) {
    const original = legacyTerms[lesson.id];
    assert.ok(original, lesson.id);
    assert.deepEqual(
      lesson.terms.slice(0, original.length).map((card) => card.term),
      original,
      `${lesson.id}: a saved known-card key now refers to a different concept`,
    );
    assert.ok(lesson.terms.length > original.length, `${lesson.id}: no added coverage`);
    const headings = new Set(lesson.sections.map((section) => section.heading));
    const covered = new Set();
    const fronts = new Set();
    const backs = new Set();
    for (const card of lesson.terms) {
      assert.equal(typeof card.term, 'string');
      assert.equal(typeof card.definition, 'string');
      assert.ok(card.term.trim() && card.definition.trim());
      assert.ok(headings.has(card.section), `${lesson.id}: missing source section`);
      covered.add(card.section);
      assert.ok(!fronts.has(normalized(card.term)), `${lesson.id}: duplicate term`);
      assert.ok(!backs.has(normalized(card.definition)), `${lesson.id}: duplicate answer`);
      fronts.add(normalized(card.term));
      backs.add(normalized(card.definition));
      assert.ok(card.term.length <= 100 && card.definition.length <= 400);
      assert.notEqual(normalized(card.term), normalized(card.definition));
      for (const text of [card.term, card.definition]) {
        assert.ok(!/\*\*|==|<\/?(?:strong|em|mark|script)>/.test(text), `${lesson.id}: raw markup`);
      }
    }
    assert.ok(covered.size >= 3, `${lesson.id}: cards only cover one part of the lesson`);
  }
});

test('Every updated statistics deck flips, filters, restarts and preserves known-card and course progress', async () => {
  const lessons = await readLessons();
  const dom = new JSDOM(await readFile(new URL('index.html', root), 'utf8'), {
    url: 'https://flashcards.test/',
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
  const originalKnown = Object.entries(legacyTerms).flatMap(([id, terms]) =>
    terms.map((_, index) => `${id}:${index}`),
  );
  const seed = {
    read: ['averages'],
    saved: ['sampling-theory'],
    attempts: [{ topic: 'all', score: 4, total: 5, date: '2026-12-01T10:00:00.000Z' }],
    known: originalKnown,
  };
  const osSeed = { read: ['os-basics'], saved: [], attempts: [], known: ['os-basics:0'] };
  localStorage.setItem('statistica-progress-v1', JSON.stringify(seed));
  localStorage.setItem('ggntu-os-progress-v1', JSON.stringify(osSeed));
  const expectedKnown = new Set(originalKnown);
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
  const displayed = () => document.querySelector('#flip-card > strong').textContent;
  const mainText = () => document.querySelector('main').textContent.replace(/\s+/g, ' ');
  const stored = () => JSON.parse(localStorage.getItem('statistica-progress-v1'));
  try {
    for (const lesson of lessons) {
      await nav('#flashcards/' + lesson.id);
      const oldCount = legacyTerms[lesson.id].length;
      assert.equal(document.querySelector('#flash-topic').value, lesson.id);
      assert.match(
        mainText(),
        new RegExp(`Знакомых карточек: ${oldCount} из ${lesson.terms.length}`),
      );
      for (const [index, card] of lesson.terms.entries()) {
        assert.equal(
          document.querySelector('.flash-meta strong').textContent,
          `${index + 1} / ${lesson.terms.length}`,
        );
        assert.equal(displayed(), card.term);
        assert.equal(document.querySelector('#flash-known'), null);
        click('#flip-card');
        assert.equal(displayed(), card.definition);
        click('#flip-card');
        assert.equal(displayed(), card.term);
        click('#flash-reveal');
        assert.equal(displayed(), card.definition);
        const key = `${lesson.id}:${index}`;
        if (index === oldCount - 1) {
          click('#flash-again');
          expectedKnown.delete(key);
        } else {
          click('#flash-known');
          expectedKnown.add(key);
        }
        assert.deepEqual(new Set(stored().known), expectedKnown);
        assert.equal(stored().known.length, expectedKnown.size, 'Known keys must not duplicate');
      }
      assert.match(mainText(), /Все карточки просмотрены/);
      assert.match(
        mainText(),
        new RegExp(`Отмечено знакомых: ${lesson.terms.length - 1} из ${lesson.terms.length}`),
      );
      const saved = stored();
      click('#flash-restart');
      assert.equal(displayed(), lesson.terms[0].term);
      assert.equal(document.querySelector('#flip-card').classList.contains('flipped'), false);
      assert.deepEqual(stored(), saved, 'Restarting must not reset known-card progress');
    }
    await nav('#flashcards');
    const total = lessons.reduce((count, lesson) => count + lesson.terms.length, 0);
    assert.equal(document.querySelector('.flash-meta strong').textContent, `1 / ${total}`);
    assert.equal(document.querySelector('#flash-topic').options.length, lessons.length + 1);
    assert.equal(displayed(), lessons[0].terms[0].term);
    const select = document.querySelector('#flash-topic');
    select.value = 'time-series';
    select.dispatchEvent(new window.Event('change'));
    assert.equal(location.hash, '#flashcards/time-series');
    await route();
    assert.equal(displayed(), lessons.find((lesson) => lesson.id === 'time-series').terms[0].term);
    await nav('#progress');
    assert.equal(
      document
        .querySelectorAll('.progress-stats article > strong')[2]
        .textContent.replace(/\s+/g, ' '),
      `${expectedKnown.size} / ${total}`,
    );
    await nav('#os/flashcards');
    assert.equal(document.querySelector('#flash-topic').value, 'all');
    assert.deepEqual(JSON.parse(localStorage.getItem('ggntu-os-progress-v1')), osSeed);
    assert.deepEqual(stored().read, seed.read);
    assert.deepEqual(stored().saved, seed.saved);
    assert.deepEqual(stored().attempts, seed.attempts);
    assert.deepEqual(new Set(stored().known), expectedKnown);
  } finally {
    stopQuiz();
    dom.window.close();
    Object.assign(globalThis, previous);
  }
});
