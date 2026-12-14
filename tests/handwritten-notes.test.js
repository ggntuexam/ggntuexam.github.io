import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { noteBlock, noteSection } from '../src/components/note-content.js';

const root = new URL('../', import.meta.url);
const readJson = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const blockTypes = new Set([
  'paragraph',
  'heading',
  'formula',
  'list',
  'table',
  'figure',
  'note',
  'callout',
]);
const inlineTypes = new Set(['text', 'strong', 'em', 'mark']);

function checkInline(value) {
  if (Array.isArray(value)) {
    for (const fragment of value) {
      assert.ok(fragment && inlineTypes.has(fragment.type), 'Unknown inline formatting');
      assert.equal(typeof fragment.text, 'string');
      assert.ok(
        !/\*\*|==|<\/?(?:strong|em|mark)>/.test(fragment.text),
        'Literal formatting in text',
      );
    }
  } else {
    assert.equal(typeof value, 'string');
    assert.ok(!/\*\*|==|<\/?(?:strong|em|mark)>/.test(value), 'Literal formatting in text');
  }
}

async function checkBlock(block, section, label) {
  assert.ok(blockTypes.has(block.type), `${label}: unsupported block ${block.type}`);
  for (const page of block.sources || section.sources) {
    assert.ok(section.sources.includes(page), `${label}: block source outside section`);
  }
  if (['paragraph', 'heading', 'note'].includes(block.type))
    checkInline(block.content ?? block.text);
  if (block.type === 'list') {
    assert.ok(block.items.length);
    for (const item of block.items) checkInline(item);
  }
  if (block.type === 'formula') assert.equal(typeof block.text, 'string');
  if (block.type === 'table') {
    assert.ok(block.columns.length && block.rows.length);
    for (const column of block.columns) checkInline(column);
    for (const row of block.rows) {
      assert.equal(row.length, block.columns.length, block.caption);
      for (const cell of row) checkInline(cell);
    }
  }
  if (block.type === 'figure') await access(new URL(block.file, root));
  if (block.type === 'callout') {
    assert.ok(['definition', 'key', 'example', 'warning'].includes(block.kind));
    assert.ok(block.title);
    if (block.blocks?.length) {
      for (const child of block.blocks) await checkBlock(child, section, label);
    } else checkInline(block.content ?? block.text);
  }
}

test('Study notes preserve both original sets and distinguish source references from explanations', async () => {
  const manifest = await readJson('content/statistics/course.json');
  const sources = new Map(manifest.sources.map((source) => [source.page, source]));
  assert.equal(sources.size, 46);
  assert.equal(new Set(manifest.sources.map((source) => source.sourceId)).size, 46);
  for (const source of manifest.sources) {
    assert.ok(Number.isInteger(source.page) && source.page > 0);
    assert.ok(Number.isInteger(source.localPage) && source.localPage > 0);
  }
  for (const setId of ['A', 'B']) {
    const pages = manifest.sources.filter((source) => source.setId === setId);
    assert.deepEqual(
      pages.map((source) => source.localPage),
      Array.from({ length: 23 }, (_, i) => i + 1),
    );
  }
  for (let page = 1; page <= 23; page++) {
    assert.equal(sources.get(page).file, 'sources/statistics/set-2.md');
    assert.equal(sources.get(page).sourceId, `B${String(page).padStart(2, '0')}`);
    assert.equal(sources.get(page).anchor, `b${String(page).padStart(2, '0')}`);
  }
  const accessible = new Set();
  for (const file of manifest.lectures) {
    const lecture = await readJson(`content/statistics/${file}`);
    assert.equal(lecture.edition, 'study', lecture.id);
    assert.equal(lecture.transcription, true, lecture.id);
    assert.equal(new Set(lecture.pages).size, lecture.pages.length);
    for (const page of lecture.pages) {
      assert.ok(sources.has(page), `${lecture.id}: unknown original`);
      accessible.add(page);
    }
    for (const section of lecture.sections) {
      assert.ok(section.blocks.length, `${lecture.id}: empty section`);
      assert.ok(Array.isArray(section.sources));
      if (!section.sources.length) assert.equal(section.origin, 'editorial');
      for (const page of section.sources) {
        assert.ok(sources.has(page), `${lecture.id}: unknown source ${page}`);
        assert.ok(lecture.pages.includes(page), `${lecture.id}: source not linked to originals`);
      }
      for (const block of section.blocks) await checkBlock(block, section, lecture.id);
    }
  }
  // Every original page keeps its identity and a link to the Markdown transcription.
  assert.deepEqual(
    [...accessible].sort((a, b) => a - b),
    [...sources.keys()].sort((a, b) => a - b),
  );
});

