/* =========================================================================
   Eftu Icons — custom, hand-tuned SVG icon pack for the EftuScript website.
   24x24 grid, 1.8px rounded strokes, zero external dependencies.
   Usage:  <i data-ic="bolt"></i>   (optionally data-ic-size="20")
   ========================================================================= */
const EFTU_ICONS = {
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
  moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>',
  globe: '<circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.6 3.8 5.8 3.8 9.2s-1.2 6.6-3.8 9.2c-2.6-2.6-3.8-5.8-3.8-9.2S9.4 5.4 12 2.8z"/>',
  search: '<circle cx="11" cy="11" r="6.8"/><path d="M20.5 20.5l-4.6-4.6"/>',
  download: '<path d="M12 3.5v11.5M7 10.5l5 5 5-5"/><path d="M4 16.5v2.2A1.8 1.8 0 0 0 5.8 20.5h12.4a1.8 1.8 0 0 0 1.8-1.8v-2.2"/>',
  arrowRight: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
  arrowUp: '<path d="M12 19.5v-15M6 10.5l6-6 6 6"/>',
  check: '<path d="M4.5 12.5l4.8 4.8L19.5 7"/>',
  checkCircle: '<circle cx="12" cy="12" r="9.2"/><path d="M8 12.3l2.8 2.8L16.2 9.6"/>',
  xCircle: '<circle cx="12" cy="12" r="9.2"/><path d="M9 9l6 6M15 9l-6 6"/>',
  minusCircle: '<circle cx="12" cy="12" r="9.2"/><path d="M8 12h8"/>',
  copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2.4"/><path d="M15.5 8.5V5.8a2.3 2.3 0 0 0-2.3-2.3H5.8a2.3 2.3 0 0 0-2.3 2.3v7.4a2.3 2.3 0 0 0 2.3 2.3h2.7"/>',
  play: '<path d="M7 4.8v14.4a.9.9 0 0 0 1.4.8l11.2-7.2a.9.9 0 0 0 0-1.6L8.4 4a.9.9 0 0 0-1.4.8z" fill="currentColor" stroke="none"/>',
  terminal: '<rect x="2.8" y="4" width="18.4" height="16" rx="2.6"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15h4.5"/>',
  bolt: '<path d="M13.2 2.8L4.6 13.4h6.6l-1 7.8 8.6-10.6h-6.6l1-7.8z"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx=".8"/><path d="M9.5 2.8V6M14.5 2.8V6M9.5 18v3.2M14.5 18v3.2M2.8 9.5H6M2.8 14.5H6M18 9.5h3.2M18 14.5h3.2"/>',
  layers: '<path d="M12 3l9 4.8-9 4.8-9-4.8L12 3z"/><path d="M3 12.2l9 4.8 9-4.8M3 16.4l9 4.8 9-4.8"/>',
  package: '<path d="M20.5 7.6L12 3 3.5 7.6v8.8L12 21l8.5-4.6V7.6z"/><path d="M3.8 7.8L12 12.3l8.2-4.5M12 12.3V21M7.8 5.3l8.4 4.6"/>',
  puzzle: '<path d="M10 3.5h4v2.2a1.8 1.8 0 1 0 3.6 0V3.5h0a2 2 0 0 1 2.9 1.8v4.2h-2.2a1.8 1.8 0 1 0 0 3.6h2.2v5.6a2 2 0 0 1-2 2h-4.3v-2.2a1.8 1.8 0 1 0-3.6 0v2.2H5.5a2 2 0 0 1-2-2v-4.3h2.2a1.8 1.8 0 1 0 0-3.6H3.5V5.5a2 2 0 0 1 2-2H10z"/>',
  gamepad: '<path d="M7.2 7.5h9.6a4.6 4.6 0 0 1 4.5 3.7l.9 4.6a2.6 2.6 0 0 1-4.6 2.1L15.9 16H8.1l-1.7 1.9a2.6 2.6 0 0 1-4.6-2.1l.9-4.6a4.6 4.6 0 0 1 4.5-3.7z"/><path d="M7.5 10.5v3M6 12h3"/><circle cx="15.5" cy="11" r=".6" fill="currentColor"/><circle cx="17.3" cy="13" r=".6" fill="currentColor"/>',
  monitor: '<rect x="2.8" y="3.8" width="18.4" height="12.4" rx="2.2"/><path d="M8.5 20.2h7M12 16.2v4"/>',
  code: '<path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.6 4.5l-3.2 15"/>',
  braces: '<path d="M8 3.5H7a2.5 2.5 0 0 0-2.5 2.5v3.3A2.7 2.7 0 0 1 2.8 12a2.7 2.7 0 0 1 1.7 2.7V18A2.5 2.5 0 0 0 7 20.5h1M16 3.5h1A2.5 2.5 0 0 1 19.5 6v3.3a2.7 2.7 0 0 0 1.7 2.7 2.7 2.7 0 0 0-1.7 2.7V18a2.5 2.5 0 0 1-2.5 2.5h-1"/>',
  book: '<path d="M4 4.8A1.8 1.8 0 0 1 5.8 3H20v15H5.8A1.8 1.8 0 0 0 4 19.8V4.8z"/><path d="M4 19.8A1.8 1.8 0 0 0 5.8 21.5H20V18M8.5 7.5h7M8.5 11h5"/>',
  rocket: '<path d="M14.5 4.2c2.6-1.3 5.4-1.4 6.3-.5.9.9.8 3.7-.5 6.3-1.2 2.4-3.6 5-6.4 6.8l-3.2.8-3.3-3.3.8-3.2c1.8-2.8 4.4-5.2 6.3-6.9z"/><circle cx="15.6" cy="8.4" r="1.6"/><path d="M7.4 11.3l-3.3-.4L6.6 8l3.3.2M12.7 16.6l.4 3.3 2.9-2.5-.2-3.3M5.6 15.4c-1.4.6-2.2 2.6-2.3 5 2.4-.1 4.4-.9 5-2.3"/>',
  shield: '<path d="M12 2.8l7.6 3v5.9c0 4.6-3.2 8.2-7.6 9.5-4.4-1.3-7.6-4.9-7.6-9.5V5.8L12 2.8z"/><path d="M8.7 12.1l2.3 2.3 4.3-4.6"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.4"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3" fill="currentColor"/>',
  network: '<rect x="9" y="2.8" width="6" height="5" rx="1.2"/><rect x="2.8" y="16.2" width="6" height="5" rx="1.2"/><rect x="15.2" y="16.2" width="6" height="5" rx="1.2"/><path d="M12 7.8v4.2M5.8 16.2V14a2 2 0 0 1 2-2h8.4a2 2 0 0 1 2 2v2.2"/>',
  database: '<ellipse cx="12" cy="5.6" rx="7.8" ry="2.8"/><path d="M4.2 5.6v12.8c0 1.5 3.5 2.8 7.8 2.8s7.8-1.3 7.8-2.8V5.6M4.2 12c0 1.5 3.5 2.8 7.8 2.8s7.8-1.3 7.8-2.8"/>',
  file: '<path d="M13.8 2.8H6.6a2 2 0 0 0-2 2v14.4a2 2 0 0 0 2 2h10.8a2 2 0 0 0 2-2V8.4l-5.6-5.6z"/><path d="M13.6 3v5.6h5.6"/>',
  fileCode: '<path d="M13.8 2.8H6.6a2 2 0 0 0-2 2v14.4a2 2 0 0 0 2 2h10.8a2 2 0 0 0 2-2V8.4l-5.6-5.6z"/><path d="M13.6 3v5.6h5.6M10 12.5l-2 2 2 2M14 12.5l2 2-2 2"/>',
  folder: '<path d="M3 7.2A2.2 2.2 0 0 1 5.2 5h3.9l2.1 2.4h7.6A2.2 2.2 0 0 1 21 9.6v8.2a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 17.8V7.2z"/>',
  sparkles: '<path d="M10.5 3.5l1.7 4.6 4.6 1.7-4.6 1.7-1.7 4.6-1.7-4.6-4.6-1.7 4.6-1.7 1.7-4.6z"/><path d="M18 14l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z"/>',
  chevronDown: '<path d="M6 9l6 6 6-6"/>',
  chevronRight: '<path d="M9 6l6 6-6 6"/>',
  chevronLeft: '<path d="M15 6l-6 6 6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  info: '<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor"/>',
  alert: '<path d="M10.4 4.2L2.9 17.4A1.8 1.8 0 0 0 4.5 20.1h15a1.8 1.8 0 0 0 1.6-2.7L13.6 4.2a1.8 1.8 0 0 0-3.2 0z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="17" r=".9" fill="currentColor"/>',
  bulb: '<path d="M9 17.5h6M10 21h4M12 2.8a6.4 6.4 0 0 0-3.9 11.5c.6.5.9 1.2.9 1.9v1.3h6v-1.3c0-.7.3-1.4.9-1.9A6.4 6.4 0 0 0 12 2.8z"/>',
  clock: '<circle cx="12" cy="12" r="9.2"/><path d="M12 7v5.2l3.4 2"/>',
  server: '<rect x="3" y="3.5" width="18" height="7" rx="2"/><rect x="3" y="13.5" width="18" height="7" rx="2"/><circle cx="7" cy="7" r=".9" fill="currentColor"/><circle cx="7" cy="17" r=".9" fill="currentColor"/><path d="M11 7h6M11 17h6"/>',
  palette: '<path d="M12 2.8a9.2 9.2 0 0 0 0 18.4c1.2 0 1.9-.9 1.9-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.9 1.9-1.9h2.2a4.2 4.2 0 0 0 4.2-4.2c0-4.3-4.1-7.8-9.2-7.8z"/><circle cx="7.6" cy="11.5" r="1.1" fill="currentColor"/><circle cx="10.2" cy="7.4" r="1.1" fill="currentColor"/><circle cx="15" cy="7.6" r="1.1" fill="currentColor"/>',
  keyboard: '<rect x="2.5" y="5.5" width="19" height="13" rx="2.4"/><path d="M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 12.5h.01M10 12.5h.01M13.5 12.5h.01M17 12.5h.01M8 15.5h8"/>',
  wrench: '<path d="M14.6 6.3a4.2 4.2 0 0 1 5.6-1.1l-2.9 2.9.4 2.2 2.2.4 2.9-2.9a4.2 4.2 0 0 1-5.7 5.6l-8.3 8.3a2 2 0 0 1-2.9-2.9l8.3-8.3a4.2 4.2 0 0 1 .4-4.2z"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.8" cy="6.5" r="1" fill="currentColor"/><circle cx="4.8" cy="12" r="1" fill="currentColor"/><circle cx="4.8" cy="17.5" r="1" fill="currentColor"/>',
  hash: '<path d="M4.5 9h15M4.5 15h15M10 3.5L8.5 20.5M15.5 3.5L14 20.5"/>',
  gauge: '<path d="M4.2 18.5a9 9 0 1 1 15.6 0"/><path d="M12 13.5l4.2-4.2"/><circle cx="12" cy="13.5" r="1.4" fill="currentColor"/>',
  heart: '<path d="M12 20.3s-8.2-4.9-8.2-10.7A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.2 3c0 5.8-8.2 10.7-8.2 10.7z"/>',
  star: '<path d="M12 3.2l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.2l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3.2z"/>',
  command: '<path d="M9 6.5A2.5 2.5 0 1 0 6.5 9H9V6.5zM9 9h6v6H9zM15 9V6.5A2.5 2.5 0 1 1 17.5 9H15zM15 15h2.5a2.5 2.5 0 1 1-2.5 2.5V15zM9 15v2.5A2.5 2.5 0 1 1 6.5 15H9z"/>',
  external: '<path d="M14 3.5h6.5V10M20.5 3.5L11 13M18 14v4.2a2.3 2.3 0 0 1-2.3 2.3H5.8a2.3 2.3 0 0 1-2.3-2.3V8.3A2.3 2.3 0 0 1 5.8 6H10"/>',
  refresh: '<path d="M20.5 12a8.5 8.5 0 0 1-15 5.5M3.5 12a8.5 8.5 0 0 1 15-5.5"/><path d="M18.8 3v3.8H15M5.2 21v-3.8H9"/>',
  layout: '<rect x="3" y="3.5" width="18" height="17" rx="2.4"/><path d="M3 9h18M9.5 9v11.5"/>',
  route: '<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.6"/>',
  text: '<path d="M4.5 6.5V4.5h15v2M12 4.5v15M9 19.5h6"/>',
  clipboard: '<rect x="5" y="4.5" width="14" height="16.5" rx="2.2"/><path d="M9 4.5V3.8A1.3 1.3 0 0 1 10.3 2.5h3.4A1.3 1.3 0 0 1 15 3.8v.7M9 11h6M9 15h4"/>',
  users: '<circle cx="9" cy="8.5" r="3.6"/><path d="M2.8 20a6.2 6.2 0 0 1 12.4 0"/><path d="M16 5.2a3.6 3.6 0 0 1 0 6.6M18.2 14.4a6.2 6.2 0 0 1 3 5.6"/>',
  window: '<rect x="2.8" y="3.8" width="18.4" height="16.4" rx="2.4"/><path d="M2.8 8.6h18.4"/><circle cx="6.2" cy="6.2" r=".7" fill="currentColor"/><circle cx="8.6" cy="6.2" r=".7" fill="currentColor"/><circle cx="11" cy="6.2" r=".7" fill="currentColor"/>',
  flag: '<path d="M5 21V4M5 4.5c4.5-2.4 8.5 2.4 13 0v9c-4.5 2.4-8.5-2.4-13 0"/>',
  target: '<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="12" r="5.4"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
  feather: '<path d="M20.2 3.8a6.7 6.7 0 0 0-9.5 0L5 9.5V19h9.5l5.7-5.7a6.7 6.7 0 0 0 0-9.5z"/><path d="M16 8L3 21M17.5 15H9"/>',
  infinity: '<path d="M12 12c-2-2.6-3.7-4-5.6-4a4 4 0 0 0 0 8c1.9 0 3.6-1.4 5.6-4zm0 0c2 2.6 3.7 4 5.6 4a4 4 0 0 0 0-8c-1.9 0-3.6 1.4-5.6 4z"/>',
  activity: '<path d="M2.8 12h4l3-7.5 4.4 15 3-7.5h4"/>',
  /* brand marks (filled) */
  windows: '<path d="M2.5 5.1l7.9-1.1v7.6H2.5V5.1zm8.9-1.2L21.5 2.5v9.1H11.4V3.9zM2.5 12.5h7.9v7.6l-7.9-1.1v-6.5zm8.9 0h10.1v9l-10.1-1.4v-7.6z" fill="currentColor" stroke="none"/>',
  linux: '<path d="M12 2.6c-2.2 0-3.6 1.8-3.6 4.4 0 1.5.3 2.4-.6 3.9-1.2 1.9-3 4.2-3 6.9 0 .9.3 1.6.8 2.2-.4.4-.6.9-.4 1.4.4.9 2 .9 3.6.6.9-.2 1.9-.3 3.2-.3s2.3.1 3.2.3c1.6.3 3.2.3 3.6-.6.2-.5 0-1-.4-1.4.5-.6.8-1.3.8-2.2 0-2.7-1.8-5-3-6.9-.9-1.5-.6-2.4-.6-3.9 0-2.6-1.4-4.4-3.6-4.4z" fill="currentColor" stroke="none"/><ellipse cx="12" cy="15.3" rx="3.3" ry="4.4" fill="var(--bg,#fff)" stroke="none"/><circle cx="10.5" cy="6.6" r=".9" fill="var(--bg,#fff)" stroke="none"/><circle cx="13.5" cy="6.6" r=".9" fill="var(--bg,#fff)" stroke="none"/><path d="M10.6 8.8l1.4.9 1.4-.9-1.4-.6z" fill="#F5B400" stroke="none"/>',
  godot: '<path d="M4 9.5c0-1.2.5-2.3 1.4-3l1.2 1.3 2-1.6-.6-1.6a10.6 10.6 0 0 1 8 0l-.6 1.6 2 1.6 1.2-1.3c.9.7 1.4 1.8 1.4 3V17c-2.4 2-5 3-8 3s-5.6-1-8-3V9.5z"/><circle cx="8.8" cy="12.5" r="1.8"/><circle cx="15.2" cy="12.5" r="1.8"/><path d="M10.5 16.2h3"/>',
  chip64: '<rect x="4" y="4" width="16" height="16" rx="2.6"/><path d="M8 9.5h2.5M8 14.5h2.5M9.2 9.5v5M13.5 9.5v5l3-2.5-3-2.5"/>'
};

function eftuIcon(name, size) {
  const body = EFTU_ICONS[name] || EFTU_ICONS.sparkles;
  const s = size || 20;
  return `<svg class="ic ic-${name}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

function renderIcons(root) {
  (root || document).querySelectorAll("i[data-ic]").forEach(el => {
    el.outerHTML = eftuIcon(el.getAttribute("data-ic"), el.getAttribute("data-ic-size"));
  });
}
