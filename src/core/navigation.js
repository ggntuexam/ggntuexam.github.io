import { courseId, academicContext } from './state.js';
import { academicHref } from './academics.js';
import { COURSES } from './courses.js';

export function courseHref(path = '') {
  path = path.replace(/^#/, '');
  if (path === 'main' || path.startsWith('section-')) return '#' + path;
  if (!courseId) return academicHref(academicContext);
  const prefix = COURSES[courseId].routePrefix;
  return '#' + (prefix ? prefix + (path ? '/' : '') : '') + path;
}

export function parseRoute(hash) {
  const [fullPath, query = ''] = hash.replace(/^#/, '').split('?');
  const parts = fullPath.split('/');
  const selected =
    Object.keys(COURSES).find((id) => COURSES[id].routePrefix === parts[0] && parts[0]) ||
    'statistics';
  if (COURSES[selected].routePrefix) parts.shift();
  const [page = '', id] = parts;
  return { courseId: selected, page, id, path: parts.join('/'), query: new URLSearchParams(query) };
}