test('Legacy text and table values remain escaped with accessible table headings', () => {
  const text = '<img src=x onerror=alert(1)> & «запись»';
  const dom = new JSDOM(
    noteBlock({ type: 'paragraph', text }) +
      noteBlock({
        type: 'table',
        caption: 'Исходные данные',
        columns: ['x', 'y'],
        rows: [
          ['1', text],
          ['2', ''],
        ],
      }),
  );
  const document = dom.window.document;
  assert.equal(document.querySelector('img'), null);
  assert.equal(document.querySelector('p').textContent, text);
  assert.equal(document.querySelector('caption').textContent.trim(), 'Исходные данные');
  assert.equal(document.querySelectorAll('th[scope="col"]').length, 2);
  assert.equal(document.querySelectorAll('tbody td')[1].textContent, text);
  assert.equal(document.querySelectorAll('tbody td')[3].textContent, '');
  assert.equal(document.querySelector('[role="region"]').getAttribute('tabindex'), '0');
});

test('Rich text works in explanations, lists and tables without accepting arbitrary HTML or attributes', () => {
  const unsafe = '<img src=x onerror=alert(1)> & «термин»';
  const rich = [
    { type: 'strong', text: unsafe, onclick: 'alert(1)' },
    { type: 'text', text: ' — ' },
    { type: 'em', text: 'условие' },
    { type: 'mark', text: 'вывод', style: 'display:none' },
  ];
  const dom = new JSDOM(
    noteBlock({ type: 'paragraph', content: rich }) +
      noteBlock({
        type: 'list',
        items: [rich],
        ordered: true,
      }) +
      noteBlock({ type: 'table', columns: ['Понятие'], rows: [[rich]] }) +
      noteBlock({
        type: 'callout',
        kind: 'example" onclick="alert(1)',
        title: unsafe,
        blocks: [
          { type: 'paragraph', content: rich },
          { type: 'formula', text: 'x = a * b; **' },
        ],
      }) +
      noteBlock({
        type: 'paragraph',
        content: [{ type: 'script', text: '<script>alert(1)</script>' }],
      }),
  );
  const document = dom.window.document;
  assert.equal(document.querySelector('img,script,[onclick],[onerror],[style]'), null);
  assert.equal(document.querySelector('strong').textContent, unsafe);
  assert.equal(document.querySelectorAll('strong').length, 4);
  assert.equal(document.querySelectorAll('em').length, 4);
  assert.equal(document.querySelectorAll('mark').length, 4);
  assert.equal(
    document.querySelector('.note-callout').getAttribute('class'),
    'note-callout note-callout-key',
  );
  assert.equal(document.querySelector('.note-callout-title').textContent, unsafe);
  assert.equal(document.querySelector('.formula-box > div').textContent, 'x = a * b; **');
});

test('Section provenance remains internal while rich text is escaped and displayed', () => {
  const page = '24" onclick="alert(1)';
  const text = '<img src=x onerror=alert(1)> & «учебное пояснение»';
  const dom = new JSDOM(
    noteSection({
      sources: [page],
      blocks: [{ type: 'paragraph', content: [{ type: 'strong', text }] }],
    }),
  );
  const document = dom.window.document;
  assert.equal(
    document.querySelector('button,[data-source],.note-sources,img,[onclick],[onerror]'),
    null,
  );
  assert.equal(document.querySelector('strong').textContent, text);
  assert.equal(document.body.textContent.includes(page), false);
  dom.window.close();
});
