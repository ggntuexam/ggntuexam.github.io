import { COURSES } from '../core/courses.js';
import { courseId } from '../core/state.js';
import { esc } from '../shared/dom.js';
import { html } from '../shared/html.js';
import { icon } from '../shared/icons.js';

const courseIcons = { statistics: 'chart', os: 'cpu' };

export function coursePicker() {
  const selected = COURSES[courseId];
  return html`<div class="course-picker">
    <button
      type="button"
      class="course-trigger"
      id="course-picker"
      aria-label="Выбрать предмет. Сейчас: ${esc(selected.title)}"
      aria-expanded="false"
      aria-controls="course-menu"
    >
      <span class="course-trigger-icon">${icon(courseIcons[courseId])}</span>
      <span class="course-trigger-copy">
        <span class="course-trigger-label">Текущий предмет</span>
        <span class="course-trigger-name">${esc(selected.short)}</span>
      </span>
      <span class="course-trigger-chevron">${icon('chevron')}</span>
    </button>
    <nav class="course-menu" id="course-menu" aria-label="Выбор предмета" hidden>
      <p class="course-menu-label">Выбери предмет</p>
      ${Object.entries(COURSES)
        .map(
          ([id, course]) =>
            html`<a
              class="course-option"
              href="${id === 'os' ? '#os' : '#'}"
              ${id === courseId ? 'aria-current="true"' : ''}
            >
              <span class="course-option-icon">${icon(courseIcons[id])}</span>
              <span class="course-option-copy">
                <span class="course-option-title">${esc(course.short)}</span>
                <span class="course-option-description">${esc(course.title)}</span>
              </span>
              <span class="course-option-status">
                ${icon(id === courseId ? 'check' : 'chevron')}
                ${id === courseId ? '<span class="sr-only">Выбран</span>' : ''}
              </span>
            </a>`,
        )
        .join('')}
    </nav>
  </div>`;
}

export function initializeCoursePicker(root) {
  const trigger = root.querySelector('.course-trigger');
  const menu = root.querySelector('.course-menu');
  const options = [...menu.querySelectorAll('a')];
  const controller = new window.AbortController();
  const { signal } = controller;

  const setOpen = (open, restoreFocus = false) => {
    trigger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    if (restoreFocus) trigger.focus();
  };

  trigger.addEventListener('click', () => setOpen(menu.hidden), { signal });
  root.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape' && !menu.hidden) {
        event.preventDefault();
        setOpen(false, true);
      } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        setOpen(true);
        const index = options.indexOf(document.activeElement);
        const next =
          event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? options.length - 1
              : event.key === 'ArrowDown'
                ? (index + 1) % options.length
                : (index < 0 ? options.length - 1 : index - 1 + options.length) % options.length;
        options[next].focus();
      }
    },
    { signal },
  );
  menu.addEventListener(
    'click',
    (event) => {
      if (event.target.closest('a')) setOpen(false);
    },
    { signal },
  );
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (!root.contains(event.target)) setOpen(false);
    },
    { signal },
  );
  document.addEventListener(
    'focusin',
    (event) => {
      if (!root.contains(event.target)) setOpen(false);
    },
    { signal },
  );

  return () => controller.abort();
}
