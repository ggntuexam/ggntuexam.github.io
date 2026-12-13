import { html } from '../shared/html.js';
import { $ } from '../shared/dom.js';
import { button } from '../shared/ui.js';

function notFound() {
  $('#main').innerHTML = html`<div class="container empty-state page">
    <h1>Кажется, эта тема потерялась</h1>
    <p>Все доступные темы собраны в конспектах курса.</p>
    ${button('Открыть конспекты', '#lectures')}
  </div>`;
}

export { notFound };
