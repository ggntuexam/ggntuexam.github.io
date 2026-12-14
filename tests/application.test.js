import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { subjectsFor } from '../src/core/academics.js';

test('All courses work and keep progress isolated by faculty, year and subject', async () => {
  const root = new URL('../', import.meta.url);
  const dom = new JSDOM(await readFile(new URL('index.html', root), 'utf8'), {
    url: 'https://exam.test/',
  });
  const window = dom.window;
  const document = window.document;
  window.scrollTo = () => {};
  window.HTMLElement.prototype.scrollIntoView = () => {};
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
  const noSourceUI = () => {
    assert.equal(
      document.querySelector(
        '.source-section, .source-thumbnails, .note-sources, .source-card, .course-source-list, [data-source], #source-dialog',
      ),
      null,
      'Original notes and source controls must not be published',
    );
    for (const link of document.querySelectorAll('a[href]')) {
      assert.equal(
        /^#(?:[^/]+\/)?sources(?:[/?]|$)/.test(link.getAttribute('href')),
        false,
        'Removed source pages must not remain in navigation',
      );
    }
  };
  const nav = async (hash) => {
    location.hash = hash;
    await route();
    noSourceUI();
  };
  const click = (selector) => {
    assert.ok(document.querySelector(selector), selector);
    document.querySelector(selector).click();
  };
  const contains = (text) =>
    assert.ok(document.querySelector('main').textContent.replace(/\s+/g, ' ').includes(text), text);
  const scoped = (prefix = 'os') => {
    for (const link of document.querySelectorAll(
      'main a[href^="#"], header a[href^="#"], footer a[href^="#"]',
    )) {
      if (!link.closest('.course-menu'))
        assert.match(link.hash, new RegExp(`^#(?:${prefix}(?:/|$)|section-)`));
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
      assert.ok(document.querySelector('.study-article'));
      assert.ok(document.querySelector('.article-section[id] strong'));
      assert.ok(document.querySelector('.article-section[id] em'));
      assert.ok(document.querySelector('.article-section[id] mark'));
      assert.equal(document.querySelector('.terms-list, .source-note'), null);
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
    await nav('#os/progress');
    contains('Твоя подготовка в цифрах');
    const progress = JSON.parse(localStorage.getItem('ggntu-os-progress-v1'));
    assert.deepEqual(progress.read, ['os-basics']);
    assert.equal(progress.known.length, 1);
    assert.equal(progress.attempts.length, 1);
    const statisticsManifest = JSON.parse(
      await readFile(new URL('content/statistics/course.json', root), 'utf8'),
    );
    for (const file of statisticsManifest.lectures) {
      const lesson = JSON.parse(
        await readFile(new URL('content/statistics/' + file, root), 'utf8'),
      );
      await nav('#lecture/' + lesson.id);
      contains(lesson.title);
      assert.ok(document.querySelector('.study-article'));
      assert.ok(document.querySelector('.article-section[id] strong'));
      assert.equal(
        document.querySelectorAll('.article-section[id]').length,
        lesson.sections.length,
      );
      const lessonText = [...document.querySelectorAll('.article-section[id]')]
        .map((section) => section.textContent)
        .join(' ');
      assert.equal(/Конспект [12]:|\*\*|==/.test(lessonText), false);
    }
    await nav('#lecture/averages');
    contains('Абсолютные, относительные и средние величины');
    assert.equal(document.querySelector('.terms-list'), null);
    assert.equal(document.querySelector('.source-note'), null);
    assert.ok(document.querySelector('.note-table'));
    await nav('#lecture/variance-practice');
    contains('η²');
    contains('46,88');
    assert.ok(document.querySelector('.note-table'));
    assert.equal(
      document.querySelector('.lecture-article').textContent.includes('пересчитаны'),
      false,
    );
    await nav('#');
    assert.deepEqual(JSON.parse(localStorage.getItem('statistica-progress-v1')), seed);
    await nav('#os/practice');
    assert.ok(document.querySelector('[data-reviewed="1"]').checked);
    assert.equal(errors.length, 1);
    const storedProgress = localStorage.getItem('ggntu-os-progress-v1');
    await nav('#program?faculty=ipit&year=1');
    contains('Выбери предмет');
    contains('Математика');
    assert.equal(
      document.querySelectorAll('.program-subject').length,
      subjectsFor({ facultyId: 'ipit', year: 1 }).length,
    );
    assert.ok(document.querySelector('.program-subject[href="#math"]'));
    assert.ok(document.querySelector('.program-subject[href="#informatics"]'));
    assert.equal(
      document.querySelectorAll('.study-picker-course .course-option').length,
      subjectsFor({ facultyId: 'ipit', year: 1 }).length,
    );
    assert.equal(document.querySelector('.desktop-nav'), null);
    await nav('#math');
    contains('Пойми математику.');
    contains('Эсмиры Докуевны');
    assert.equal(
      document.querySelector('.study-picker-year .course-trigger-name').textContent.trim(),
      '1 курс',
    );
    scoped('math');
    const mathematicsManifest = JSON.parse(
      await readFile(new URL('content/mathematics/course.json', root), 'utf8'),
    );
    let firstMathLecture;
    for (const file of mathematicsManifest.lectures) {
      const lesson = JSON.parse(
        await readFile(new URL('content/mathematics/' + file, root), 'utf8'),
      );
      firstMathLecture ||= lesson;
      await nav('#math/lecture/' + lesson.id);
      contains(lesson.title);
      scoped('math');
      assert.ok(document.querySelector('.study-article'));
      assert.ok(document.querySelector('.article-section[id] strong'));
      assert.equal(
        document.querySelectorAll('.article-section[id]').length,
        lesson.sections.length,
      );
      assert.equal(document.querySelector('.terms-list, .source-note'), null);
    }
    await nav('#math/lecture/' + firstMathLecture.id);
    click('#mark-read');
    await nav('#math/flashcards');
    click('#flash-reveal');
    click('#flash-known');
    await nav('#math/quiz/all');
    for (let i = 0; i < 5; i++) {
      click('[data-answer="0"]');
      click('#quiz-next');
      assert.ok(document.querySelector('.answer-feedback'));
      click('#quiz-next');
    }
    contains('Разбор ответов');
    scoped('math');
    await nav('#math/exam');
    assert.ok(document.querySelector('#exam-timer'));
    await nav('#math/lectures');
    assert.equal(document.querySelectorAll('.lesson-card').length, 8);
    await nav('#math/progress');
    contains('Твоя подготовка в цифрах');
    const mathematicsProgress = JSON.parse(localStorage.getItem('ggntu-math-progress-v1'));
    assert.deepEqual(mathematicsProgress.read, [firstMathLecture.id]);
    assert.equal(mathematicsProgress.known.length, 1);
    assert.equal(mathematicsProgress.attempts.length, 1);
    assert.equal(localStorage.getItem('ggntu-os-progress-v1'), storedProgress);
    assert.deepEqual(JSON.parse(localStorage.getItem('statistica-progress-v1')), seed);
    const storedMathematicsProgress = localStorage.getItem('ggntu-math-progress-v1');
    await nav('#program?faculty=ipit&year=2');
    assert.ok(document.querySelector('.program-subject[href="#math2"]'));
    assert.equal(document.querySelector('.program-subject[href="#math"]'), null);
    await nav('#math2');
    contains('Пойми математику.');
    contains('Эсмиры Докуевны');
    assert.equal(
      document.querySelector('.study-picker-year .course-trigger-name').textContent.trim(),
      '2 курс',
    );
    scoped('math2');
    const secondYearMathManifest = JSON.parse(
      await readFile(new URL('content/mathematics-2/course.json', root), 'utf8'),
    );
    let firstSecondYearMathLecture;
    for (const file of secondYearMathManifest.lectures) {
      const lesson = JSON.parse(
        await readFile(new URL('content/mathematics-2/' + file, root), 'utf8'),
      );
      firstSecondYearMathLecture ||= lesson;
      await nav('#math2/lecture/' + lesson.id);
      contains(lesson.title);
      scoped('math2');
      assert.ok(document.querySelector('.study-article'));
      assert.ok(document.querySelector('.article-section[id] strong'));
      assert.equal(
        document.querySelectorAll('.article-section[id]').length,
        lesson.sections.length,
      );
      assert.equal(document.querySelector('.terms-list, .source-note'), null);
    }
    await nav('#math2/lecture/' + firstSecondYearMathLecture.id);
    click('#mark-read');
    click('[data-save="' + firstSecondYearMathLecture.id + '"]');
    await nav('#math2/flashcards/' + firstSecondYearMathLecture.id);
    contains(firstSecondYearMathLecture.terms[0].term);
    click('#flash-reveal');
    contains(firstSecondYearMathLecture.terms[0].definition);
    click('#flash-known');
    await nav('#math2/quiz/' + firstSecondYearMathLecture.id);
    for (let i = 0; i < 5; i++) {
      click('[data-answer="0"]');
      click('#quiz-next');
      assert.ok(document.querySelector('.answer-feedback'));
      click('#quiz-next');
    }
    contains('Разбор ответов');
    scoped('math2');
    await nav('#math2/exam');
    assert.ok(document.querySelector('#exam-timer'));
    await nav('#math2/lectures');
    assert.equal(
      document.querySelectorAll('.lesson-card').length,
      secondYearMathManifest.lectures.length,
    );
    document.querySelector('#catalog-search').value = firstSecondYearMathLecture.title;
    document.querySelector('#catalog-search').dispatchEvent(new window.Event('input'));
    assert.equal(document.querySelectorAll('.lesson-card').length, 1);
    await nav('#math2/progress');
    contains('Твоя подготовка в цифрах');
    const secondYearMathProgress = JSON.parse(localStorage.getItem('ggntu-math2-progress-v1'));
    assert.deepEqual(secondYearMathProgress.read, [firstSecondYearMathLecture.id]);
    assert.deepEqual(secondYearMathProgress.saved, [firstSecondYearMathLecture.id]);
    assert.equal(secondYearMathProgress.known.length, 1);
    assert.equal(secondYearMathProgress.attempts.length, 1);
    assert.equal(localStorage.getItem('ggntu-math-progress-v1'), storedMathematicsProgress);
    assert.equal(localStorage.getItem('ggntu-os-progress-v1'), storedProgress);
    assert.deepEqual(JSON.parse(localStorage.getItem('statistica-progress-v1')), seed);
    for (const hash of [
      '#sources',
      '#os/sources',
      '#math/sources',
      '#math2/sources',
      '#informatics/sources',
    ]) {
      await nav(hash);
      assert.equal(location.hash, hash, 'Removed source routes should not redirect');
      contains('Кажется, эта тема потерялась');
    }
    assert.equal(errors.length, 1, 'Removed source routes should render the normal not-found page');
    assert.equal(errors.length, 1, 'Second-year mathematics should render without new errors');
    await nav('#program?faculty=ipit&year=1');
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
    assert.equal(
      document.querySelectorAll('.program-subject').length,
      subjectsFor({ facultyId: 'ipit', year: 2 }).length,
    );
    assert.equal(
      document.querySelectorAll('.study-picker-course .course-option').length,
      subjectsFor({ facultyId: 'ipit', year: 2 }).length,
    );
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
