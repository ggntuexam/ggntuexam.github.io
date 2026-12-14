import { test } from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const manifestUrl = new URL('content/mathematics/course.json', root);
const json = async (url) => JSON.parse(await readFile(url, 'utf8'));
const inlineTypes = new Set(['text', 'strong', 'em', 'mark']);
const blockTypes = new Set([
  'paragraph',
  'heading',
  'formula',
  'code',
  'list',
  'table',
  'figure',
  'note',
  'callout',
]);

function plainText(value, label, allowBlank = false) {
  assert.equal(typeof value, 'string', label);
  if (!allowBlank) assert.ok(value.trim(), `${label}: empty text`);
  assert.equal(
    /\*\*|__|==|<\/?[a-z][^>]*>|\[[^\]]+\]\([^)]+\)|^#{1,6}\s/im.test(value),
    false,
    `${label}: literal markup`,
  );
}

function inline(value, label) {
  if (Array.isArray(value)) {
    assert.ok(value.length, `${label}: empty rich text`);
    for (const fragment of value) {
      assert.ok(fragment && inlineTypes.has(fragment.type), `${label}: unknown inline type`);
      plainText(fragment.text, label, true);
    }
  } else {
    assert.equal(typeof value, 'string', label);
    // Empty table cells are meaningful, while surrounding blocks must still have content.
    if (value) plainText(value, label);
  }
}

async function blockSchema(block, section, label) {
  assert.ok(blockTypes.has(block.type), `${label}: unsupported block ${block.type}`);
  if (block.sources) {
    assert.ok(Array.isArray(block.sources), `${label}: sources must be an array`);
    for (const page of block.sources)
      assert.ok(section.sources.includes(page), `${label}: block source outside section`);
  }
  if (['paragraph', 'heading', 'note'].includes(block.type)) {
    inline(block.content ?? block.text, label);
    assert.ok((block.content ?? block.text).length, `${label}: empty text block`);
  }
  if (['formula', 'code'].includes(block.type)) {
    assert.equal(typeof block.text, 'string', label);
    assert.ok(block.text.trim(), `${label}: empty formula or code`);
  }
  if (block.type === 'list') {
    assert.ok(Array.isArray(block.items) && block.items.length, `${label}: empty list`);
    for (const item of block.items) inline(item, label);
  }
  if (block.type === 'table') {
    assert.ok(block.columns.length && block.rows.length, `${label}: empty table`);
    for (const column of block.columns) inline(column, label);
    for (const row of block.rows) {
      assert.equal(row.length, block.columns.length, `${label}: inconsistent table width`);
      for (const cell of row) inline(cell, label);
    }
  }
  if (block.type === 'figure') {
    assert.match(block.file, /^assets\/notes\/mathematics\//);
    plainText(block.alt, `${label}: figure alternative`);
    if (block.caption) plainText(block.caption, `${label}: figure caption`);
    await access(new URL(block.file, root));
  }
  if (block.type === 'callout') {
    assert.ok(['definition', 'key', 'example', 'warning'].includes(block.kind), label);
    if (block.title) plainText(block.title, label);
    if (block.blocks) {
      assert.ok(block.blocks.length, `${label}: empty callout`);
      for (const child of block.blocks) await blockSchema(child, section, label);
    } else inline(block.content ?? block.text, label);
  }
}

test('First-year mathematics preserves all fourteen transcribed pages with stable source identifiers', async () => {
  const manifest = await json(manifestUrl);
  assert.equal(manifest.lectures.length, 8);
  assert.equal(manifest.teacher, 'Эсмира Докуевна');
  assert.equal(manifest.sources.length, 14);
  assert.equal(new Set(manifest.sources.map((source) => source.sourceId)).size, 14);
  const pageNumbers = Array.from({ length: 14 }, (_, index) => index + 1);
  assert.deepEqual(
    manifest.sources.map((source) => source.page),
    pageNumbers,
  );
  for (const source of manifest.sources) {
    assert.equal(source.pdfPage, source.page);
    assert.equal(source.localPage, source.page);
    assert.equal(source.sourceId, `M${String(source.page).padStart(2, '0')}`);
    assert.equal(source.setId, 'M');
    assert.equal(source.setLabel, 'Конспект 1');
    assert.equal(source.original, 'Matematika.pdf');
    assert.equal(source.file, 'sources/mathematics/set-1.md');
    assert.equal(source.anchor, source.sourceId.toLowerCase());
    await access(new URL(source.file, root));
  }
  assert.equal(manifest.transcripts[0].pages, 14);
  await access(new URL(manifest.transcripts[0].file, root));
});

test('Mathematics study notes have complete source coverage and valid study blocks', async () => {
  const manifest = await json(manifestUrl);
  const sources = new Set(manifest.sources.map((source) => source.page));
  const lecturePages = new Set();
  const sectionPages = new Set();
  const ids = new Set();
  for (const file of manifest.lectures) {
    const lecture = await json(new URL(file, manifestUrl));
    assert.ok(!ids.has(lecture.id), `Duplicate lecture ${lecture.id}`);
    ids.add(lecture.id);
    assert.equal(lecture.edition, 'study', lecture.id);
    assert.equal(lecture.transcription, true, lecture.id);
    assert.ok(lecture.pages.length, `${lecture.id}: missing originals`);
    assert.equal(new Set(lecture.pages).size, lecture.pages.length);
    for (const page of lecture.pages) {
      assert.ok(sources.has(page), `${lecture.id}: unknown original ${page}`);
      lecturePages.add(page);
    }
    assert.ok(lecture.sections.length, `${lecture.id}: missing sections`);
    const headings = new Set();
    for (const section of lecture.sections) {
      plainText(section.heading, lecture.id);
      assert.ok(!headings.has(section.heading), `${lecture.id}: duplicate heading`);
      headings.add(section.heading);
      assert.ok(Array.isArray(section.sources), `${lecture.id}: missing section sources`);
      if (!section.sources.length) assert.equal(section.origin, 'editorial');
      for (const page of section.sources) {
        assert.ok(lecture.pages.includes(page), `${lecture.id}: section source outside originals`);
        sectionPages.add(page);
      }
      assert.ok(section.blocks.length, `${lecture.id}: empty section`);
      for (const block of section.blocks) await blockSchema(block, section, lecture.id);
    }
    assert.ok(
      lecture.terms.length && lecture.questions.length,
      `${lecture.id}: missing study tools`,
    );
    for (const term of lecture.terms) {
      assert.ok(headings.has(term.section), `${lecture.id}: unknown card section`);
      plainText(term.term, `${lecture.id}: term`);
      plainText(term.definition, `${lecture.id}: definition`);
    }
    for (const question of lecture.questions) {
      assert.ok(headings.has(question.section), `${lecture.id}: unknown question section`);
      plainText(question.prompt, `${lecture.id}: prompt`);
      plainText(question.explanation, `${lecture.id}: explanation`);
      assert.equal(question.options.length, 4, lecture.id);
      assert.equal(new Set(question.options).size, 4, `${lecture.id}: duplicate answers`);
      for (const option of question.options) plainText(option, `${lecture.id}: option`);
      assert.ok(
        Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4,
        lecture.id,
      );
    }
  }
  assert.deepEqual(
    [...lecturePages].sort((a, b) => a - b),
    [...sources],
  );
  assert.deepEqual(
    [...sectionPages].sort((a, b) => a - b),
    [...sources],
  );
});
