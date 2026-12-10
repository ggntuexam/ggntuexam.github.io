import { COURSES } from '../core/courses.js';
import { courseId, academicContext } from '../core/state.js';
import { subjectsFor, subjectHref } from '../core/academics.js';
import { esc } from '../shared/dom.js';
import { html } from '../shared/html.js';
import { icon } from '../shared/icons.js';

const courseIcons = { statistics: 'chart', os: 'cpu' };

export function coursePicker() {
  const subjects = subjectsFor(academicContext);
  return pickerMarkup({
    id: 'course',
    label: 'Предмет',
    name: COURSES[courseId]?.title || (subjects.length ? 'Выбрать предмет' : 'Пока нет предметов'),
    symbol: courseIcons[courseId] || 'book',
    menuLabel: 'Выбери предмет',
    options: subjects.map(([id, subject]) => ({
      href: subjectHref(id),
      title: subject.short,
      description: subject.title,
      symbol: courseIcons[id],
      current: id === courseId,
    })),
    empty: 'Для выбранных факультета и курса материалы пока не добавлены.',
  });
}

export function pickerMarkup({ id, label, name, symbol, menuLabel, options, empty }) {
  return html`<div class="course-picker study-picker-${id}">
    <button
      type="button"
      class="course-trigger"
      id="${id}-picker"
      aria-label="Выбрать ${label.toLocaleLowerCase('ru')}. Сейчас: ${esc(name)}"
      aria-expanded="false"
      aria-controls="${id}-menu"
    >
      <span class="course-trigger-icon">${icon(symbol)}</span>
      <span class="course-trigger-copy"
        ><span class="course-trigger-label">${label}</span>
        <span class="course-trigger-name">${esc(name)}</span></span
      >
      <span class="course-trigger-chevron">${icon('chevron')}</span>
    </button>
    <nav
      class="course-menu"
      id="${id}-menu"
      aria-label="Выбор ${id === 'course' ? 'предмета' : id === 'faculty' ? 'факультета' : 'курса'}"
      hidden
    >
      <p class="course-menu-label">${menuLabel}</p>
      ${
        options.length
          ? options
              .map(
                (option) =>
                  html`<a
                    class="course-option"
                    href="${option.href}"
                    ${option.current ? 'aria-current="true"' : ''}
                  >
                    <span class="course-option-icon">${icon(option.symbol)}</span>
                    <span class="course-option-copy"
                      ><span class="course-option-title">${esc(option.title)}</span>
                      <span class="course-option-description"
                        >${esc(option.description)}</span
                      ></span
                    >
                    <span class="course-option-status"
                      >${icon(option.current ? 'check' : 'chevron')}
                      ${option.current ? '<span class="sr-only">Выбран</span>' : ''}</span
                    >
                  </a>`,
              )
              .join('')
          : html`<p class="study-picker-empty">${esc(empty)}</p>`
      }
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
      } else if (options.length && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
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
