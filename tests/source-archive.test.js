import { test } from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { COURSES } from '../src/core/courses.js';

const root = new URL('../', import.meta.url);
const json = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));

test('Every source page resolves to one Markdown anchor with its original provenance', async () => {
  const inventory = await json('sources/inventory.json');
  const expected = new Map(
    inventory.pages.map((page) => [`${page.course}:${page.sourceId}`, page]),
  );
  assert.equal(expected.size, inventory.pages.length, 'Duplicate page in inventory');
  assert.equal(
    new Set(inventory.removedFiles.map((file) => file.path)).size,
    inventory.removedFiles.length,
    'Duplicate removed file in inventory',
  );
  const imageHashes = new Set(inventory.removedFiles.map((file) => file.sha256));
  const linked = new Set();
  const documents = new Map();
  for (const course of Object.values(COURSES)) {
    const manifest = await json(course.manifest);
    const directory = course.manifest.split('/')[1];
    for (const transcript of manifest.transcripts || []) {
      assert.match(transcript.file, /^sources\/[a-z0-9-]+\/set-\d+\.md$/);
      const text = await readFile(new URL(transcript.file, root), 'utf8');
      assert.match(text, /^# .+/);
      const anchors = [...text.matchAll(/<a id="([a-z0-9-]+)"><\/a>/g)].map((m) => m[1]);
      assert.equal(new Set(anchors).size, anchors.length, transcript.file);
      const pages = manifest.sources.filter((source) => source.setId === transcript.id);
      assert.equal(transcript.pages, pages.length, transcript.file);
      assert.deepEqual(anchors.sort(), pages.map((source) => source.anchor).sort());
      documents.set(transcript.file, text);
    }
    for (const source of manifest.sources) {
      const key = `${directory}:${source.sourceId}`;
      const archived = expected.get(key);
      assert.ok(archived, `Missing inventory page ${key}`);
      assert.equal(source.file, archived.file);
      assert.equal(source.anchor, archived.anchor);
      assert.equal(source.page, archived.page);
      assert.equal(source.localPage, archived.localPage);
      assert.equal(source.original, archived.original);
      assert.match(archived.imageSha256, /^[a-f0-9]{64}$/);
      assert.ok(imageHashes.has(archived.imageSha256), `Missing original image hash for ${key}`);
      assert.ok(documents.get(source.file)?.includes(`<a id="${source.anchor}"></a>`));
      assert.ok(!linked.has(key), `Duplicate source ${key}`);
      linked.add(key);
    }
  }
  assert.deepEqual([...linked].sort(), [...expected.keys()].sort());
  for (const file of inventory.removedFiles) {
    assert.match(file.sha256, /^[a-f0-9]{64}$/);
    assert.ok(file.bytes > 0);
    assert.ok(documents.has(file.transcript), `Unknown transcription for ${file.path}`);
    await assert.rejects(access(new URL(file.path, root)), { code: 'ENOENT' });
  }
});

test('Source archives and note assets contain no original binary documents or scans', async () => {
  async function check(path) {
    const entries = await readdir(new URL(path, root), { withFileTypes: true }).catch((error) => {
      if (error.code === 'ENOENT') return [];
      throw error;
    });
    for (const entry of entries) {
      const child = `${path}/${entry.name}`;
      assert.ok(!entry.isSymbolicLink(), `Source archive must be self-contained: ${child}`);
      if (entry.isDirectory()) await check(child);
      else {
        if (path.startsWith('konspects')) assert.fail(`Original inbox is not empty: ${child}`);
        assert.match(
          child,
          path.startsWith('sources') ? /\.(md|json)$/ : /\.svg$/,
          `Unexpected archive format: ${child}`,
        );
      }
    }
  }
  for (const path of ['sources', 'assets/notes', 'konspects']) await check(path);
});
