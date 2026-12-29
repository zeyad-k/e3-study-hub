/* Shared helpers: navigation, theme, saved progress, confetti, heat-exchanger model. */
const Store = {
  get(k, d) { try { const v = localStorage.getItem('e3hub.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('e3hub.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
};

(function () {
  const saved = Store.get('theme', null);
  const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();

const PAGES = [
  ['index.html', '🏠 Home'], ['lessons.html', '📚 Lessons'], ['lab.html', '🧪 Lab'],
  ['glossary.html', '📔 Glossary A'], ['slides.html', '🎤 Presentation practice'], ['quiz.html', '🎯 Quiz'], ['cards.html', '🃏 Oral questions'],
  ['practice.html', '🧮 Problems'], ['summary.html', '⚡ Summary'], ['guide.html', '📖 Detailed explanation'], ['course.html', '🗺️ Course story'],
  ['b-index.html', '🅱️ Part B (oral)'], ['roadmap.html', '🧭 Course map'], ['project.html', '📝 Project'], ['a-pick.html', '🎯 Choose your topic A'], ['english.html', '🇬🇧 English practice']
];
const PAGES_B = [
  ['b-index.html', '🅱️ Home B'], ['b-exam.html', '🎓 Exam'], ['b-pick.html', '🎯 Choose your topic'], ['b-lessons.html', '📚 Lessons B'], ['b-glossary.html', '📔 Glossary B'], ['b-lab.html', '🧪 Lab B'],
  ['b-data.html', '📊 Exercise data'], ['b-quiz.html', '🎯 Quiz B'], ['b-cards.html', '🃏 Questions B'], ['b-summary.html', '⚡ Summary B'],
  ['roadmap.html', '🧭 Course map'], ['english.html', '🇬🇧 English practice'], ['index.html', '← Part A']
];

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav.top');
  if (!nav) return;
  const here = location.pathname.split('/').pop() || 'index.html';
  const list = here.startsWith('b-') ? PAGES_B : PAGES;
  nav.innerHTML = '<div class="in">' +
    list.map(p => `<a href="${p[0]}" class="${p[0] === here ? 'on' : ''}">${p[1]}</a>`).join('') +
    '<button class="btn small" id="themeBtn" title="Switch colours">🌓</button></div>';
  document.getElementById('themeBtn').onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    Store.set('theme', next);
    document.dispatchEvent(new Event('themechange'));
  };
});

function confetti(n = 60) {
  const colors = ['#ff5d8f', '#ffd23f', '#2ec4b6', '#7b5cff', '#ff8c42', '#2fbf71'];
  for (let i = 0; i < n; i++) {
    const el = document.createElement('i');
    el.className = 'confetti';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.background = colors[i % colors.length];
    el.style.animationDuration = 1.4 + Math.random() * 1.6 + 's';
    el.style.animationDelay = Math.random() * 0.3 + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3600);
  }
}

function shuffle(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

/* Multiple-choice block. The FIRST option in q.o is the correct one; options are shuffled on screen. */
function renderMCQ(host, q, onAnswer, label) {
  const box = document.createElement('div');
  box.innerHTML = `<p><b>${label ? label + ' ' : ''}${q.q}</b></p>`;
  const why = document.createElement('div');
  why.className = 'tip why';
  const buttons = shuffle(q.o.map((t, i) => ({ t, ok: i === 0 }))).map(o => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.innerHTML = o.t;
    b.dataset.ok = o.ok ? '1' : '0';
    b.onclick = () => {
      buttons.forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); });
      if (!o.ok) b.classList.add('wrong'); else confetti(18);
      why.innerHTML = (o.ok ? '✅ Correct! ' : '❌ Not that one. ') + q.w;
      if (q.eg && window.cardEgHTML) why.insertAdjacentHTML('beforeend', cardEgHTML(q.eg));
      why.classList.add('show');
      if (q.eg && window.cardEgBind) cardEgBind();
      if (onAnswer) onAnswer(o.ok);
    };
    return b;
  });
  buttons.forEach(b => box.appendChild(b));
  box.appendChild(why);
  host.appendChild(box);
}

/* Assignment E, dataset 3. Same equations as heat_exchanger_doe_model.m */
const E3 = {
  A: 1.7,
  muHot: 0.7872931506849316, sdHot: 0.15981296973510203,
  muCold: 0.28, sdCold: 0.03, muT: 138, sdT: 6,
  coef: [70.63558919824261, 20.88472757041769, 7.055929784676905, 10.80036148376556, 6.475312202603104,
    2.529818564409081, 0.5627540442852337, -8.869288595265433, -3.098523166914577, 2.559291732821135],
  parts(mh, mc, T) {
    const Ch = 1.005 * mh, Cc = 4.18 * mc, Cmin = Math.min(Ch, Cc), Cmax = Math.max(Ch, Cc);
    const Cr = Cmin / Cmax, NTU = 1.2 * this.A / Cmin, z = Math.exp(-NTU * (1 - Cr));
    const eps = Math.abs(1 - Cr) < 1e-8 ? NTU / (1 + NTU) : (1 - z) / (1 - Cr * z);
    return { Ch, Cc, Cmin, Cmax, Cr, NTU, eps, Q: eps * Cmin * (T - 25) };
  },
  Q(mh, mc, T) { return this.parts(mh, mc, T).Q; },
  surface(mh, mc, T) {
    const a = (mh - 0.775) / 0.425, b = (mc - 0.29) / 0.13, c = (T - 138) / 18, k = this.coef;
    return k[0] + k[1] * a + k[2] * b + k[3] * c + k[4] * a * b + k[5] * a * c + k[6] * b * c + k[7] * a * a + k[8] * b * b + k[9] * c * c;
  },
  rsa(delta) {
    /* as in the MATLAB script: sigma_i = standard deviations of the Task 4 samples */
    const Z = [this.muHot, this.muCold, this.muT], s = [0.16095220857300885, 0.029994053002903778, 6.012450659490349];
    const g = z => this.Q(z[0], z[1], z[2]);
    const g0 = g(Z); let mean = g0, v = 0;
    Z.forEach((zi, i) => {
      const h = delta * zi, up = Z.slice(), dn = Z.slice(); up[i] += h; dn[i] -= h;
      const d1 = (g(up) - g(dn)) / (2 * h), d2 = (g(up) - 2 * g0 + g(dn)) / (h * h);
      mean += 0.5 * d2 * s[i] * s[i]; v += d1 * d1 * s[i] * s[i];
    });
    return { mean, sd: Math.sqrt(v) };
  },
  /* seeded generator: repeatable, but NOT the MATLAB stream, so values differ slightly from the slides */
  monteCarlo(n, seed = 2026) {
    let a = seed >>> 0;
    const rand = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
    const model = new Float64Array(n), surf = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const mh = Math.max(0.1, this.muHot + this.sdHot * gauss());
      const mc = Math.max(0.1, this.muCold + this.sdCold * gauss());
      const T = Math.max(25, this.muT + this.sdT * gauss());
      model[i] = this.Q(mh, mc, T); surf[i] = this.surface(mh, mc, T);
    }
    return { model, surf };
  }
};

function meanStd(x) {
  let m = 0; for (const v of x) m += v; m /= x.length;
  let s = 0; for (const v of x) s += (v - m) * (v - m);
  return { mean: m, sd: Math.sqrt(s / (x.length - 1)) };
}
if (typeof module !== 'undefined') module.exports = { E3, meanStd };
