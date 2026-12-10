import { COURSES } from './courses.js';

const cache = new Map();

async function readJson(url) {
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Could not load content: ${response.status}`);
  return response.json();
}

async function fetchCourse(id) {
  const manifestUrl = new URL(COURSES[id].manifest, document.baseURI);
  const manifest = await readJson(manifestUrl);
  const lectures = await Promise.all(
    manifest.lectures.map((file) => readJson(new URL(file, manifestUrl))),
  );
  return { ...manifest, lectures };
}

/** Cache in-flight requests too; remove failures so the retry button can recover. */
export function loadCourse(id) {
  if (!cache.has(id))
    cache.set(
      id,
      fetchCourse(id).catch((error) => {
        cache.delete(id);
        throw error;
      }),
    );
  return cache.get(id);
}
