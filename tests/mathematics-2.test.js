import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { noteBlock } from '../src/components/note-content.js';
import { COURSES } from '../src/core/courses.js';

const root = new URL('../', import.meta.url);
const json = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const load = async () => {
  const manifest = await json('content/mathematics-2/course.json');
  const lessons = await Promise.all(
    manifest.lectures.map((file) => json('content/mathematics-2/' + file)),
  );
  return { manifest, lessons };
};
const normalized = (text) => text.normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();
const markup = /\*\*|==|<\/?(?:strong|em|mark|script)>/;

function inline(value) {
  if (Array.isArray(value)) {
    assert.ok(value.length, 'Empty rich text');
    for (const fragment of value) {
      assert.ok(['text', 'strong', 'em', 'mark'].includes(fragment.type));
      assert.equal(typeof fragment.text, 'string');
      assert.equal(markup.test(fragment.text), false, 'Literal markup in rich text');
    }
  } else {
    assert.equal(typeof value, 'string');
    assert.ok(value.trim());
    assert.equal(markup.test(value), false, 'Literal markup in text');
  }
}

async function blockContent(block, section, label) {
  assert.ok(
    [
      'paragraph',
      'heading',
      'formula',
      'list',
      'table',
      'figure',
      'note',
      'callout',
      'code',
    ].includes(block.type),
    `${label}: unsupported block ${block.type}`,
  );
  if (block.origin) assert.equal(block.origin, 'editorial', label);
  for (const page of block.sources || [])
    assert.ok(section.sources.includes(page), `${label}: block source outside section`);
  if (['paragraph', 'heading', 'note'].includes(block.type)) inline(block.content ?? block.text);
  if (['formula', 'code'].includes(block.type)) {
    assert.equal(typeof block.text, 'string', label);
    assert.ok(block.text.trim(), label);
    const dom = new JSDOM(noteBlock(block));
    assert.equal(
      dom.window.document.querySelector(block.type === 'formula' ? '.formula-box > div' : 'code')
        .textContent,
      block.text,
      `${label}: mathematical text changed during rendering`,
    );
    dom.window.close();
  }
  if (block.type === 'list') {
    assert.ok(block.items.length, label);
    for (const item of block.items) inline(item);
  }
  if (block.type === 'table') {
    assert.ok(block.columns.length && block.rows.length, label);
    for (const column of block.columns) inline(column);
    for (const row of block.rows) {
      assert.equal(row.length, block.columns.length, `${label}: incomplete table row`);
      for (const cell of row) inline(cell);
    }
  }
  if (block.type === 'figure') {
    assert.ok(block.alt?.trim(), label);
    await access(new URL(block.file, root));
  }
  if (block.type === 'callout') {
    assert.ok(['definition', 'key', 'example', 'warning'].includes(block.kind), label);
    assert.ok(block.title?.trim(), label);
    if (block.blocks?.length) {
      for (const child of block.blocks) await blockContent(child, section, label);
    } else inline(block.content ?? block.text);
  }
}

