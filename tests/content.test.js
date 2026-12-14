import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { COURSES } from '../src/core/courses.js';
import { parseRoute } from '../src/core/navigation.js';
import {
  DEFAULT_CONTEXT,
  FACULTIES,
  STUDY_YEARS,
  subjectsFor,
  subjectHref,
  resolveAcademicContext,
} from '../src/core/academics.js';

const root = new URL('../', import.meta.url);
const json = async (url) => JSON.parse(await readFile(url, 'utf8'));

for (const [id, course] of Object.entries(COURSES)) {
  test(`${id}: manifest, lecture IDs, questions and source paths form a complete course`, async () => {
    const manifestUrl = new URL(course.manifest, root);
    const manifest = await json(manifestUrl);
    assert.ok(manifest.title && manifest.description);
    assert.equal(
      manifest.lectures.length,
      { statistics: 11, os: 11, mathematics: 8, mathematics2: 10, informatics: 5 }[id],
    );
    const ids = new Set();
    for (const reference of manifest.lectures) {
      const lecture = await json(new URL(reference, manifestUrl));
      assert.ok(!ids.has(lecture.id), `Duplicate lecture: ${lecture.id}`);
      ids.add(lecture.id);
      assert.ok(lecture.sections.length && lecture.terms.length && lecture.questions.length);
      for (const question of lecture.questions) {
        assert.equal(question.options.length, 4);
        assert.equal(new Set(question.options).size, 4);
        assert.ok(
          Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4,
        );
        assert.ok(question.explanation.length > 20);
      }
      for (const page of lecture.pages)
        assert.ok(manifest.sources.some((source) => source.page === page));
    }
    for (const source of manifest.sources) await access(new URL(source.file, root));
    for (const item of manifest.assessment || []) assert.ok(ids.has(item.lecture));
    assert.equal(
      manifest.sources.length,
      { statistics: 46, os: 0, mathematics: 14, mathematics2: 18, informatics: 6 }[id],
    );
  });
}

test('Existing statistics URLs and namespaced OS routes retain their meaning', () => {
  assert.equal(parseRoute('#lecture/averages').courseId, 'statistics');
  assert.equal(parseRoute('#lecture/averages').id, 'averages');
  assert.equal(parseRoute('#os/lecture/os-memory').courseId, 'os');
  assert.equal(parseRoute('#os/lecture/os-memory').id, 'os-memory');
  assert.equal(parseRoute('#os/lectures?q=Linux').query.get('q'), 'Linux');
  assert.equal(parseRoute('#os').page, '');
  assert.equal(parseRoute('#math').courseId, 'mathematics');
  assert.equal(parseRoute('#math').page, '');
  assert.equal(parseRoute('#math/lecture/math-matrices').id, 'math-matrices');
  assert.equal(parseRoute('#math/quiz/all').page, 'quiz');
  assert.equal(parseRoute('#math/lectures?q=вектор').query.get('q'), 'вектор');
  assert.equal(subjectHref('mathematics'), '#math');
  assert.equal(parseRoute('#math2').courseId, 'mathematics2');
  assert.equal(parseRoute('#math2').page, '');
  assert.equal(parseRoute('#math2/lecture/math2-ode-basics').id, 'math2-ode-basics');
  assert.equal(parseRoute('#math2/quiz/all').page, 'quiz');
  assert.equal(parseRoute('#math2/flashcards').page, 'flashcards');
  assert.equal(parseRoute('#math2/lectures?q=уравнения').query.get('q'), 'уравнения');
  assert.equal(subjectHref('mathematics2'), '#math2');
  assert.notEqual(COURSES.mathematics2.storage, COURSES.mathematics.storage);
  assert.equal(COURSES.mathematics2.teacher, 'Эсмира Докуевна');
});

test('Subjects are available only for their faculty and study year', () => {
  for (const context of [DEFAULT_CONTEXT, { facultyId: 'ipit', year: 1 }]) {
    assert.deepEqual(
      subjectsFor(context).map(([id]) => id),
      Object.entries(COURSES)
        .filter(
          ([, subject]) => subject.facultyId === context.facultyId && subject.year === context.year,
        )
        .map(([id]) => id),
    );
  }
  assert.ok(subjectsFor(DEFAULT_CONTEXT).some(([id]) => id === 'statistics'));
  assert.ok(subjectsFor(DEFAULT_CONTEXT).some(([id]) => id === 'os'));
  assert.ok(subjectsFor({ facultyId: 'ipit', year: 1 }).some(([id]) => id === 'mathematics'));
  assert.deepEqual(subjectsFor({ facultyId: 'energy', year: 2 }), []);
  assert.deepEqual(
    resolveAcademicContext(new URLSearchParams('faculty=unknown&year=99')),
    DEFAULT_CONTEXT,
  );
  for (const subject of Object.values(COURSES)) {
    assert.ok(Object.hasOwn(FACULTIES, subject.facultyId));
    assert.ok(STUDY_YEARS.includes(subject.year));
  }
});
