import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { COURSES } from '../src/core/courses.js';
import { parseRoute } from '../src/core/navigation.js';

const root = new URL('../', import.meta.url);
const json = async (url) => JSON.parse(await readFile(url, 'utf8'));

for (const [id, course] of Object.entries(COURSES)) {
  test(`${id}: manifest, lecture IDs, questions and source paths form a complete course`, async () => {
    const manifestUrl = new URL(course.manifest, root);
    const manifest = await json(manifestUrl);
    assert.ok(manifest.title && manifest.description);
    assert.equal(manifest.lectures.length, 11);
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
    assert.equal(manifest.sources.length, id === 'statistics' ? 23 : 0);
  });
}

test('Existing statistics URLs and namespaced OS routes retain their meaning', () => {
  assert.equal(parseRoute('#lecture/averages').courseId, 'statistics');
  assert.equal(parseRoute('#lecture/averages').id, 'averages');
  assert.equal(parseRoute('#os/lecture/os-memory').courseId, 'os');
  assert.equal(parseRoute('#os/lecture/os-memory').id, 'os-memory');
  assert.equal(parseRoute('#os/lectures?q=Linux').query.get('q'), 'Linux');
  assert.equal(parseRoute('#os').page, '');
});
