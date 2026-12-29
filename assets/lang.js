/* Arabic / English switch on every page. The English copy lives in en/ (built by tools/i18n.py).
   The choice is remembered: after choosing English, Arabic links open their English version. */
(function () {
  const isEn = document.documentElement.getAttribute('data-copy') === 'en';
  const file = location.pathname.split('/').pop() || 'index.html';
  const other = () => (isEn ? '../' : 'en/') + file + location.search + location.hash;
  let saved = null;
  try { saved = localStorage.getItem('e3hub.lang'); } catch (e) { /* private mode */ }
  if (!isEn && saved === 'en') { location.replace(other()); return; }

  addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'langBtn';
    b.className = 'noprint';
    b.textContent = isEn ? '🌐 عربي' : '🌐 English';
    b.lang = isEn ? 'ar' : 'en';
    b.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:1000;cursor:pointer;background:#ffd23f;color:#1d1a2f;' +
      'border:3px solid #1d1a2f;border-radius:999px;padding:6px 18px;font:700 16px Cairo,"Segoe UI",sans-serif;box-shadow:4px 4px 0 #1d1a2f';
    b.onclick = () => {
      try { localStorage.setItem('e3hub.lang', isEn ? 'ar' : 'en'); } catch (e) { /* private mode */ }
      location.href = other();
    };
    document.body.appendChild(b);
    const print = document.createElement('style');
    print.textContent = '@media print{#langBtn{display:none}}';
    document.head.appendChild(print);
  });
})();
