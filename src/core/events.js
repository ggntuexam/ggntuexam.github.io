import { $ } from '../shared/dom.js';
import { store } from './state.js';
import { persist } from './progress.js';
import { toast } from '../shared/ui.js';
import { openSource } from '../components/source-viewer.js';

function initializeInteractions() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('.skip-link')) {
      e.preventDefault();
      $('#main').focus({ preventScroll: true });
      $('#main').scrollIntoView();
      return;
    }
    const saved = e.target.closest('[data-save]');
    if (saved) {
      const id = saved.dataset.save;
      store.saved = store.saved.includes(id)
        ? store.saved.filter((x) => x !== id)
        : [...store.saved, id];
      persist();
      saved.classList.toggle('is-saved', store.saved.includes(id));
      saved.setAttribute('aria-pressed', store.saved.includes(id));
      toast(store.saved.includes(id) ? 'Лекция сохранена' : 'Лекция убрана из сохранённого');
    }
    const source = e.target.closest('[data-source]');
    if (source) openSource(source.dataset.source);
  });
  $('#source-dialog').addEventListener('click', (e) => {
    if (e.target === $('#source-dialog')) $('#source-dialog').close();
  });
}

export { initializeInteractions };
