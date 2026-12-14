import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { COURSES } from '../src/core/courses.js';
import { subjectsFor } from '../src/core/academics.js';
import { parseRoute } from '../src/core/navigation.js';

const root = new URL('../', import.meta.url);
const json = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));

test('Informatics connects every original page, flashcard and quiz to its study notes', async () => {
  const manifest = await json(COURSES.informatics.manifest);
  assert.equal(COURSES.informatics.teacher, 'Хава Сейтхамзатовна');
  assert.ok(subjectsFor({ facultyId: 'ipit', year: 1 }).some(([id]) => id === 'informatics'));
  assert.ok(!subjectsFor({ facultyId: 'ipit', year: 2 }).some(([id]) => id === 'informatics'));
  assert.equal(parseRoute('#informatics/lecture/info-intro').courseId, 'informatics');
  assert.equal(parseRoute('#informatics/lecture/info-intro').id, 'info-intro');
  assert.equal(manifest.lectures.length, 5);
  assert.equal(manifest.transcripts[0].pages, 6);
  assert.equal(manifest.transcripts[0].file, 'sources/informatics/set-1.md');
  assert.equal(Object.hasOwn(manifest, 'originalDocument'), false);
  await access(new URL(manifest.transcripts[0].file, root));
  assert.deepEqual(
    manifest.sources.map((s) => s.localPage),
    [1, 2, 3, 4, 5, 6],
  );
  assert.equal(new Set(manifest.sources.map((s) => s.sourceId)).size, 6);
  const used = new Set();
  for (const reference of manifest.lectures) {
    const lesson = await json(`content/informatics/${reference}`);
    assert.equal(lesson.edition, 'study');
    assert.equal(lesson.transcription, true);
    assert.ok(COURSES.informatics.categories.includes(lesson.category));
    const headings = lesson.sections.map((s) => s.heading);
    assert.equal(new Set(headings).size, headings.length);
    for (const section of lesson.sections) {
      assert.ok(section.blocks.length, `${lesson.id}: empty section`);
      if (!section.sources.length) assert.equal(section.origin, 'editorial');
      for (const page of section.sources) {
        assert.ok(lesson.pages.includes(page), `${lesson.id}: section outside originals`);
      }
    }
    for (const page of lesson.pages) {
      assert.ok(manifest.sources.some((s) => s.page === page));
      used.add(page);
    }
    assert.ok(lesson.terms.length && lesson.questions.length >= 5);
    for (const item of [...lesson.terms, ...lesson.questions]) {
      assert.ok(headings.includes(item.section), `${lesson.id}: unknown learning section`);
    }
    assert.equal(new Set(lesson.terms.map((t) => t.term)).size, lesson.terms.length);
    assert.equal(new Set(lesson.questions.map((q) => q.prompt)).size, lesson.questions.length);
    for (const question of lesson.questions) {
      assert.equal(question.options.length, 4);
      assert.equal(new Set(question.options).size, 4);
      assert.ok(
        Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4,
      );
      assert.ok(question.explanation.length > 20);
    }
  }
  assert.deepEqual([...used].sort(), [1, 2, 3, 4, 5, 6]);
  for (const source of manifest.sources) await access(new URL(source.file, root));
});

test('Informatics study, cards, quizzes and progress work independently without source UI', async () => {
  const dom = new JSDOM(await readFile(new URL('index.html', root), 'utf8'), {
    url: 'https://exam.test/',
  });
  const { window } = dom;
  const { document } = window;
  window.scrollTo = () => {};
  window.HTMLElement.prototype.scrollIntoView = () => {};
  Object.assign(globalThis, {
    window,
    document,
    location: window.location,
    localStorage: window.localStorage,
    matchMedia: () => ({ matches: true }),
  });
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => ({
    ok: true,
    json: () => json(new URL(url).pathname.slice(1)),
  });
  const seed = JSON.stringify({ read: ['averages'], saved: [], attempts: [], known: [] });
  localStorage.setItem('statistica-progress-v1', seed);
  const { route } = await import('../src/core/router.js');
  const { initializeInteractions } = await import('../src/core/events.js');
  const { stopQuiz } = await import('../src/pages/quizzes.js');
  initializeInteractions();
  const nav = async (hash) => {
    location.hash = hash;
    await route();
    assert.equal(
      document.querySelector(
        '.source-section, .source-thumbnails, .note-sources, [data-source], #source-dialog',
      ),
      null,
    );
    for (const link of document.querySelectorAll('a[href]')) {
      assert.equal(/^#(?:[^/]+\/)?sources(?:[/?]|$)/.test(link.getAttribute('href')), false);
    }
  };
  const click = (selector) => {
    const node = document.querySelector(selector);
    assert.ok(node, selector);
    node.click();
  };
  try {
    await nav('#program?faculty=ipit&year=1');
    assert.ok(document.querySelector('.program-subject[href="#informatics"]'));
    await nav('#informatics');
    assert.match(document.querySelector('main').textContent, /Хавы Сейтхамзатовны/);
    assert.equal(document.querySelector('.progress-dot').textContent.trim(), '0/5');
    assert.equal(
      document.querySelector('.study-picker-year .course-trigger-name').textContent.trim(),
      '1 курс',
    );
    const manifest = await json('content/informatics/course.json');
    for (const reference of manifest.lectures) {
      const lesson = await json(`content/informatics/${reference}`);
      await nav(`#informatics/lecture/${lesson.id}`);
      assert.equal(document.querySelector('.lecture-article h1').textContent, lesson.title);
      assert.ok(document.querySelector('.study-article strong'));
      assert.equal(
        document.querySelectorAll('.article-section[id]').length,
        lesson.sections.length,
      );
      assert.equal(document.querySelector('.terms-list, .source-note'), null);
      for (const link of document.querySelectorAll('main a[href^="#"]')) {
        assert.match(link.hash, /^#(?:informatics(?:\/|$)|section-)/);
      }
    }
    await nav('#informatics/lecture/info-intro');
    click('#mark-read');
    click('[data-save="info-intro"]');
    await nav('#informatics/flashcards/info-intro');
    click('#flash-reveal');
    assert.equal(
      document.querySelector('#flip-card').getAttribute('aria-label'),
      'Показать термин',
    );
    click('#flash-known');
    await nav('#informatics/quiz/info-number-systems');
    for (let i = 0; i < 5; i++) {
      click('[data-answer="0"]');
      click('#quiz-next');
      assert.ok(document.querySelector('.answer-feedback p').textContent.length > 20);
      click('#quiz-next');
    }
    assert.match(document.querySelector('main').textContent, /Разбор ответов/);
    await nav('#informatics/exam');
    assert.ok(document.querySelector('#exam-timer'));
    assert.match(document.querySelector('.question-kicker').textContent, /из 20/);
    await nav('#informatics/sources');
    assert.equal(location.hash, '#informatics/sources');
    assert.match(document.querySelector('main').textContent, /Кажется, эта тема потерялась/);
    await nav('#informatics/progress');
    assert.match(document.querySelector('main').textContent, /Твоя подготовка в цифрах/);
    const progress = JSON.parse(localStorage.getItem('ggntu-informatics-progress-v1'));
    assert.deepEqual(progress.read, ['info-intro']);
    assert.deepEqual(progress.saved, ['info-intro']);
    assert.equal(progress.known.length, 1);
    assert.equal(progress.attempts.length, 1);
    assert.equal(localStorage.getItem('statistica-progress-v1'), seed);
  } finally {
    stopQuiz();
    window.close();
    globalThis.fetch = originalFetch;
  }
});
