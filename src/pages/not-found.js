import { html } from '../shared/html.js';
import { $ } from '../shared/dom.js';
import { button } from '../shared/ui.js';

function notFound() {
  $('#main').innerHTML = html`<div class="container empty-state page">
    <h1>Кажется, эта тема потерялась</h1>
    <p>Все доступные лекции находятся в материалах курса.</p>
    ${button('Открыть материалы', '#lectures')}
  </div>`;
}

export { notFound };
