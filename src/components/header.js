import { html } from '../shared/html.js';
import { $ } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { courseHref } from '../core/navigation.js';
import { courseId, currentPath, store, lectures } from '../core/state.js';
import { studyContext, initializeStudyContext } from './study-context.js';

let disposeCoursePicker = () => {};

function header(home = false) {
  disposeCoursePicker();
  $('#header').className = `header ${home ? 'on-purple' : ''}`;
  $('#header').innerHTML = html`<div class="nav-wrap">
      <div class="nav-identity">
        <a class="brand" href="${courseHref(``)}" aria-label="ГГНТУ — Экзамены, главная"
          ><span class="brand-symbol"
            ><img src="assets/brand/ggntu-emblem.svg" alt="" aria-hidden="true" /></span
          >ГГНТУ<span class="brand-dot"> · </span>Экзамены</a
        >
      </div>
      ${
        courseId
          ? html`<nav class="desktop-nav" aria-label="Основная навигация">
                <a
                  href="${courseHref(`lectures`)}"
                  class="${currentPath.startsWith('lecture') ? 'active' : ''}"
                  >Материалы</a
                ><a
                  href="${courseHref(`quiz`)}"
                  class="${currentPath.startsWith('quiz') ? 'active' : ''}"
                  >Квизы</a
                ><a
                  href="${courseHref(`flashcards`)}"
                  class="${currentPath.startsWith('flashcards') ? 'active' : ''}"
                  >Карточки</a
                ><a href="${courseHref(`sources`)}"
                  >${courseId === 'os' ? 'Курс и практика' : 'Конспект'}</a
                >
              </nav>
              <a
                class="nav-progress"
                href="${courseHref(`progress`)}"
                aria-label="Мой прогресс: ${store.read.length} из ${lectures.length} тем изучено"
                >${icon('chart')}<span>Мой прогресс</span
                ><span class="progress-dot">${store.read.length}/${lectures.length}</span></a
              ><button
                class="mobile-menu icon-button"
                aria-label="Открыть меню"
                aria-expanded="false"
              >
                ${icon('menu')}
              </button> `
          : ''
      }
    </div>
    ${studyContext()}
    <nav class="mobile-nav" aria-label="Мобильная навигация" hidden>
      <a href="${courseHref(`lectures`)}">Материалы</a><a href="${courseHref(`quiz`)}">Квизы</a
      ><a href="${courseHref(`flashcards`)}">Карточки</a
      ><a href="${courseHref(`sources`)}">${courseId === 'os' ? 'Курс и практика' : 'Конспект'}</a
      ><a href="${courseHref(`progress`)}">Мой прогресс</a>
    </nav>`;
  disposeCoursePicker = initializeStudyContext($('.study-context'));
  if ($('.mobile-menu'))
    $('.mobile-menu').onclick = (e) => {
      const open = e.currentTarget.getAttribute('aria-expanded') === 'true';
      e.currentTarget.setAttribute('aria-expanded', !open);
      $('.mobile-nav').hidden = open;
    };
}

export { header };
