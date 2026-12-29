/* Renders window.GLOSSARY: search box, lecture filter, pronunciation. Used by glossary.html and b-glossary.html. */
(function () {
  const G = window.GLOSSARY;
  /* The English version shows only the English definition and the formulas of each term. */
  const EN = document.documentElement.getAttribute('data-copy') === 'en';
  if (EN) {
    const names = { a1: 'A1 · Probability', a2: 'A2 · Uncertainty and ANOVA', a3: 'A3 · Monte Carlo', a4: 'A4 · Approximate methods',
      a5d: 'A5 · DOE and response surfaces', a5o: 'A5 · Optimization', a5r: 'A5–A6 · Robust design', e: '🔥 Your project (E)',
      b1: 'B1 · Monitoring and maintenance', b2: 'B1 · FDD and industrial methods', dr: 'B2 · Data reconciliation',
      st: 'B3 · Statistics and fault simulation', pca: 'B3 · PCA and exercise', dd: 'B4 · Data-driven models' };
    G.groups = G.groups.map(([id]) => [id, names[id]]);
  }
  const terms = G.rows.trim().split('\n').map(line => {
    const [g, en, ar, ex, def] = line.split('|');
    return { g, en, ar, ex, def };
  });

  /* Arabic search ignores hamza forms, taa marbuta, alef maqsura and diacritics. */
  const norm = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[ً-ْ]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  terms.forEach(t => { t.text = norm([t.en, t.ar, t.ex, t.def].join(' ')); });

  const q = document.getElementById('q');
  const filters = document.getElementById('filters');
  const list = document.getElementById('list');
  const count = document.getElementById('count');
  let group = 'all';

  // the two formulas that carry Arabic words, for the English copy
  const enFormula = f => f.replace('(z − مركز) / نصف المدى', '(z − centre) / half-range').replace('/ الكل', '/ total');

  function card(t) {
    return `<div class="term"><div class="head"><b class="en" lang="en">${t.en}</b>
      <button class="btn small noprint" data-say="${t.en.replace(/"/g, '&quot;')}" title="Hear the pronunciation" aria-label="Hear the pronunciation">🔊</button></div>
      ${EN ? (t.ex.match(/<code>.*?<\/code>/g) || []).map(f => `<p>${enFormula(f)}</p>`).join('') :`<div class="arname">${t.ar}</div><p>${t.ex}</p>`}<div class="def" lang="en">${t.def}</div></div>`;
  }

  function render() {
    const words = norm(q.value).split(/\s+/).filter(Boolean);
    const shown = terms.filter(t => (group === 'all' || t.g === group) && words.every(w => t.text.includes(w)));
    list.innerHTML = G.groups.map(([id, label]) => {
      const inGroup = shown.filter(t => t.g === id);
      return inGroup.length ? `<h2>${label} <small>(${inGroup.length})</small></h2><div class="terms-grid">${inGroup.map(card).join('')}</div>` : '';
    }).join('') || '<div class="card yellow"><p>No term matches this word. Try another word, or choose “All”.</p></div>';
    count.textContent = `${shown.length} of ${terms.length} terms`;
  }

  filters.innerHTML = [['all', 'All']].concat(G.groups)
    .map(([id, label]) => `<button class="btn small${id === 'all' ? ' yellow' : ''}" data-g="${id}" aria-pressed="${id === 'all'}">${label}</button>`).join('');
  filters.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    group = b.dataset.g;
    filters.querySelectorAll('button').forEach(x => { x.classList.toggle('yellow', x === b); x.setAttribute('aria-pressed', x === b); });
    render();
  });
  q.addEventListener('input', render);

  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-say]');
    if (!b) return;
    if (!window.speechSynthesis) { alert('This browser does not support speech.'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(b.dataset.say.replace(/\(.*?\)/g, '').replace(/[\/]/g, ', '));
    u.lang = 'en-US'; u.rate = 0.85;
    speechSynthesis.speak(u);
  });

  render();
})();
