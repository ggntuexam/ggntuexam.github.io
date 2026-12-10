import { $ } from '../shared/dom.js';
import { COURSES } from './courses.js';
import { course, lectures, store } from './state.js';
import { toast } from '../shared/ui.js';

function readStore(id) {
  try {
    const s = JSON.parse(localStorage.getItem(COURSES[id].storage));
    return { read: [], saved: [], attempts: [], known: [], ...s };
  } catch {
    return { read: [], saved: [], attempts: [], known: [] };
  }
}

function persist() {
  try {
    localStorage.setItem(course().storage, JSON.stringify(store));
  } catch {
    toast('Браузер не разрешает сохранить прогресс.');
  }
  const badge = $('.progress-dot'),
    link = $('.nav-progress');
  if (badge) badge.textContent = `${store.read.length}/${lectures.length}`;
  if (link)
    link.setAttribute(
      'aria-label',
      `Мой прогресс: ${store.read.length} из ${lectures.length} тем изучено`,
    );
}

export { readStore, persist };
