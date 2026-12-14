import { html } from '../shared/html.js';
import { esc } from '../shared/dom.js';

function noteInline(value) {
  if (Array.isArray(value)) return value.map(noteInline).join('');
  if (value && typeof value === 'object') {
    const text = esc(value.text ?? '');
    switch (value.type) {
      case 'strong':
        return html`<strong>${text}</strong>`;
      case 'em':
        return html`<em>${text}</em>`;
      case 'mark':
        return html`<mark>${text}</mark>`;
      default:
        return text;
    }
  }
  return esc(value);
}

const calloutTitles = {
  definition: 'Определение',
  key: 'Главная мысль',
  example: 'Пример',
  warning: 'Важно',
};

function noteBlock(block) {
  switch (block.type) {
    case 'paragraph':
      return html`<p>${noteInline(block.content ?? block.text)}</p>`;
    case 'heading':
      return html`<h3>${noteInline(block.content ?? block.text)}</h3>`;
    case 'formula':
      return html`<div class="formula-box">
        <span>${esc(block.label || 'Формула')}</span>
        <div>${esc(block.text)}</div>
      </div>`;
    case 'code':
      return html`<pre
        class="code-block"
        role="region"
        tabindex="0"
        aria-label="Фрагмент кода"
      ><code>${esc(block.text)}</code></pre>`;
    case 'list': {
      const items = block.items.map((item) => html`<li>${noteInline(item)}</li>`).join('');
      return block.ordered
        ? html`<ol>
            ${items}
          </ol>`
        : html`<ul>
            ${items}
          </ul>`;
    }
    case 'table':
      return html`<div
        class="note-table-scroll"
        role="region"
        tabindex="0"
        aria-label="${esc(block.caption || 'Таблица конспекта')}"
      >
        <table class="note-table">
          ${
            block.caption
              ? html`<caption>
                  ${esc(block.caption)}
                </caption>`
              : ''
          }
          <thead>
            <tr>
              ${block.columns.map((column) => html`<th scope="col">${noteInline(column)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${block.rows
              .map(
                (row) =>
                  html`<tr>
                    ${row.map((cell) => html`<td>${noteInline(cell)}</td>`).join('')}
                  </tr>`,
              )
              .join('')}
          </tbody>
        </table>
      </div>`;
    case 'figure':
      return html`<figure class="note-figure">
        <img src="${esc(block.file)}" alt="${esc(block.alt)}" loading="lazy" />
        ${block.caption ? html`<figcaption>${esc(block.caption)}</figcaption>` : ''}
      </figure>`;
    case 'note':
      return html`<p class="note-transcription">${noteInline(block.content ?? block.text)}</p>`;
    case 'callout': {
      const kind = Object.hasOwn(calloutTitles, block.kind) ? block.kind : 'key';
      const title = block.title || calloutTitles[kind];
      return html`<aside
        class="note-callout note-callout-${kind}"
        role="note"
        aria-label="${esc(title)}"
      >
        <p class="note-callout-title">${esc(title)}</p>
        ${
          block.blocks?.length
            ? block.blocks.map(noteBlock).join('')
            : html`<p>${noteInline(block.content ?? block.text)}</p>`
        }
      </aside>`;
    }
    default:
      return '';
  }
}

function noteSection(section) {
  return section.blocks.map(noteBlock).join('');
}

export { noteInline, noteBlock, noteSection };
