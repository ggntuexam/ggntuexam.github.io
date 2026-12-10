import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, access, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildSite, replaceAppAssets } from '../scripts/build.mjs';

test('A cached stylesheet cannot hide a change to an imported component', async () => {
  const root = await mkdtemp(join(tmpdir(), 'ggntu-assets-'));
  try {
    await mkdir(join(root, 'src'));
    await mkdir(join(root, 'styles'));
    await writeFile(
      join(root, 'index.html'),
      '<link rel="stylesheet" href="styles/main.css" /><script type="module" src="src/main.js"></script>',
    );
    await writeFile(
      join(root, 'src/main.js'),
      "import {value} from './value.js'; document.body.textContent = value;",
    );
    await writeFile(join(root, 'src/value.js'), "export const value = 'first';");
    await writeFile(join(root, 'styles/main.css'), "@import './component.css';");
    await writeFile(join(root, 'styles/component.css'), '.control { min-height: 98px; }');
    const first = await buildSite({ root });
    await buildSite({ root, check: true });

    await writeFile(join(root, 'styles/component.css'), '.control { min-height: 56px; }');
    await assert.rejects(buildSite({ root, check: true }), /Сборка устарела/);
    const second = await buildSite({ root });
    assert.notEqual(first.stylesheet, second.stylesheet);
    assert.equal(first.script, second.script);
    assert.ok(second.html.includes(second.stylesheet));
    assert.ok(!second.html.includes(first.stylesheet));
    assert.ok(!(await readFile(join(root, second.stylesheet), 'utf8')).includes('@import'));
    await access(join(root, first.stylesheet));

    await writeFile(join(root, 'src/value.js'), "export const value = 'second';");
    const third = await buildSite({ root });
    assert.notEqual(third.script, second.script);
    assert.equal(third.stylesheet, second.stylesheet);
    await buildSite({ root, check: true });
    const dev = replaceAppAssets(third.html, {
      script: 'src/main.js',
      stylesheet: 'styles/main.css',
    });
    assert.ok(dev.includes('src/main.js') && dev.includes('styles/main.css'));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
