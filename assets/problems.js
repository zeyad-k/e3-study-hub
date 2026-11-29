/* Numeric exercise generators. Each returns {text, answer, unit, solution}. rnd(lo, hi, digits) gives new data every time. */
const rnd = (lo, hi, d) => +(lo + Math.random() * (hi - lo)).toFixed(d);
const f = (v, d = 3) => v.toFixed(d);
const PROBLEMS = [
{ name: 'السعة الحرارية', make() { const m = rnd(0.5, 1.1, 2); return {
  text: `m_hot = ${m} kg/s. احسب C_hot.`, answer: 1.005 * m, unit: 'kW/K', solution: `C_hot = 1.005 × ${m} = ${f(1.005 * m)}` }; } },
{ name: 'نسبة السعات C_r', make() { const mh = rnd(0.5, 1.1, 2), mc = rnd(0.2, 0.4, 2), p = E3.parts(mh, mc, 138); return {
  text: `m_hot = ${mh} kg/s، m_cold = ${mc} kg/s. احسب C_r.`, answer: p.Cr, unit: '', solution: `C_hot = ${f(p.Ch)}, C_cold = ${f(p.Cc)}\nC_r = C_min/C_max = ${f(p.Cmin)}/${f(p.Cmax)} = ${f(p.Cr)}` }; } },
{ name: 'NTU', make() { const c = rnd(0.5, 1.2, 2), A = rnd(1.2, 2.6, 1); return {
  text: `U = 1.2 kW/m²K، A = ${A} m²، C_min = ${c} kW/K. احسب NTU.`, answer: 1.2 * A / c, unit: '', solution: `NTU = 1.2 × ${A} / ${c} = ${f(1.2 * A / c)}` }; } },
{ name: 'الفعالية ε', make() { const n = rnd(1, 3.5, 1), cr = rnd(0.3, 0.9, 2), z = Math.exp(-n * (1 - cr)), e = (1 - z) / (1 - cr * z); return {
  text: `NTU = ${n}، C_r = ${cr} (counter-flow). احسب ε.`, answer: e, unit: '', solution: `z = exp(−${n}×(1−${cr})) = ${f(z, 4)}\nε = (1−z)/(1−C_r·z) = ${f(e, 4)}` }; } },
{ name: 'Q كاملة', make() { const mh = rnd(0.5, 1.1, 2), mc = rnd(0.22, 0.38, 2), T = rnd(126, 150, 0), p = E3.parts(mh, mc, T); return {
  text: `A = 1.7 m²، m_hot = ${mh}، m_cold = ${mc} kg/s، T_hot,in = ${T}°C. احسب Q.`, answer: p.Q, unit: 'kW',
  solution: `C_hot = ${f(p.Ch)}, C_cold = ${f(p.Cc)}, C_min = ${f(p.Cmin)}, C_r = ${f(p.Cr, 4)}\nNTU = 2.04/${f(p.Cmin)} = ${f(p.NTU, 4)}\nε = ${f(p.eps, 4)}\nQ = ε·C_min·(T−25) = ${f(p.Q, 2)} kW` }; } },
{ name: 'Coded variable', make() { const m = rnd(0.4, 1.15, 2); return {
  text: `حدود m_hot من 0.35 لـ 1.20 kg/s. القيمة ${m} تساوي كام coded؟`, answer: (m - 0.775) / 0.425, unit: '', abs: 0.01, solution: `x = (${m} − 0.775)/0.425 = ${f((m - 0.775) / 0.425)}` }; } },
{ name: 'تقييم سطح خطي', make() { const a = rnd(-0.8, 0.8, 1), b = rnd(-0.8, 0.8, 1), c = rnd(-0.8, 0.8, 1), q = 67.65 + 21.14 * a + 7.71 * b + 13.47 * c; return {
  text: `السطح الخطي: Q = 67.65 + 21.14·x1 + 7.71·x2 + 13.47·x3. احسب Q عند x1 = ${a}، x2 = ${b}، x3 = ${c}.`, answer: q, unit: 'kW', solution: `Q = 67.65 + 21.14×(${a}) + 7.71×(${b}) + 13.47×(${c}) = ${f(q, 2)}` }; } },
{ name: 'الخطأ النسبي', make() { const ref = rnd(65, 75, 2), val = +(ref * (1 - rnd(0.005, 0.06, 3))).toFixed(2), e = (val - ref) / ref * 100; return {
  text: `المرجع ${ref} kW والتقريب ${val} kW. احسب الخطأ النسبي % (بالإشارة).`, answer: e, unit: '%', abs: 0.05, solution: `100×(${val} − ${ref})/${ref} = ${f(e, 2)}%` }; } },
{ name: 'Sensitivity بالفرق المركزي', make() { const m = rnd(0.7, 0.9, 2), h = +(0.01 * m).toFixed(4), up = +E3.Q(m + h, 0.28, 138).toFixed(3), dn = +E3.Q(m - h, 0.28, 138).toFixed(3), q0 = +E3.Q(m, 0.28, 138).toFixed(3), s = m / q0 * (up - dn) / (2 * h); return {
  text: `عند m_hot = ${m}: Q = ${q0}، وQ(m+Δ) = ${up}، وQ(m−Δ) = ${dn}، وΔ = ${h}. احسب S.`, answer: s, unit: '', solution: `dQ/dm = (${up} − ${dn})/(2×${h}) = ${f((up - dn) / (2 * h), 2)}\nS = (${m}/${q0}) × dQ/dm = ${f(s)}` }; } },
{ name: 'RSA sigma', make() { const g = [rnd(35, 55, 0), rnd(40, 60, 0), rnd(0.5, 0.8, 2)], s = [0.16, 0.03, 6], t = g.map((v, i) => v * s[i]), sd = Math.hypot(...t); return {
  text: `المشتقات: ${g[0]} و${g[1]} و${g[2]}، والانحرافات: σ = 0.16 و0.03 و6. المدخلات مستقلة. احسب σ_Q من الدرجة الأولى.`, answer: sd, unit: 'kW', solution: `g′σ: ${t.map(v => f(v)).join(' , ')}\nσ_Q = √(مجموع المربعات) = ${f(sd)} kW` }; } },
{ name: 'RSA mean', make() { const g0 = rnd(68, 74, 2), h = [rnd(-90, -40, 0), rnd(-120, -60, 0), 0], s = [0.16, 0.03, 6], mu = g0 + 0.5 * h.reduce((a, v, i) => a + v * s[i] * s[i], 0); return {
  text: `g(Z̄) = ${g0}، المشتقات التانية: ${h[0]} و${h[1]} و0، والانحرافات 0.16 و0.03 و6. احسب متوسط الـ RSA.`, answer: mu, unit: 'kW', abs: 0.05, solution: `μ = ${g0} + ½[(${h[0]})(0.16²) + (${h[1]})(0.03²) + 0] = ${f(mu, 3)} kW` }; } },
{ name: 'خطأ Monte Carlo المعياري', make() { const sd = rnd(6, 12, 1), N = [400, 2500, 10000, 20000][Math.floor(Math.random() * 4)], e = sd / Math.sqrt(N); return {
  text: `σ_Q = ${sd} kW وN = ${N}. احسب الخطأ المعياري للمتوسط.`, answer: e, unit: 'kW', solution: `σ/√N = ${sd}/√${N} = ${f(e, 4)} kW` }; } }
];
if (typeof module !== 'undefined') module.exports = { PROBLEMS };
