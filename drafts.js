// Draft phase only: link to the open points. Remove this script before launch.
(() => {
  const bar = document.createElement('nav');
  bar.setAttribute('aria-label', 'Entwurf');
  bar.className = 'dx-pill';
  bar.innerHTML = `<a href="${new URL('offene-punkte.html', document.baseURI).href}">● Offene Punkte</a>`;
  document.body.appendChild(bar);
})();
