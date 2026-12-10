import { html } from '../shared/html.js';
import { $, esc } from '../shared/dom.js';
import { icon } from '../shared/icons.js';
import { data } from '../core/state.js';

let sourcePage = 1,
  sourceRotation = 0,
  sourceZoom = false;

function openSource(page) {
  sourcePage = Number(page);
  sourceRotation = 0;
  sourceZoom = false;
  renderSource();
  $('#source-dialog').showModal();
}

function renderSource() {
  const source = data.sources.find((s) => s.page === sourcePage);
  $('#source-dialog').innerHTML = html`<div class="source-dialog-header">
      <div>
        <h2 id="source-title">Страница ${sourcePage} из ${data.sources.length}</h2>
        <p>${esc(source.original)}</p>
      </div>
      <div class="source-tools">
        <button class="icon-button" id="source-rotate" aria-label="Повернуть фото">
          ${icon('rotate')}</button
        ><button
          class="icon-button"
          id="source-zoom"
          aria-label="${sourceZoom ? 'Уменьшить фото' : 'Увеличить фото'}"
          aria-pressed="${sourceZoom}"
        >
          ${icon('zoom')}</button
        ><button class="icon-button" id="source-close" aria-label="Закрыть фото">
          ${icon('close')}
        </button>
      </div>
    </div>
    <div class="source-image-stage ${sourceZoom ? 'zoomed' : ''}">
      <img
        src="${source.file}"
        alt="Оригинальная страница ${sourcePage} конспекта"
        style="transform:rotate(${sourceRotation}deg)"
      />
    </div>
    <div class="source-dialog-bottom">
      <button class="button secondary" id="source-prev" ${sourcePage === 1 ? 'disabled' : ''}>
        ${icon('back')}Предыдущая</button
      ><a href="${source.file}" download="Конспект-${sourcePage}.jpg" class="text-link"
        >Скачать фото</a
      ><button
        class="button secondary"
        id="source-next"
        ${sourcePage === data.sources.length ? 'disabled' : ''}
      >
        Следующая${icon('chevron')}
      </button>
    </div>`;
  $('#source-close').onclick = () => $('#source-dialog').close();
  $('#source-rotate').onclick = () => {
    sourceRotation = (sourceRotation + 90) % 360;
    renderSource();
  };
  $('#source-zoom').onclick = () => {
    sourceZoom = !sourceZoom;
    renderSource();
  };
  $('#source-prev').onclick = () => {
    sourcePage--;
    sourceRotation = 0;
    sourceZoom = false;
    renderSource();
  };
  $('#source-next').onclick = () => {
    sourcePage++;
    sourceRotation = 0;
    sourceZoom = false;
    renderSource();
  };
}

export { openSource };
