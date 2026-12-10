import { courseId } from '../core/state.js';
import { plural } from './format.js';

const sourceLabel = (l) =>
  courseId === 'os'
    ? `Лекция ${l.number} · ${l.slideCount} слайдов`
    : `${l.pages.length} ${plural(l.pages.length, ['страница', 'страницы', 'страниц'])} конспекта`;

export { sourceLabel };
