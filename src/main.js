import { route } from './core/router.js';
import { initializeInteractions } from './core/events.js';

initializeInteractions();
window.addEventListener('hashchange', route);
route();
