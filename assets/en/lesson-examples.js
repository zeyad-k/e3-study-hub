/* Examples shown at the end of every lesson (lessons.html = Part A, b-lessons.html = Part B).
   k: 'ind' industrial / well known, 'be' back-end analogy, 'own' from your project. */
const LESSON_EG_A = [
  /* 1: the device and the problem */
  [
    { k: 'ind', t: 'Heat exchangers are everywhere', ar: '', en: 'A car radiator, an air conditioner condenser, an aircraft oil cooler and a milk pasteuriser are all heat exchangers, and the same equations describe them.' },
    { k: 'be', t: 'Report a distribution, like p50 and p99', ar: '', en: 'We never report a single latency number. We report the median and the ninety-ninth percentile, because the load changes. In the same way the heat duty is a mean and a standard deviation, not one number.' },
    { k: 'own', t: 'Why 71.6 kW alone is not an answer', ar: '', en: 'At the mean inputs the heat duty is seventy-one point six kilowatts, but with the input variability it is seventy point two plus or minus nine. Reporting only seventy-one point six hides about thirteen percent of uncertainty.' }
  ],
  /* 2: the model */
  [
    { k: 'ind', t: 'Water-to-water exchangers in a data centre', ar: '', en: 'Large data centres cool the servers with water through heat exchangers. Seventy kilowatts is roughly the heat of seven server racks, so the exchanger in the project has a realistic size.' },
    { k: 'be', t: 'The slowest stage sets the throughput', ar: '', en: 'In a pipeline with three stages of five hundred, two hundred and eight hundred requests per second, the output is two hundred. The weaker stream, the minimum capacity rate, similarly sets the maximum heat that can move.' },
    { k: 'be', t: 'min() makes a kink in the curve', ar: '', en: 'A service switches between being limited by the processor and being limited by the network. At the switching point the performance curve has a kink, like the one at equal capacity rates in the model.' }
  ],
  /* 3: Task 1 */
  [
    { k: 'be', t: 'Why Normal works here and not for latency', ar: '', en: 'Latency is positive and skewed, so we would use gamma or lognormal. Here the mean flow is about five standard deviations above zero and almost symmetric, so a normal distribution fits well.' },
    { k: 'ind', t: 'Weibull for lifetimes, lognormal for repair times', ar: '', en: 'Reliability engineers use the Weibull distribution for times to failure and the lognormal for repair times. The nature of the variable suggests the candidates, then we compare the log-likelihood.' },
    { k: 'own', t: 'How much better is 151.4 than 145.9?', ar: '', en: 'A difference of five point five in log-likelihood means the data are about two hundred and forty-five times more likely under the normal distribution. Both have two parameters, so the comparison is fair.' }
  ],
  /* 4: Tasks 2 and 3 */
  [
    { k: 'ind', t: 'Crash tests are simulated, then summarised', ar: '', en: 'A car crash simulation takes hours, so engineers run a small number of carefully chosen cases and fit a surrogate equation to explore the design quickly. It is the same idea as the twenty points.' },
    { k: 'be', t: 'Twenty load tests instead of a grid', ar: '', en: 'To understand how threads, cache size and payload affect latency, a grid with ten values each needs one thousand tests. Twenty well-spread tests are enough to fit an approximate equation.' },
    { k: 'own', t: 'Is the extra accuracy worth the extra terms?', ar: '', en: 'From the bilinear surface at point nine eight to the quadratic at point nine nine eight, the gain is about point zero one eight, above our threshold of point zero zero five, so the three extra terms are worth it.' }
  ],
  /* 5: Task 4 */
  [
    { k: 'ind', t: 'Banks measure risk with Monte Carlo', ar: '', en: 'Banks estimate the value at risk by generating thousands of market scenarios and computing the portfolio loss in each. We do the same: generate inputs, compute the output and extract the mean and spread.' },
    { k: 'be', t: 'Flaky tests come from unseeded randomness', ar: '', en: 'A test that uses randomness without a seed passes once and fails the next time. Fixing the seed makes anyone who runs the code get exactly the same numbers, which the delivery requires.' },
    { k: 'own', t: 'Is the 0.68 kW gap luck or real?', ar: '', en: 'The standard error of the mean is about point zero six kilowatts. The gap of point six eight between the model and the surface is about ten times larger, so it is a real approximation error, not luck.' }
  ],
  /* 6: Tasks 5 and 6 */
  [
    { k: 'ind', t: 'A tornado chart ranks the inputs', ar: '', en: 'Engineers draw a tornado chart, with bars ordered by the effect of each parameter on the result, to decide where to focus the effort. The sensitivities of the project are the same idea with numbers.' },
    { k: 'be', t: 'Sensitivity is not the same as contribution', ar: '', en: 'A configuration flag may be very sensitive but changes once a year, while the traffic is less sensitive but changes every second, so the traffic explains the latency spread. This is why the hot flow rate explains seventy-seven percent of the variance with a sensitivity of only point five one.' },
    { k: 'own', t: 'Seven evaluations versus twenty thousand', ar: '', en: 'The sensitivity method needs seven evaluations, about twenty-eight hundred times fewer than the Monte Carlo run. The price is a standard deviation that is five point four percent lower.' }
  ]
];

