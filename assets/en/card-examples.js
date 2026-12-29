/* One example per flash card. Entries are either a reference ['A', topicId, index] / ['B', topicKey, index]
   to an example that already exists in a-topics.js / b-examples.js, or a new example object {k, t, ar, en}.
   k: 'ind' industrial / well known, 'be' back-end analogy, 'own' from your project. */
const CARD_EG_A = [
  ['A', 'proj', 2], ['A', 'uq', 3], ['A', 'proj', 0],
  { k: 'be', t: 'NTU is a size-to-workload ratio', ar: '', en: 'NTU is not the absolute size of the exchanger, it is its size relative to the duty. A sixteen-core server is plenty for a hundred requests per second and tiny for a hundred thousand.' },
  { k: 'be', t: 'min(capacity, demand) has a kink', ar: '', en: 'Throughput is the minimum of the capacity and the demand. At the point where the demand passes the capacity the bottleneck switches and the curve has a kink, as when the minimum capacity rate switches streams.' },
  ['A', 'uq', 2], ['A', 'uq', 0],
  { k: 'be', t: 'Fitting on a quiet month, deploying before Black Friday', ar: '', en: 'If we fit the traffic distribution on a quiet month, the model underestimates the peak. The same limits apply to a single year of data and to the independence assumption, so we must state them.' },
  ['A', 'doe', 1], ['A', 'doe', 3], ['A', 'doe', 2],
  { k: 'ind', t: 'Response surface methodology comes from the chemical industry', ar: '', en: 'Response surface methodology and the central composite design were developed in the nineteen fifties for chemical processes, to estimate the curvature with a small number of experiments.' },
  ['A', 'doe', 4],
  { k: 'be', t: 'A trend line of latency vs load', ar: '', en: 'When we add a trend line of latency against load in a spreadsheet, it is a least squares fit, the same equation that gives the coefficients of the response surface.' },
  { k: 'be', t: 'Feature scaling before regression', ar: '', en: 'Before training a model we scale the features so that a large unit, such as bytes, does not dominate a small one, such as milliseconds. This is why we use coded variables between minus one and one.' },
  { k: 'be', t: '100 % coverage does not mean no bugs', ar: '', en: 'One hundred percent test coverage only says that the code was executed, not that it is correct. A high R-squared likewise describes the points used for the fit, and says nothing about the others.' },
  ['B', 'ml', 0],
  ['B', 'ml', 2], ['A', 'mc', 1], ['A', 'mc', 2],
  { k: 'be', t: 'Replay the same traffic in an A/B comparison', ar: '', en: 'When we compare two versions of a service we replay the same requests, so that the difference comes from the code and not from random load. This is why the model and the surface use the same samples.' },
  ['A', 'doe', 0],
  ['A', 'rsa', 2],
  { k: 'be', t: 'Local vs global: tune around the current value, or scan the range', ar: '', en: 'A local sensitivity changes the cache TTL around its current value. A global one scans the whole range, because a parameter can be irrelevant in normal traffic and decisive at the peak.' },
  ['A', 'rsa', 3], ['A', 'rsa', 0],
  { k: 'ind', t: 'Linear risk approximations underestimate the tails', ar: '', en: 'In finance, a delta-normal risk estimate of a portfolio with options underestimates the risk because it neglects the curvature. It is the same reason why the RSA standard deviation is below the reference.' },
  { k: 'be', t: 'Micro-benchmark step size', ar: '', en: 'If we change a parameter by a tiny amount, the effect is buried in the run-to-run noise of the benchmark, and if we change it too much we leave the linear region. We need a middle step and we check with two.' },
  { k: 'be', t: 'Independence is an assumption: shared dependencies', ar: '', en: 'The sum of variances assumes independence. If three services depend on the same database, a slow database affects all of them together and the real variance is larger, so we must state the assumption.' },
  ['A', 'proj', 3]
];

