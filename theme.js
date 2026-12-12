// Header colour scheme: light (standard) / dark. Loaded in <head> so colours apply before the first paint.
(() => {
  const KEY = 'lm-theme';
  const THEMES = ['standard', 'dark'];
  const root = document.documentElement;

  let stored = null;
  // Hell ist immer der Standard: Dunkel gilt nur nach Klick und nur für diesen Besuch (sessionStorage).
  try { localStorage.removeItem(KEY); stored = sessionStorage.getItem(KEY); } catch {}
  const initial = THEMES.includes(stored) ? stored : 'standard';
  const META = { standard: '#005263', dark: '#071a1c' };

  function apply(theme, save) {
    // switch colours instantly instead of letting hover transitions fade them
    root.classList.add('theme-switching');
    setTimeout(() => root.classList.remove('theme-switching'), 60);
    if (theme === 'standard') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META[theme]);
    document.querySelectorAll('[data-theme-choice]').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.themeChoice === theme)));
    if (save) { try { sessionStorage.setItem(KEY, theme); } catch {} }
  }

  apply(initial, false);
  document.addEventListener('DOMContentLoaded', () => {
    apply(initial, false);
    document.querySelectorAll('[data-theme-choice]').forEach(b =>
      b.addEventListener('click', () => apply(b.dataset.themeChoice, true)));
  });
})();
