import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { courseHref } from '../core/navigation.js';
import { courseId, course } from '../core/state.js';

function footer() {
  $('#footer').innerHTML = html`<div class="footer-wrap">
    <a class="brand" href="${courseHref(``)}"
      ><span class="brand-symbol"
        ><img src="assets/brand/ggntu-emblem.svg" alt="" aria-hidden="true" /></span
      >ГГНТУ<span class="brand-dot"> · </span>Экзамены</a
    >
    <p>${esc(course().title)}.<br />Твой конспект. Твой темп. Твой результат.</p>
    <div>
      <a href="${courseHref(`sources`)}"
        >${courseId === 'os' ? 'Лекции и задания' : '23 страницы конспекта'}</a
      ><a href="${courseHref(`progress`)}">Прогресс на этом устройстве</a>
    </div>
    <span class="footer-note">Сделано для подготовки к экзамену</span>
  </div>`;
}

export { footer };
