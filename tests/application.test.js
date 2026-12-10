import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

test('Both courses work after module extraction and keep progress isolated', async () => {
  const root = new URL('../', import.meta.url);
  const dom = new JSDOM(await readFile(new URL('index.html', root), 'utf8'), {
    url: 'https://exam.test/',
  });
  const window = dom.window;
  const document = window.document;
  window.scrollTo = () => {};
  window.HTMLElement.prototype.scrollIntoView = () => {};
  window.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  window.HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  Object.assign(globalThis, {
    window,
    document,
    location: window.location,
    localStorage: window.localStorage,
    matchMedia: () => ({ matches: true }),
  });
  let failOnce = true;
  const originalFetch = globalThis.fetch;
  const originalError = console.error;
  const errors = [];
  console.error = (...args) => errors.push(args);
  globalThis.fetch = async (url) => {
    const path = new URL(url).pathname.slice(1);
    if (path.endsWith('03-os-processes.json') && failOnce) {
      failOnce = false;
      throw new Error('test network failure');
    }
    return { ok: true, json: async () => JSON.parse(await readFile(new URL(path, root), 'utf8')) };
  };
  const seed = { read: ['averages'], saved: [], attempts: [], known: [] };
  localStorage.setItem('statistica-progress-v1', JSON.stringify(seed));
  const { route } = await import('../src/core/router.js');
  const { initializeInteractions } = await import('../src/core/events.js');
  const { stopQuiz } = await import('../src/pages/quizzes.js');
  initializeInteractions();
  const nav = async (hash) => {
    location.hash = hash;
    await route();
  };
  const click = (selector) => {
    assert.ok(document.querySelector(selector), selector);
    document.querySelector(selector).click();
  };
  const contains = (text) =>
    assert.ok(document.querySelector('main').textContent.replace(/\s+/g, ' ').includes(text), text);
  const scoped = () => {
    for (const link of document.querySelectorAll(
      'main a[href^="#"], header a[href^="#"], footer a[href^="#"]',
    )) {
      if (!link.closest('.course-menu')) assert.match(link.hash, /^#(?:os(?:\/|$)|section-)/);
    }
  };
  try {
    await nav('#');
    contains('Пойми статистику.');
    assert.equal(document.querySelector('.progress-dot').textContent.trim(), '1/11');
    assert.equal(document.querySelector('.hero-search'), null);
    assert.equal(document.querySelector('.study-strip'), null);
    const picker = document.querySelector('#course-picker');
    const menu = document.querySelector('#course-menu');
    click('#course-picker');
    assert.equal(picker.getAttribute('aria-expanded'), 'true');
    assert.equal(menu.hidden, false);
    picker.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    assert.equal(document.activeElement.getAttribute('href'), '#');
    document.activeElement.dispatchEvent(
      new window.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }),
    );
    assert.equal(document.activeElement.getAttribute('href'), '#os');
    document.activeElement.dispatchEvent(
      new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    assert.equal(menu.hidden, true);
    assert.equal(document.activeElement, picker);
    click('#course-picker');
    document
      .querySelector('main')
      .dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true }));
    assert.equal(menu.hidden, true);
    click('#course-picker');
    click('.course-option[href="#os"]');
    await new Promise((resolve) => window.setTimeout(resolve, 0));
    assert.equal(location.hash, '#os');
    assert.equal(menu.hidden, true);
    await nav('#os');
    contains('Не удалось загрузить материалы');
    await route();
    contains('Разберись в ОС.');
    assert.equal(
      document
        .querySelector('.study-picker-course .course-option[aria-current]')
        .getAttribute('href'),
      '#os',
    );
    assert.equal(document.querySelector('#course-picker').getAttribute('aria-expanded'), 'false');
    scoped();
    assert.equal(errors.length, 1, 'Only the deliberately failed request should produce an error');
    assert.equal(document.querySelector('.progress-dot').textContent.trim(), '0/11');
    const manifest = JSON.parse(
      await readFile(new URL('content/operating-systems/course.json', root), 'utf8'),
    );
    for (const file of manifest.lectures) {
      const lecture = JSON.parse(
        await readFile(new URL('content/operating-systems/' + file, root), 'utf8'),
      );
      await nav('#os/lecture/' + lecture.id);
      contains(lecture.title);
      scoped();
      assert.equal(
        document.querySelectorAll('.article-section[id]').length,
        lecture.sections.length,
      );
    }
    await nav('#os/lectures');
    assert.equal(document.querySelectorAll('.lesson-card').length, 11);
    document.querySelector('#catalog-search').value = 'Bash';
    document.querySelector('#catalog-search').dispatchEvent(new window.Event('input'));
    assert.ok(document.querySelectorAll('.lesson-card').length >= 1);
    await nav('#os/lecture/os-basics');
    click('#mark-read');
    await nav('#os/flashcards');
    click('#flash-reveal');
    click('#flash-known');
    await nav('#os/quiz/all');
    for (let i = 0; i < 5; i++) {
      click('[data-answer="0"]');
      click('#quiz-next');
      assert.ok(document.querySelector('.answer-feedback'));
      click('#quiz-next');
    }
    contains('Разбор ответов');
    scoped();
    click('.result-actions a');
    assert.ok(document.querySelector('#quiz-next'));
    await nav('#os/exam');
    assert.ok(document.querySelector('#exam-timer'));
    assert.equal(document.querySelector('#footer').hidden, true);
    await nav('#os/practice');
    assert.equal(document.querySelectorAll('.assessment-item').length, 30);
    click('[data-reviewed="1"]');
    scoped();
    await nav('#os/scheduling');
    assert.equal(document.querySelectorAll('.gantt-segment').length, 3);
    document.querySelector('#schedule-algorithm').value = 'srtf';
    document.querySelector('#schedule-algorithm').dispatchEvent(new window.Event('change'));
    assert.equal(document.querySelectorAll('.gantt-segment').length, 5);
    scoped();
    await nav('#os/sources');
    assert.equal(document.querySelectorAll('.course-source-list article').length, 11);
    await nav('#os/progress');
    contains('Твоя подготовка в цифрах');
    const progress = JSON.parse(localStorage.getItem('ggntu-os-progress-v1'));
    assert.deepEqual(progress.read, ['os-basics']);
    assert.equal(progress.known.length, 1);
    assert.equal(progress.attempts.length, 1);
    await nav('#lecture/averages');
    contains('Относительные и средние величины');
    await nav('#sources');
    assert.equal(document.querySelectorAll('.source-card').length, 23);
    assert.match(
      document.querySelector('.source-card img').getAttribute('src'),
      /^assets\/notes\/statistics\//,
    );
    click('[data-source="1"]');
    assert.equal(document.querySelector('dialog').open, true);
    click('#source-next');
    assert.match(document.querySelector('#source-title').textContent, /2 из 23/);
    await nav('#');
    assert.deepEqual(JSON.parse(localStorage.getItem('statistica-progress-v1')), seed);
    await nav('#os/practice');
    assert.ok(document.querySelector('[data-reviewed="1"]').checked);
    assert.equal(errors.length, 1);
    const storedProgress = localStorage.getItem('ggntu-os-progress-v1');
    await nav('#program?faculty=ipit&year=1');
    contains('Материалы пока не добавлены');
    assert.equal(document.querySelectorAll('.study-picker-course .course-option').length, 0);
    assert.equal(document.querySelector('.desktop-nav'), null);
    click('#faculty-picker');
    click('.study-picker-faculty a[href*="faculty=energy"]');
    await new Promise((resolve) => window.setTimeout(resolve, 0));
    await route();
    contains('Энергетика');
    contains('Материалы пока не добавлены');
    assert.equal(
      document.querySelector('.study-picker-course .course-trigger-name').textContent.trim(),
      'Пока нет предметов',
    );
    await nav('#program?faculty=ipit&year=2');
    contains('Выбери предмет');
    assert.equal(document.querySelectorAll('.program-subject').length, 2);
    assert.equal(document.querySelectorAll('.study-picker-course .course-option').length, 2);
    await nav('#os/lecture/os-memory');
    contains('Управление памятью');
    assert.equal(
      document.querySelector('.study-picker-faculty .course-trigger-name').textContent.trim(),
      'ИПИТ',
    );
    assert.equal(
      document.querySelector('.study-picker-year .course-trigger-name').textContent.trim(),
      '2 курс',
    );
    assert.equal(localStorage.getItem('ggntu-os-progress-v1'), storedProgress);
    assert.deepEqual(JSON.parse(localStorage.getItem('statistica-progress-v1')), seed);
  } finally {
    stopQuiz();
    dom.window.close();
    globalThis.fetch = originalFetch;
    console.error = originalError;
  }
});
