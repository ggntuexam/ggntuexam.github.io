import { courseId, academicContext } from './state.js';
import { academicHref } from './academics.js';

export function courseHref(path = '') {
  path = path.replace(/^#/, '');
  if (path === 'main' || path.startsWith('section-')) return '#' + path;
  if (!courseId) return academicHref(academicContext);
  return '#' + (courseId === 'os' ? 'os' + (path ? '/' : '') : '') + path;
}

export function parseRoute(hash) {
  const [fullPath, query = ''] = hash.replace(/^#/, '').split('?');
  const parts = fullPath.split('/');
  const selected = parts[0] === 'os' ? 'os' : 'statistics';
  if (selected === 'os') parts.shift();
  const [page = '', id] = parts;
  return { courseId: selected, page, id, path: parts.join('/'), query: new URLSearchParams(query) };
}