const LESSON_EG_B = [
  /* 1: monitoring idea and design */
  [
    { k: 'ind', t: 'Oil-life monitor instead of a fixed 10,000 km', ar: '', en: 'Modern cars estimate the oil life from the actual use, such as temperature and short trips, instead of a fixed distance. This is condition-based maintenance: the condition decides, not the calendar.' },
    { k: 'be', t: 'Alert on the residual, not the raw metric', ar: '', en: 'Eighty percent processor load is normal at peak time and wrong at four in the morning. We compare the measurement with the model prediction for the current load and monitor the difference, the residual.' },
    { k: 'be', t: 'Control hides degradation', ar: '', en: 'An autoscaler adds servers as instances get slower, so the latency stays flat while the cost grows quietly. A thermostat does the same: it keeps the temperature constant while the heater weakens.' },
    { k: 'ind', t: 'Correct the KPI to reference conditions', ar: '', en: 'The efficiency of gas turbines is corrected to standard ISO conditions so that a turbine in a desert can be compared with one in Norway. The same reason applies to the exchanger indicator.' }
  ],
  /* 2: terminology and FDD */
  [
    { k: 'ind', t: 'Fault versus failure in a jet engine', ar: '', en: 'A crack in a turbine blade is a fault, an abnormal condition. The engine no longer producing thrust is the failure. A fault can exist for a long time before it becomes a failure.' },
    { k: 'be', t: 'Detect, identify, diagnose on call', ar: '', en: 'Detection is the alert firing. Identification is knowing it is the checkout service. Diagnosis is finding that the connection pool was exhausted by a slow query. Every on-call engineer goes through these three stages.' },
    { k: 'ind', t: 'A smoke detector in the kitchen', ar: '', en: 'A good diagnostic system must have few false alarms. A smoke detector next to the kitchen rings every day, so people remove its battery. Likewise a team ignores an alert that fires too often.' },
    { k: 'be', t: 'Runbook versus anomaly detection', ar: '', en: 'Knowledge-based diagnosis is a runbook: if X happens, do Y. Data-driven diagnosis learns normal behaviour from metrics and finds anomalies. The first needs expertise, the second needs data.' }
  ],
  /* 3: data reconciliation theory */
  [
    { k: 'be', t: 'Double-entry bookkeeping', ar: '', en: 'In bookkeeping the debits must equal the credits, and if they do not we look for an error. Data reconciliation uses the balance equation, input equals output, as the constraint to correct the measurements.' },
    { k: 'ind', t: 'A refinery never closes its mass balance', ar: '', en: 'In refineries and chemical plants the measurements never close the mass balance exactly. Reconciliation corrects them before efficiency or production is calculated.' },
    { k: 'be', t: 'The noisier counter gets corrected more', ar: '', en: 'The measurement with the larger standard deviation is trusted less, so it receives a larger correction, just as we trust an accurate metric more than a rough estimate when they conflict.' },
    { k: 'ind', t: 'A stuck flow meter shows up as a gross error', ar: '', en: 'If a flow meter sticks at a constant value, the balance fails by an amount that the noise cannot explain. The chi-square test flags it, and serial elimination identifies which meter.' }
  ],
  /* 4: practical reconciliation */
  [
    { k: 'be', t: 'Gateway 101, backends 52 and 45', ar: '', en: 'The gateway counted one hundred and one requests and the two backends fifty-two and forty-five, a gap of four. With the given standard deviations the corrected values are about ninety-eight, fifty-three and forty-six, so the balance closes and the noisiest counter moves most.' },
    { k: 'ind', t: 'VDI 2048 for steam power plants', ar: '', en: 'The standard VDI two zero four eight is used for the uncertainty of acceptance tests of power plants and relies on reconciliation. The steam plant exercise of the course is based on it.' },
    { k: 'be', t: 'Constrained optimisation with a solver', ar: '', en: 'When the balance is nonlinear, with products of flow and enthalpy, we use a solver for a constrained minimisation. It is like calling a minimise function with an equality constraint, and sequential quadratic programming solves it iteratively.' }
  ],
  /* 5: strategy, fault simulation, statistics */
  [
    { k: 'ind', t: 'Flight simulators train for rare failures', ar: '', en: 'There are no data of engine failures because they are rare and dangerous, so training uses simulation. In the course, a fuel cell model generates simulated faults so that we can learn to detect them.' },
    { k: 'be', t: 'Chaos engineering generates fault data', ar: '', en: 'Netflix kills servers at random with a tool called Chaos Monkey to see how the system and its monitoring behave. This produces fault data without waiting for a real incident.' },
    { k: 'ind', t: 'Control charts on the factory floor', ar: '', en: 'Factories monitor each measurement with a control chart and limits at three standard deviations. Two correlated measurements may each be inside their limits while the pair is abnormal, and the Mahalanobis distance solves this.' },
    { k: 'be', t: 'A z-score for a vector', ar: '', en: 'A z-score tells how many standard deviations a latency is from its mean. The Mahalanobis distance is the same idea for a group of metrics together, taking their correlation into account.' }
  ],
  /* 6: PCA */
  [
    { k: 'ind', t: 'Eigenfaces: PCA recognises faces', ar: '', en: 'Early face recognition used PCA: images of thousands of pixels were summarised in fifty to a hundred components called eigenfaces. Many dimensions often carry little real information.' },
    { k: 'be', t: 'Two hundred metrics, five numbers', ar: '', en: 'A server exposes two hundred metrics and most of them move together. PCA summarises them in five components that explain ninety-five percent of the variance, so we monitor five numbers instead of two hundred.' },
    { k: 'be', t: 'T² and SPE catch different failures', ar: '', en: 'A high T squared means unusual load with intact relationships, such as a traffic peak. A high SPE means that the relationships broke, such as high processor load with low traffic, which is usually the real fault.' }
  ],
  /* 7: C-MAPSS */
  [
    { k: 'ind', t: 'NASA turbofan run-to-failure data', ar: '', en: 'C-MAPSS is simulated data of aircraft engines run until failure, with twenty-one sensors. Several sensors are constant and are removed, just as constant columns are dropped in feature engineering.' },
    { k: 'be', t: 'A 99 % alert threshold from chi-square', ar: '', en: 'In the space of two components the statistic follows a chi-square distribution with two degrees of freedom. The ninety-nine percent limit is nine point two one, so only one percent of normal points raise an alarm.' },
    { k: 'ind', t: 'Take-off and cruise are different regimes', ar: '', en: 'An engine works in different regimes such as take-off and cruise. Two of the datasets have six operating conditions, so the normal behaviour itself is made of several groups and each regime must be treated separately.' },
    { k: 'be', t: 'Weekday, weekend and sale day', ar: '', en: 'It is the multimodal problem: normal traffic has several patterns. A single model for all of them raises too many alarms. The solution is a mixture model or one model per pattern.' }
  ],
  /* 8: data-driven models */
  [
    { k: 'ind', t: 'The air-cooled condenser example', ar: '', en: 'In the lecture example an air-cooled condenser is predicted from two variables only. The semi-empirical physical model was the most accurate, because it generalises, while a black box needs more data.' },
    { k: 'be', t: 'Fraud and outages are rare classes', ar: '', en: 'When fraud or outages occur one percent of the time, a model that always says normal is ninety-nine percent accurate and useless. We use recall, precision and the ROC curve, and set the threshold by the cost of a miss.' },
    { k: 'be', t: 'Do not test on the future you trained on', ar: '', en: 'If we forecast traffic and split the data at random, the model sees the future while training, which is leakage. For time series we split by time: train on the past and test on what follows.' },
    { k: 'be', t: 'Start with a moving average', ar: '', en: 'The golden rule is to start with the simplest model. Before a recurrent network, try a moving average. If the difference is small, the simple one is easier to maintain, easier to explain and less likely to overfit.' }
  ]
];