test('Second-year mathematics covers all 18 originals with valid section provenance and renderable study content', async () => {
  const { manifest, lessons } = await load();
  assert.equal(lessons.length, 10);
  const expectedPages = Array.from({ length: 18 }, (_, index) => index + 1);
  assert.deepEqual(
    manifest.sources.map((source) => source.page),
    expectedPages,
  );
  assert.equal(new Set(manifest.sources.map((source) => source.sourceId)).size, 18);
  const usedPages = new Set();
  const sectionPages = new Set();
  for (const source of manifest.sources) {
    assert.equal(source.localPage, source.page);
    assert.equal(source.setLabel, 'Конспект 1');
    assert.match(source.original, /Matematika_Konspekt_18\.pdf/);
    assert.equal(source.file, 'sources/mathematics-2/set-1.md');
    assert.equal(source.anchor, source.sourceId.toLowerCase());
    await access(new URL(source.file, root));
  }
  assert.equal(new Set(lessons.map((lesson) => lesson.id)).size, 10);
  for (const lesson of lessons) {
    assert.equal(lesson.edition, 'study', lesson.id);
    assert.equal(lesson.transcription, true, lesson.id);
    assert.ok(COURSES.mathematics2.categories.includes(lesson.category), lesson.id);
    assert.equal(new Set(lesson.pages).size, lesson.pages.length);
    for (const page of lesson.pages) {
      assert.ok(expectedPages.includes(page), `${lesson.id}: unknown original`);
      usedPages.add(page);
    }
    const headings = new Set();
    for (const section of lesson.sections) {
      assert.ok(section.heading?.trim() && !headings.has(section.heading), lesson.id);
      headings.add(section.heading);
      assert.ok(Array.isArray(section.sources), lesson.id);
      if (!section.sources.length) assert.equal(section.origin, 'editorial', lesson.id);
      assert.equal(new Set(section.sources).size, section.sources.length);
      for (const page of section.sources) {
        assert.ok(
          lesson.pages.includes(page),
          `${lesson.id}: section source absent from originals`,
        );
        sectionPages.add(page);
      }
      assert.ok(section.blocks.length, `${lesson.id}: empty section`);
      for (const block of section.blocks) await blockContent(block, section, lesson.id);
    }
    const dom = new JSDOM(
      lesson.sections
        .flatMap((section) => section.blocks)
        .map(noteBlock)
        .join(''),
    );
    assert.ok(dom.window.document.querySelector('strong'), `${lesson.id}: no semantic emphasis`);
    assert.equal(dom.window.document.querySelector('script,[onclick],[onerror]'), null);
    dom.window.close();
  }
  assert.deepEqual(
    [...usedPages].sort((a, b) => a - b),
    expectedPages,
  );
  assert.deepEqual(
    [...sectionPages].sort((a, b) => a - b),
    expectedPages,
  );
});

test('Mathematics cards and full topic quizzes link to exact taught sections and use plain unambiguous options', async () => {
  const { lessons } = await load();
  const prompts = new Set();
  const positions = new Set();
  let questionCount = 0;
  for (const lesson of lessons) {
    const headings = new Set(lesson.sections.map((section) => section.heading));
    const terms = new Set();
    assert.ok(lesson.terms.length, lesson.id);
    for (const card of lesson.terms) {
      assert.ok(headings.has(card.section), `${lesson.id}: card has no matching section`);
      assert.ok(card.term?.trim() && card.definition?.trim(), lesson.id);
      assert.ok(!terms.has(normalized(card.term)), `${lesson.id}: duplicate card`);
      terms.add(normalized(card.term));
      assert.equal(markup.test(card.term + card.definition), false, `${lesson.id}: card markup`);
    }
    assert.ok(lesson.questions.length >= 5, `${lesson.id}: incomplete five-question topic quiz`);
    for (const question of lesson.questions) {
      assert.ok(headings.has(question.section), `${lesson.id}: question has no matching section`);
      assert.ok(question.prompt?.trim(), lesson.id);
      assert.ok(!prompts.has(normalized(question.prompt)), `${lesson.id}: duplicate question`);
      prompts.add(normalized(question.prompt));
      assert.equal(question.options.length, 4, lesson.id);
      assert.equal(new Set(question.options.map(normalized)).size, 4, lesson.id);
      assert.ok(
        Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4,
        lesson.id,
      );
      positions.add(question.correct);
      assert.ok(question.explanation?.trim().length > 20, lesson.id);
      for (const text of [question.prompt, question.explanation, ...question.options]) {
        assert.equal(typeof text, 'string', lesson.id);
        assert.ok(text.trim(), lesson.id);
        assert.equal(markup.test(text), false, `${lesson.id}: quiz markup`);
      }
      questionCount++;
    }
  }
  assert.ok(questionCount >= 20, 'The course must support a full twenty-question exam');
  assert.equal(positions.size, 4);
});

