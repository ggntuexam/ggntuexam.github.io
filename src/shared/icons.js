const icons = {
  university: '<path d="m3 9 9-6 9 6M4 10h16M6 10v9m6-9v9m6-9v9M3 21h18"/><path d="M11 7h2"/>',
  graduation: '<path d="m2 9 10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6m4-2v7"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4z"/><path d="M22 4h-6a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h5z"/>',
  search: '<circle cx="10.8" cy="10.8" r="7.3"/><path d="m16.2 16.2 4.5 4.5"/>',
  bolt: '<path d="m14 2-10 12h7l-1 8 10-12h-7z"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cards:
    '<rect x="7" y="4" width="13" height="17" rx="3"/><path d="m6 18-3-1 2-14 11-1 1 2M11 10h5m-5 4h3"/>',
  image:
    '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>',
  chart: '<path d="M4 4v16h17M8 16v-4m5 4V7m5 9v-6"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  mean: '<path d="M5 5h14M5 9l5 6-5 6m14-12-5 6 5 6"/>',
  spread: '<path d="M2 19h20M3 17C7 17 7 5 12 5s5 12 9 12M12 4v15"/>',
  sample:
    '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="9" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="16" cy="15" r="1"/><circle cx="8" cy="16" r="1"/><circle cx="12" cy="12" r="2"/>',
  regression:
    '<path d="M3 3v18h18M6 17 20 5"/><circle cx="8" cy="11" r="1"/><circle cx="13" cy="13" r="1"/><circle cx="16" cy="6" r="1"/>',
  time: '<path d="M3 19h18M4 15l5-6 5 3 6-8"/><path d="M16 4h4v4"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  back: '<path d="m14 5-7 7 7 7"/>',
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8"/>',
  bookmark: '<path d="M6 3h12v19l-6-4-6 4z"/>',
  rotate: '<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
  zoom: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><path d="M10 10h4v4h-4z"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  folder:
    '<path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  trophy:
    '<path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4v3a4 4 0 0 0 5 4m7-7h4v3a4 4 0 0 1-5 4m-3 1v6m-4 2h8"/>',
};
const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.book}</svg>`;

export { icon };
