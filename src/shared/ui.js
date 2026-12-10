import { html } from './html.js';
import { $ } from './dom.js';
import { icon } from './icons.js';
import { courseHref } from '../core/navigation.js';

function toast(s) {
  $('#toast').textContent = s;
  $('#toast').classList.add('visible');
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => $('#toast').classList.remove('visible'), 2700);
}

const button = (text, href, kind = 'primary', sym = '') =>
  html`<a class="button ${kind}" href="${courseHref(href)}">${sym ? icon(sym) : ''}${text}</a>`;

export { toast, button };