const CARD_EG_B = [
  ['B', 'strat', 1], ['B', 'strat', 0], ['B', 'strat', 2], ['B', 'strat', 4], ['B', 'strat', 3],
  { k: 'be', t: 'Production metrics vs a controlled load test', ar: '', en: 'In staging we control and repeat the load, as in a designed experiment. In production we only observe, so we must check that our data cover the conditions that matter.' },
  { k: 'be', t: 'A queueing formula vs a forecasting model', ar: '', en: 'A queueing formula, which is knowledge-based, can predict the performance of a new product, while a model trained on last year traffic needs a similar history.' },
  ['B', 'fdd', 0], ['B', 'fdd', 2],
  { k: 'be', t: 'Checksums and RAID parity', ar: '', en: 'Redundancy is the basis of fault detection: checksums and RAID parity reveal corrupted data because extra information is compared. Without redundancy there is nothing to compare with.' },
  ['B', 'fdd', 3],
  { k: 'be', t: 'Three kinds of failures in a service', ar: '', en: 'A gradual parameter change is a growing memory leak. A structural change is a removed dependency or a configuration change. A sensor fault is a stopped monitoring agent.' },
  { k: 'be', t: 'Alerting: rules, classifiers or anomaly detection', ar: '', en: 'With a model and an SLO we use threshold rules. With labelled past incidents we train a classifier. With only normal metrics we use anomaly detection.' },
  ['B', 'fdd', 4],
  { k: 'be', t: 'Burn rate = error rate / SLO threshold', ar: '', en: 'In site reliability engineering the burn rate is the error rate divided by the allowed rate. Above one we are consuming the error budget too fast and an alert fires. It is the same as the normalised residual.' },
  ['B', 'pca', 2],
  ['B', 'dr', 0],
  { k: 'ind', t: 'Sensor fusion: GPS and accelerometer', ar: '', en: 'A phone or an aircraft combines GPS and accelerometer data, weighting each by the inverse of its variance. The more accurate one gets a larger weight, and the result is more accurate than either. This is the logic of the inverse covariance in reconciliation.' },
  { k: 'be', t: 'Voting among replicas reduces the error', ar: '', en: 'When we read from three replicas and take the average or the majority, the error decreases because there is extra information. This is why reconciliation reduces the variance.' },
  ['B', 'dr', 3],
  { k: 'be', t: 'A reconciliation job alerts only on gaps that noise cannot explain', ar: '', en: 'A nightly job that compares counters does not alert on every gap, because small timing differences are normal. It computes the gap that the noise can explain, and alerts above it. This is the chi-square test.' },
  { k: 'be', t: 'Only independent invariants count', ar: '', en: 'If three checks of a pipeline test the same invariant twice, there are only two independent checks. The degrees of freedom equal the number of independent constraints, the rank.' },
  { k: 'be', t: 'A green CI is not proof of no bugs', ar: '', en: 'A green build means that there is no evidence of a failure, not a guarantee that there are none. A passed chi-square test is the same: small errors can pass.' },
  ['B', 'dr', 2],
  { k: 'be', t: 'git bisect: eliminate one at a time', ar: '', en: 'To find the commit that broke something we eliminate candidates one at a time with git bisect. Serial elimination works the same way: we remove one measurement at a time and see which one lowers the statistic the most.' },
  { k: 'be', t: 'Measured, derived and unobservable quantities', ar: '', en: 'In observability some values are measured, some can be derived from others, such as errors equal total minus success, and some cannot be known because nothing is logged. This is the classification of the variables.' },
  { k: 'be', t: 'Infer a missing counter from the balance', ar: '', en: 'If the retry counter does not exist, we can compute it from the balance: attempts minus unique requests. It is an unmeasured but observable variable, and we eliminate it by projecting the equations.' },
  { k: 'ind', t: 'Energy balances are nonlinear', ar: '', en: 'Energy balances in a steam plant contain products of flow and enthalpy, so they are nonlinear. We solve them iteratively, linearising at each step as in the Newton method, which is the approach used for plant data.' },
  ['B', 'dr', 1],
  { k: 'be', t: 'Three cheap counters instead of one expensive meter', ar: '', en: 'Instead of buying one expensive and accurate meter, we use three cheap counters of the same quantity and reconcile them with the balance. The reconciled result can be close to the accuracy of the expensive one.' },
  { k: 'be', t: 'Reconciliation assumes steady state', ar: '', en: 'During a deploy or a spike the counters lag behind each other, and the gap is a delay, not a sensor error. Assuming steady state would wrongly read it as a gross error.' },
  ['B', 'pca', 0], ['B', 'pca', 3],
  { k: 'be', t: 'Bytes and milliseconds in the same vector', ar: '', en: 'If bytes and milliseconds are in the same vector without scaling, the bytes, which are huge numbers, dominate the first component. We must standardise so that the unit does not decide the result.' },
  { k: 'ind', t: 'Height and weight: one "size" axis', ar: '', en: 'Height and weight are correlated, so the first axis, the body size, explains most of the variance, and the second one, slim against heavy, explains the rest. The axes are orthogonal and uncorrelated.' },
  { k: 'be', t: 'The first axis is often the overall load', ar: '', en: 'In server metrics the first axis is often the overall load and it explains most of the variance. The eigenvalue is the number that tells how much variance lies on that axis.' },
  { k: 'ind', t: 'JPEG compression: keep enough components', ar: '', en: 'Image compression keeps the most important components and discards the rest. The image quality corresponds to the variance that we keep, as when we choose k from the scree plot or from ninety to ninety-five percent.' },
  { k: 'be', t: 'Loadings tell what the axis is made of', ar: '', en: 'The loadings say that the load axis is made of the CPU, the load average and the latency, and the score tells where each host lies on it. This is how we interpret a component.' },
  { k: 'ind', t: 'A daily cycle is not linear', ar: '', en: 'A daily cycle plotted as sine against cosine is a circle. PCA is linear, so it cannot flatten it onto one axis, and with uncorrelated variables there is nothing to compress.' },
  ['B', 'pca', 1],
  { k: 'be', t: 'Regression on collinear metrics', ar: '', en: 'The CPU and the load average move together, so the regression coefficients are unstable. Principal component regression uses independent components instead of the correlated variables.' },
  { k: 'be', t: 'High CPU is normal only if traffic is high', ar: '', en: 'Ninety percent CPU is normal with high traffic and abnormal with low traffic. The Euclidean distance looks at each variable separately and misses it, while the Mahalanobis distance accounts for the correlation.' },
  { k: 'be', t: 'A 5 % threshold means thousands of false alarms', ar: '', en: 'A five percent threshold flags one in twenty normal points. With one measurement per second that is over four thousand false alarms a day, so we use one percent or less and a persistence rule.' },
  ['B', 'ctx', 1],
  { k: 'be', t: 'Spam filter, latency forecast, user segments', ar: '', en: 'Classification decides whether an email is spam. Regression forecasts a latency value. Clustering groups users without labels.' },
  { k: 'be', t: 'Alerts: precision and recall', ar: '', en: 'Recall is the share of the real incidents that we caught. Precision is the share of the alerts that were real. False alarms lower the precision and missed incidents lower the recall.' },
  ['B', 'ctx', 2], ['B', 'ml', 1], ['B', 'ml', 0],
  { k: 'be', t: 'Tests tuned to pass staging', ar: '', en: 'Overfitting is like code tuned to pass exactly the staging tests and then failing in production. Underfitting is like a rule so coarse that it catches nothing.' },
  { k: 'be', t: 'More diverse tests, simpler code', ar: '', en: 'To reduce overfitting we use more and more varied data, a simpler model and validation, just as we write varied tests and simpler code so that we do not pass by accident.' },
  ['B', 'ml', 2],
  { k: 'be', t: 'Rolling-window backtesting', ar: '', en: 'For time series, cross-validation uses a rolling window: train on weeks one to four, test on week five and slide. It keeps the time order so that no information leaks from the future.' },
  ['B', 'ctx', 4],
  { k: 'ind', t: 'Physics beats a black box when variables are few', ar: '', en: 'For an air-cooled condenser or a car radiator, with only two variables a physical formula beats a black box, but with all the variables and plenty of data, the data-driven model wins.' },
  ['B', 'ml', 4],
  { k: 'be', t: 'You cannot zip random data', ar: '', en: 'A file of random bytes cannot be compressed, because there is no redundancy. PCA on uncorrelated data is the same: every component has a similar variance and nothing can be summarised.' },
  { k: 'be', t: 'AI writes the code, you own the review', ar: '', en: 'A coding assistant writes code, but we review it, test it and explain why it works in the pull request. If we do not understand what we present, the tool is indeed better than us.' }
];

