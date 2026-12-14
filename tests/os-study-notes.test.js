import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { noteBlock } from '../src/components/note-content.js';

const root = new URL('../', import.meta.url);
const json = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const blockTypes = new Set([
  'paragraph',
  'heading',
  'list',
  'table',
  'formula',
  'figure',
  'callout',
  'note',
  'code',
]);

function inline(value) {
  if (Array.isArray(value)) {
    assert.ok(value.length);
    for (const fragment of value) {
      assert.ok(['text', 'strong', 'em', 'mark'].includes(fragment.type));
      inline(fragment.text);
    }
  } else {
    assert.equal(typeof value, 'string');
    assert.ok(!/\*\*|==|<\/?(?:strong|em|mark)>/.test(value), 'Unrendered formatting');
  }
}

async function checkBlock(block, lesson) {
  assert.ok(blockTypes.has(block.type), `${lesson.id}: unsupported block ${block.type}`);
  if (block.origin) assert.equal(block.origin, 'editorial');
  if (['paragraph', 'heading', 'note'].includes(block.type)) inline(block.content ?? block.text);
  if (block.type === 'list') {
    assert.ok(block.items.length);
    for (const item of block.items) inline(item);
  }
  if (block.type === 'table') {
    assert.ok(block.caption && block.columns.length && block.rows.length);
    for (const column of block.columns) inline(column);
    for (const row of block.rows) {
      assert.equal(row.length, block.columns.length, `${lesson.id}: table width`);
      for (const cell of row) inline(cell);
    }
  }
  if (['formula', 'code'].includes(block.type)) {
    assert.equal(typeof block.text, 'string');
    assert.ok(block.text.trim());
    const dom = new JSDOM(noteBlock(block));
    const selector = block.type === 'code' ? 'pre code' : '.formula-box > div';
    assert.equal(dom.window.document.querySelector(selector).textContent, block.text);
    dom.window.close();
  }
  if (block.type === 'figure') {
    assert.ok(block.alt);
    await access(new URL(block.file, root));
  }
  if (block.type === 'callout') {
    assert.ok(['definition', 'key', 'example', 'warning'].includes(block.kind));
    assert.ok(block.title);
    if (block.blocks?.length) {
      for (const child of block.blocks) await checkBlock(child, lesson);
    } else inline(block.content ?? block.text);
  }
}

test('All OS study notes have renderable content, valid slide references and intact code examples', async () => {
  const manifest = await json('content/operating-systems/course.json');
  for (const file of manifest.lectures) {
    const lesson = await json('content/operating-systems/' + file);
    assert.equal(lesson.edition, 'study', lesson.id);
    assert.equal(lesson.transcription, true, lesson.id);
    assert.ok(lesson.original && lesson.slideCount > 0);
    const headings = new Set();
    for (const section of lesson.sections) {
      assert.ok(section.heading && !headings.has(section.heading), lesson.id);
      headings.add(section.heading);
      assert.ok(section.blocks.length, `${lesson.id}: empty section`);
      assert.ok(Array.isArray(section.slides), `${lesson.id}: no source slide map`);
      if (!section.slides.length) assert.equal(section.origin, 'editorial');
      assert.equal(new Set(section.slides).size, section.slides.length);
      for (const slide of section.slides) {
        assert.ok(Number.isInteger(slide) && slide >= 1 && slide <= lesson.slideCount);
      }
      for (const item of section.blocks) await checkBlock(item, lesson);
    }
  }
});

test('Structured code keeps literal shell syntax and HTML-like strings without creating markup', () => {
  const code =
    'printf "%s\\n" "<script>alert(1)</script> & $HOME"\nif [[ "$n" == 2 ]]; then\n  echo "**"\nfi';
  const dom = new JSDOM(
    noteBlock({ type: 'code', language: 'bash" onclick="alert(1)', text: code }),
  );
  const document = dom.window.document;
  assert.equal(document.querySelector('pre.code-block code').textContent, code);
  assert.equal(document.querySelector('pre').getAttribute('tabindex'), '0');
  assert.equal(document.querySelector('pre').getAttribute('aria-label'), 'Фрагмент кода');
  assert.equal(document.querySelector('script,[onclick]'), null);
  dom.window.close();
});