// Numerical differentiation checks the mathematical meaning of actual answer options,
// rather than requiring particular explanatory wording or duplicating a saved result.
const derivative = (f, x) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
const secondDerivative = (f, x) => (f(x + 1e-4) - 2 * f(x) + f(x - 1e-4)) / 1e-8;
function uniqueSolution(question, evaluators, residual, points, tolerance = 1e-5) {
  const valid = question.options.map((option) => {
    assert.ok(evaluators[option], `Unreviewed mathematical option: ${option}`);
    return points.every((x) => Math.abs(residual(evaluators[option], x)) < tolerance);
  });
  assert.equal(valid.filter(Boolean).length, 1, `${question.prompt}: ambiguous options`);
  assert.equal(valid[question.correct], true, `${question.prompt}: incorrect answer key`);
}

test('Selected ODE and integral quiz answers satisfy the equations independently and uniquely', async () => {
  const [basics, integrals] = await Promise.all([
    json('content/mathematics-2/lectures/01-ode-basics.json'),
    json('content/mathematics-2/lectures/03-integrals.json'),
  ]);
  uniqueSolution(
    basics.questions.find((question) => question.prompt === 'Какая функция решает y″ = sin x?'),
    {
      'y = sin x': Math.sin,
      'y = cos x': Math.cos,
      'y = −sin x + 3x + 2': (x) => -Math.sin(x) + 3 * x + 2,
      'y = x sin x': (x) => x * Math.sin(x),
    },
    (f, x) => secondDerivative(f, x) - Math.sin(x),
    [-1.4, -0.5, 0.8, 1.7],
  );
  uniqueSolution(
    integrals.questions.find((question) => question.prompt === 'Каков интеграл ∫ dx/(5 + x²)?'),
    {
      '(1/√5) arctan(x/√5) + C': (x) => Math.atan(x / Math.sqrt(5)) / Math.sqrt(5),
      'arctan(x/5) + C': (x) => Math.atan(x / 5),
      '(1/5) ln(5 + x²) + C': (x) => Math.log(5 + x * x) / 5,
      '√5 arctan(x/√5) + C': (x) => Math.sqrt(5) * Math.atan(x / Math.sqrt(5)),
    },
    (f, x) => derivative(f, x) - 1 / (5 + x * x),
    [-2, -0.4, 0.5, 3],
  );
  uniqueSolution(
    integrals.questions.find((question) => question.prompt.startsWith('Чему равен ∫ −2/(3x⁷)')),
    {
      '−1/(9x⁶) + C': (x) => -1 / (9 * x ** 6),
      '−2/(21x⁶) + C': (x) => -2 / (21 * x ** 6),
      '1/(3x⁶) + C': (x) => 1 / (3 * x ** 6),
      '1/(9x⁶) + C': (x) => 1 / (9 * x ** 6),
    },
    (f, x) => derivative(f, x) + 2 / (3 * x ** 7),
    [0.8, 1.2, 1.7, 2.4],
  );
  uniqueSolution(
    integrals.questions.find(
      (question) => question.prompt === 'Чему равен ∫ [√x − 2/(5∛(x²))] dx при x > 0?',
    ),
    {
      '(2/3)x³ᐟ² − (6/5)∛x + C': (x) => (2 / 3) * x ** 1.5 - (6 / 5) * Math.cbrt(x),
      '(2/3)x³ᐟ² − (2/15)∛x + C': (x) => (2 / 3) * x ** 1.5 - (2 / 15) * Math.cbrt(x),
      '2√x − (6/5)∛x + C': (x) => 2 * Math.sqrt(x) - (6 / 5) * Math.cbrt(x),
      '(2/3)x³ᐟ² + (6/5)∛x + C': (x) => (2 / 3) * x ** 1.5 + (6 / 5) * Math.cbrt(x),
    },
    (f, x) => derivative(f, x) - (Math.sqrt(x) - 2 / (5 * Math.cbrt(x * x))),
    [0.5, 1.3, 2.2, 4],
  );
});