/* resolve a reference or an inline example */
function cardEgResolve(entry) {
  if (!entry) return null;
  if (!Array.isArray(entry)) return entry;
  const [src, key, i] = entry;
  if (src === 'A') { const t = ATOPICS.find(x => x.id === key); return t && t.eg ? t.eg[i] : null; }
  return (B_EG[key] || [])[i] || null;
}

function cardEgHTML(entry) {
  const e = cardEgResolve(entry);
  if (!e) return '';
  const lab = { ind: ['🏭', 'Industrial / famous', 'pink'], be: ['💻', 'Back-end', 'teal'], own: ['🔥', 'From your project', 'yellow'] }[e.k] || ['🔥', 'Example', 'yellow'];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<div class="egbox"><p><span class="tag ${lab[2]}">${lab[0]} ${lab[1]}</span> <b>${esc(e.t)}</b></p><p>${e.ar}</p><div class="say">${esc(e.en)}</div><button class="btn small" id="egSpeak" data-t="${esc(e.en).replace(/"/g, '&quot;')}">🔊 Listen</button></div>`;
}

function cardEgBind() {
  const b = document.getElementById('egSpeak');
  if (!b || !window.speechSynthesis) return;
  b.onclick = ev => {
    ev.stopPropagation();
    const s = window.speechSynthesis; if (s.speaking) { s.cancel(); return; }
    const u = new SpeechSynthesisUtterance(b.dataset.t); u.lang = 'en-US'; u.rate = 0.9;
    const v = s.getVoices().find(x => /^en(-|_)US/i.test(x.lang)) || s.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v;
    s.speak(u);
  };
}
