import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export function replaceAppAssets(html, { script, stylesheet }) {
  const css =
    /(<link\s+rel="stylesheet"\s+href=")(?:styles\/main\.css|assets\/app\/styles-[\w-]+\.css)("\s*\/?>)/;
  const js =
    /(<script\s+type="module"\s+src=")(?:src\/main\.js|assets\/app\/app-[\w-]+\.js)("\s*><\/script>)/;
  if (!css.test(html) || !js.test(html))
    throw new Error('Не найдены подключения приложения в index.html.');
  return html.replace(css, `$1${stylesheet}$2`).replace(js, `$1${script}$2`);
}

export async function buildSite({ root = projectRoot, check = false } = {}) {
  const result = await build({
    absWorkingDir: root,
    entryPoints: { app: 'src/main.js', styles: 'styles/main.css' },
    outdir: 'assets/app',
    entryNames: '[name]-[hash]',
    bundle: true,
    format: 'esm',
    target: 'es2022',
    minify: true,
    legalComments: 'none',
    metafile: true,
    write: false,
    logLevel: 'silent',
  });
  const entry = (source) =>
    Object.entries(result.metafile.outputs).find(([, output]) => output.entryPoint === source)?.[0];
  const script = entry('src/main.js');
  const stylesheet = entry('styles/main.css');
  if (!script || !stylesheet) throw new Error('Не удалось собрать код и стили приложения.');
  const indexPath = resolve(root, 'index.html');
  const original = await readFile(indexPath, 'utf8');
  const html = replaceAppAssets(original, { script, stylesheet });

  if (check) {
    const matches = await Promise.all(
      result.outputFiles.map(async (file) => {
        try {
          return (await readFile(file.path)).equals(Buffer.from(file.contents));
        } catch (error) {
          if (error.code === 'ENOENT') return false;
          throw error;
        }
      }),
    );
    if (html !== original || matches.includes(false)) {
      throw new Error(
        'Сборка устарела. Выполни npm run build и добавь index.html и assets/app/ в коммит.',
      );
    }
  } else {
    await mkdir(resolve(root, 'assets/app'), { recursive: true });
    // Keep older bundles available for browsers that still have an earlier HTML document.
    await Promise.all(result.outputFiles.map((file) => writeFile(file.path, file.contents)));
    await writeFile(indexPath, html);
  }
  return { script, stylesheet, html };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await buildSite({ check: process.argv.includes('--check') });
  console.log(
    process.argv.includes('--check')
      ? 'Сборка актуальна.'
      : `Собрано: ${result.script}, ${result.stylesheet}`,
  );
}
