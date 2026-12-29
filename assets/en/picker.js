/* Shared engine for the oral-topic picker pages (a-pick.html, b-pick.html).
   Each page sets window.PICK_CFG = { topics, eg, key } before loading this file. */
(function () {
  const CFG = window.PICK_CFG, TOPICS = CFG.topics, EG = CFG.eg || {};
  const ready = Store.get(CFG.key + 'Ready', {});
  let cur = Store.get(CFG.key + 'Cur', null);
  let slideIdx = 0, mode = 'study', timer = null, secs = 300;
  const synth = window.speechSynthesis;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function speak(text, btn) {
    if (!synth) return;
    if (synth.speaking) { synth.cancel(); if (btn && btn.dataset.on) { delete btn.dataset.on; btn.textContent = btn.dataset.label; return; } }
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.9;
    const v = synth.getVoices().find(x => /^en(-|_)US/i.test(x.lang)) || synth.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v;
    if (btn) { btn.dataset.on = 1; btn.dataset.label = btn.dataset.label || btn.textContent; btn.textContent = '⏹️ Stop'; u.onend = u.onerror = () => { delete btn.dataset.on; btn.textContent = btn.dataset.label; }; }
    synth.speak(u);
  }

  function drawGrid() {
    const g = document.getElementById('grid');
    g.innerHTML = TOPICS.map(t => `<button class="pcard ${cur === t.id ? 'on' : ''}" data-id="${t.id}"><span class="ico">${t.icon}</span><h3>${esc(t.title)}</h3><span class="tag ${t.tone}">${t.tag}</span> <span class="tag">${t.level}</span>${ready[t.id] ? '<span class="ready">✅</span>' : ''}</button>`).join('');
    g.querySelectorAll('.pcard').forEach(b => b.onclick = () => choose(b.dataset.id, true));
  }

  function choose(id, scroll) {
    cur = id; slideIdx = 0; stopTimer(); secs = 300;
    Store.set(CFG.key + 'Cur', id); history.replaceState(null, '', '#' + id);
    drawGrid(); drawPanel();
    if (scroll) document.getElementById('panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function slideHTML(t) {
    const s = t.slides[slideIdx], study = mode === 'study';
    return `<div class="slide"><h3>${esc(s.t)}</h3><ul>${s.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="dots">${t.slides.map((_, i) => `<i class="${i === slideIdx ? 'on' : ''}" data-i="${i}"></i>`).join('')}</div>
    <div class="row" style="justify-content:center"><button class="btn small" id="prev">← Previous</button><b>${slideIdx + 1} / ${t.slides.length}</b><button class="btn small yellow" id="next">Next →</button></div>
    ${study ? `<div class="card" style="margin-top:14px"><h4>🎤 Say this (≈ one minute)</h4><div class="say">${esc(s.say)}</div><button class="btn small" id="listen">🔊 Listen</button>
    ${s.ar ? `<h4>📖 In Arabic</h4><p>${s.ar}</p>` : ''}
    <h4>❓ The “why?” questions you may get</h4>${s.why.map(w => `<details class="qrow"><summary>${esc(w[0])}</summary><div class="say">${esc(w[1])}</div></details>`).join('')}</div>` : '<p class="tip" style="text-align:center">Presentation mode: speak without looking at the text 😎. Switch to study mode to see the answer.</p>'}`;
  }

  function egHTML(t) {
    const list = t.eg || EG[t.id] || [];
    if (!list.length) return '';
    const lab = { ind: ['🏭', 'Industrial / famous', 'pink'], be: ['💻', 'Back-end', 'teal'], own: ['🔥', 'From your project', 'yellow'] };
    return `<section class="card"><h3>🌍 Examples that make the idea clear</h3><p class="tip">Use one example in your presentation: examples show the lecturer that you understand and have not just memorised.</p>` +
      list.map(e => { const l = lab[e.k] || lab.own; return `<details class="qrow"><summary><span class="tag ${l[2]}">${l[0]} ${l[1]}</span> ${esc(e.t)}</summary><p>${e.ar}</p><div class="say">${esc(e.en)}</div><button class="btn small lq" data-t="${esc(e.en).replace(/"/g, '&quot;')}">🔊 Listen</button></details>`; }).join('') + '</section>';
  }

  function drawPanel() {
    const host = document.getElementById('panel');
    const t = TOPICS.find(x => x.id === cur);
    if (!t) { host.innerHTML = '<div class="card"><p style="text-align:center">👆 Click a topic above and everything appears here.</p></div>'; return; }
    const all = t.slides.map((s, i) => `Point ${i + 1}: ${s.t.replace(/^\d+\.\s*/, '')}\n${s.say}`).join('\n\n');
    host.innerHTML = `
    <h2>2️⃣ ${t.icon} ${esc(t.title)}</h2>
    <section class="card ${t.tone}"><h3>🤔 Why choose it?</h3><p>${t.pick}</p><p class="warn"><b>Watch out:</b> ${t.risk}</p><p class="tip"><b>The idea in two lines:</b> ${t.core}</p></section>

    <section><h3>🖼️ The 5 points / slides</h3>
    <div class="tabs"><button class="btn small ${mode === 'study' ? 'on' : ''}" data-m="study">📖 Study</button><button class="btn small ${mode === 'present' ? 'on' : ''}" data-m="present">🎬 Present (without text)</button></div>
    <div id="viewer">${slideHTML(t)}</div></section>

    ${egHTML(t)}

    <section class="card"><h3>⏱️ 5-minute rehearsal</h3>
    <div class="timer" id="timer">5:00</div>
    <div class="row" style="justify-content:center"><button class="btn teal" id="tstart">▶️ Start</button><button class="btn" id="treset">↺ Restart</button></div>
    <p class="tip" style="text-align:center">Say one point per minute. If you finish more than 20 seconds early or late, shorten or expand.</p></section>

    <section class="card full"><h3>📝 Full text (to copy and build the PowerPoint)</h3>
    <pre id="fulltext">${esc(all)}</pre>
    <div class="row"><button class="btn small yellow" id="copy">📋 Copy</button><button class="btn small" id="listenAll">🔊 Hear all 5 minutes</button></div></section>

    <section class="card violet"><h3>🔧 ${esc(t.applyTitle || '“How would I apply it to monitoring?” (a very likely question)')}</h3>
    <div class="say">${esc(t.apply.en)}</div><p>${t.apply.ar}</p><button class="btn small" id="listenApply">🔊 Listen</button></section>

    <section class="card"><h3>❓ Likely questions (answer out loud first)</h3>
    <div class="row"><button class="btn small pink" id="rand">🎲 Random question</button></div>
    <div id="rq"></div>
    ${t.qs.map((q, i) => `<details class="qrow"><summary>${i + 1}. ${esc(q[0])} <span class="hint">(${q[2]})</span></summary><div class="say">${esc(q[1])}</div><button class="btn small lq" data-t="${esc(q[1]).replace(/"/g, '&quot;')}">🔊 Listen</button></details>`).join('')}</section>

    <section class="card teal"><h3>🧪 ${t.ex.title}</h3>
    <ol>${t.ex.steps.map(x => `<li>${x}</li>`).join('')}</ol>
    <div class="say">${esc(t.ex.say)}</div>
    <p>${t.ex.links.map(l => `<a class="btn small" href="${l[0]}">${l[1]}</a>`).join(' ')}</p></section>

    <section class="card green"><h3>🪤 Common mistakes</h3><ul>${t.pit.map(x => `<li>${x}</li>`).join('')}</ul></section>

    <section class="card"><h3>✅ Ready?</h3>
    <p>Mark the topic when you can explain it in 5 minutes without notes and answer its questions.</p>
    <button class="btn green" id="rdy">${ready[t.id] ? '↩️ Not ready yet' : '✅ I am ready on this topic'}</button></section>`;

    host.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { mode = b.dataset.m; drawPanel(); });
    bindViewer(t);
    document.getElementById('copy').onclick = e => { navigator.clipboard && navigator.clipboard.writeText(all); e.target.textContent = '✔️ Copied'; };
    document.getElementById('listenAll').onclick = e => speak(t.slides.map(s => s.say).join(' '), e.currentTarget);
    document.getElementById('listenApply').onclick = e => speak(t.apply.en, e.currentTarget);
    host.querySelectorAll('.lq').forEach(b => b.onclick = e => speak(b.dataset.t, e.currentTarget));
    document.getElementById('rand').onclick = () => {
      const q = t.qs[Math.floor(Math.random() * t.qs.length)];
      document.getElementById('rq').innerHTML = `<div class="card yellow"><p class="ltr"><b>${esc(q[0])}</b></p><details><summary>Reveal the answer</summary><div class="say">${esc(q[1])}</div></details></div>`;
    };
    document.getElementById('rdy').onclick = () => { if (ready[t.id]) delete ready[t.id]; else { ready[t.id] = 1; confetti(40); } Store.set(CFG.key + 'Ready', ready); drawGrid(); drawPanel(); };
    document.getElementById('tstart').onclick = toggleTimer;
    document.getElementById('treset').onclick = () => { stopTimer(); secs = 300; showTime(); };
  }

  function bindViewer(t) {
    const v = document.getElementById('viewer');
    const go = n => { slideIdx = (n + t.slides.length) % t.slides.length; v.innerHTML = slideHTML(t); bindViewer(t); };
    v.querySelector('#prev').onclick = () => go(slideIdx - 1);
    v.querySelector('#next').onclick = () => go(slideIdx + 1);
    v.querySelectorAll('.dots i').forEach(d => d.onclick = () => go(+d.dataset.i));
    const l = v.querySelector('#listen'); if (l) l.onclick = e => speak(t.slides[slideIdx].say, e.currentTarget);
  }

  function showTime() { const el = document.getElementById('timer'); if (el) el.textContent = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0'); }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } const b = document.getElementById('tstart'); if (b) b.textContent = '▶️ Start'; }
  function toggleTimer() {
    if (timer) { stopTimer(); return; }
    document.getElementById('tstart').textContent = '⏸️ Pause';
    timer = setInterval(() => {
      secs--; showTime();
      const used = 300 - secs, t = TOPICS.find(x => x.id === cur);
      const target = Math.min(t.slides.length - 1, Math.floor(used / 60));
      if (target !== slideIdx) { slideIdx = target; const v = document.getElementById('viewer'); v.innerHTML = slideHTML(t); bindViewer(t); }
      if (secs <= 0) { stopTimer(); confetti(30); }
    }, 1000);
  }

  const fromHash = location.hash.slice(1);
  if (TOPICS.some(t => t.id === fromHash)) cur = fromHash;
  drawGrid(); drawPanel();
})();