/* Renders a card of example boxes (each with its own speak button) and binds the buttons. */
function lessonEgHTML(list, title) {
  if (!list || !list.length) return '';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const lab = { ind: ['🏭', 'Industrial / famous', 'pink'], be: ['💻', 'Back-end', 'teal'], own: ['🔥', 'From your project', 'yellow'] };
  const items = list.map(e => {
    const l = lab[e.k] || lab.own;
    return `<div class="egbox"><p><span class="tag ${l[2]}">${l[0]} ${l[1]}</span> <b>${esc(e.t)}</b></p><p>${e.ar}</p><div class="say">${esc(e.en)}</div><button class="btn small egSpeakL" data-t="${esc(e.en)}">🔊 Listen</button></div>`;
  }).join('');
  return `<div class="card violet"><h3>${title || "💡 Examples for the lesson"}</h3>${items}</div>`;
}
function lessonEgBind(root) {
  root.querySelectorAll('.egSpeakL').forEach(b => {
    b.onclick = () => {
      if (!window.speechSynthesis) return;
      const s = window.speechSynthesis; if (s.speaking) { s.cancel(); return; }
      const u = new SpeechSynthesisUtterance(b.dataset.t); u.lang = 'en-US'; u.rate = 0.9;
      const v = s.getVoices().find(x => /^en(-|_)US/i.test(x.lang)) || s.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v;
      s.speak(u);
    };
  });
}
