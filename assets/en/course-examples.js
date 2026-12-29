/* Examples for course.html (one list per chapter id) and b-data.html (BDATA_EG).
   k: 'ind' industrial / well known, 'be' back-end analogy, 'own' from your project. */
const COURSE_EG = {
  c0: [
    { k: 'ind', t: 'A real wind turbine is designed this way', ar: '', en: 'Turbine manufacturers build a power model, add uncertainty on the wind speed and then optimise the design. It is exactly the chain of the course: model, uncertainty, optimisation.' },
    { k: 'be', t: 'Capacity planning', ar: '', en: 'The model says how many requests one server handles. The traffic is uncertain, uncertainty quantification gives the chance of exceeding capacity, and optimisation chooses the cheapest number of servers.' },
    { k: 'own', t: 'Your heat exchanger follows the same chain', ar: '', en: 'The model is the heat duty equation, the uncertain inputs are the flows and the temperature, and the result is seventy point two plus or minus nine kilowatts. Optimising the area would be the second half of the course.' }
  ],
  c1: [
    { k: 'ind', t: 'Defect probability on a production line', ar: '', en: 'A factory inspects one thousand parts and finds twelve defective, so the empirical probability is zero point zero one two. The sample space is good or defective and the event is defective.' },
    { k: 'be', t: 'Sample space of a request', ar: '', en: 'A request can end as success, failure or timeout. The random variable is the latency, a number. We distinguish the outcome from the number computed from it.' },
    { k: 'own', t: 'Each measurement of m_hot is an outcome', ar: '', en: 'The three hundred and sixty-five values of the hot flow are samples of a random variable. Their mean, zero point seven eight seven, estimates the expectation, it is not the exact true value.' }
  ],
  c2: [
    { k: 'ind', t: 'Wind speed follows a Weibull distribution', ar: '', en: 'Wind speed at a site is usually Weibull, positive and skewed. A normal distribution would give negative speeds and a wrong tail, so the choice of distribution matters.' },
    { k: 'be', t: 'Latency is gamma or lognormal', ar: '', en: 'Latency is positive and skewed with a long tail, so it fits a gamma or lognormal distribution. The mean alone hides the tail, which is why we quote the ninety-ninth percentile.' },
    { k: 'own', t: 'The gamma fit of m_hot gives the same mean', ar: '', en: 'The gamma fit has a mean of about zero point seven eight six, almost the same as the normal one. The log-likelihood, one forty-five point nine against one fifty-one point four, decides between them.' }
  ],
  c3: [
    { k: 'ind', t: 'Bayes and a rare fault', ar: '', en: 'A fault occurs once in a thousand units, and a detector finds it with ninety-nine percent accuracy and one percent false alarms. When the alarm rings, the chance of a real fault is only about nine percent, because the prior is small.' },
    { k: 'be', t: 'Alert precision is Bayes in disguise', ar: '', en: 'The same happens in alerting: with rare incidents even a small false alarm rate means that most alerts are false, so the precision drops.' },
    { k: 'own', t: 'Your project assumes independent inputs', ar: '', en: 'We assumed that the three inputs are independent. If they were correlated, the covariance terms would change the real variance of the heat duty.' }
  ],
  c4: [
    { k: 'ind', t: 'Mars Climate Orbiter, a verification failure', ar: '', en: 'A NASA spacecraft was lost in nineteen ninety-nine because one team used pound-force and another used newtons. It is a verification error: the equations were solved wrongly, not wrongly chosen.' },
    { k: 'be', t: 'Unit tests versus acceptance tests', ar: '', en: 'Verification is like unit testing: does the code do what we wrote? Validation is like acceptance testing: is it what the user actually needs? Both are required.' },
    { k: 'own', t: 'Check the hand calculation against the code', ar: '', en: 'Computing the heat duty at the mean by hand and obtaining the same seventy-one point six as the code is verification. Comparing it with a real measurement of the exchanger would be validation.' }
  ],
  c5: [
    { k: 'ind', t: 'The tornado chart', ar: '', en: 'Design engineers change each parameter alone by plus and minus ten percent and plot the effect on the result. The longest bar is the parameter worth measuring accurately.' },
    { k: 'be', t: 'Feature importance', ar: '', en: 'Sensitivity analysis is like feature importance for a model: which input moves the output most? Be careful, though: local importance differs from global importance.' },
    { k: 'own', t: 'Your three sensitivities', ar: '', en: 'The sensitivities are one point two two, point five one and point two zero, yet the hot flow explains seventy-seven percent of the variance because it varies the most. Sensitivity alone does not decide.' }
  ],
  c6: [
    { k: 'ind', t: 'ANOVA was invented for crop experiments', ar: '', en: 'Fisher invented it at an agricultural research station: is the difference between three fertilisers larger than the normal difference between plots of the same fertiliser? A large F ratio means a real effect.' },
    { k: 'be', t: 'Three server configurations', ar: '', en: 'We measure latency under three configurations. Analysis of variance tells whether the difference between configurations is larger than the noise within each one, so that the change has a real effect.' },
    { k: 'own', t: 'Variance shares are an ANOVA-like split', ar: '', en: 'The split of the variance between the inputs is in the spirit of analysis of variance: the total variance is divided among its sources.' }
  ],
  c7: [
    { k: 'ind', t: 'Monte Carlo started with the atomic bomb project', ar: '', en: 'Ulam and von Neumann devised it in the nineteen forties to simulate the motion of neutrons with random numbers, because the direct equations were impossible. The name comes from the casino.' },
    { k: 'be', t: 'Forward and backward uncertainty', ar: '', en: 'Forward propagation goes from the traffic distribution to the latency distribution. Backward goes from the measured latency to the model parameters, which is calibration. This chapter is about the first.' },
    { k: 'own', t: 'Your 20,000 samples', ar: '', en: 'We generated twenty thousand sets of inputs and computed the heat duty for each, obtaining seventy point two two plus or minus nine point zero four kilowatts. This is forward uncertainty quantification by plain Monte Carlo.' }
  ],
  c8: [
    { k: 'ind', t: 'Stratified polls', ar: '', en: 'A good poll samples every segment, such as age or region, instead of a purely random sample. Latin hypercube sampling does the same: every interval of each input contains a sample.' },
    { k: 'be', t: 'How many load-test requests are enough?', ar: '', en: 'The error shrinks with the square root of the number of requests, so four times the requests halve it. At some point the return is small, and we decide by the required accuracy, not by guessing.' },
    { k: 'own', t: 'Standard error of your mean', ar: '', en: 'The standard error is about point zero six four kilowatts, so twenty thousand samples are plenty for the mean.' }
  ],
  c9: [
    { k: 'ind', t: 'Error propagation in measurements', ar: '', en: 'The standard guide for measurement uncertainty uses the same first-order Taylor formula. Calibration laboratories around the world rely on it.' },
    { k: 'be', t: 'Bump the setting and measure', ar: '', en: 'Change a setting by a small amount, measure the change in latency and estimate the derivative by finite differences, without opening the model. It treats the model as a black box.' },
    { k: 'own', t: 'RSA for seven runs', ar: '', en: 'The approximated method gave seventy point two one plus or minus eight point five five with only seven evaluations. The price is a standard deviation five point four percent below Monte Carlo.' }
  ],
  c10: [
    { k: 'ind', t: 'Uncertainty in aircraft aerodynamics', ar: '', en: 'Polynomial chaos is used for aircraft wing simulations in which every run is expensive. The response is represented with a few coefficients and the mean and variance follow directly.' },
    { k: 'be', t: 'Like a Fourier transform of the model', ar: '', en: 'Just as a signal is represented by a few Fourier coefficients, the model is represented by a few chaos coefficients. The mean is the first coefficient and the variance is the sum of the squares of the others, without Monte Carlo.' },
    { k: 'own', t: 'Your quadratic surface is a close cousin', ar: '', en: 'The quadratic surface of your project is a polynomial of the coded inputs. Polynomial chaos uses orthogonal polynomials, such as Hermite for the normal distribution, so the statistics come directly from the coefficients.' }
  ],
  c11: [
    { k: 'ind', t: 'Factorial experiments in manufacturing', ar: '', en: 'Factories test every combination of temperature, pressure and time at two levels, which is eight runs, to find the best settings. This is a full factorial design.' },
    { k: 'be', t: 'Feature flags: 2³ combinations', ar: '', en: 'Three feature flags give eight combinations, and ten flags give one thousand and twenty-four, so a smarter design is needed. Latin hypercube sampling covers continuous variables with a fixed number of runs.' },
    { k: 'own', t: 'Twenty LHS points against 27 or 15', ar: '', en: 'A three-level factorial needs twenty-seven runs and a central composite design needs fifteen, but the assignment asks for twenty Latin hypercube points: a flexible number with full coverage of every input.' }
  ],
  c12: [
    { k: 'ind', t: 'Response surfaces in chemical process tuning', ar: '', en: 'Box and Wilson developed response surface methodology in the nineteen fifties to tune chemical reactions: a few experiments, a quadratic equation, then a search for the peak.' },
    { k: 'be', t: 'A surrogate for a slow simulator', ar: '', en: 'If a simulation takes an hour, we run it twenty times and fit a fast model that answers in milliseconds, and then query it millions of times for optimisation or uncertainty analysis.' },
    { k: 'own', t: 'R² = 0.998 on the fitting points only', ar: '', en: 'The quadratic surface has an R-squared of point nine nine eight on the twenty points used for the fit. The real test is Monte Carlo, with a correlation of point nine nine seven five and an error of point nine seven kilowatts.' }
  ],
  c13: [
    { k: 'ind', t: 'Gradient descent trains neural networks', ar: '', en: 'Every neural network is trained by gradient descent: we walk against the slope step by step until the error is smallest. It is the algorithm of this chapter, with the derivatives computed automatically.' },
    { k: 'be', t: 'Tuning a thread pool', ar: '', en: 'To find the best thread pool size we try a value, measure the throughput and move in the better direction. When there is no derivative, the Nelder–Mead method does this without a gradient.' },
    { k: 'own', t: 'Area against heat duty: diminishing returns', ar: '', en: 'Increasing the area raises the heat duty but it saturates. There is no clear maximum, so a cost function is needed, and the optimum is where the marginal benefit equals the marginal cost.' }
  ],
  c14: [
    { k: 'ind', t: 'Aircraft design with a weight limit', ar: '', en: 'Design the lightest wing under the condition that the stress stays below a limit. The constraint stops you from choosing the lightest possible wing, which would break.' },
    { k: 'be', t: 'Minimise cost subject to p99 latency', ar: '', en: 'Minimise the number of servers subject to the ninety-ninth percentile latency being at most two hundred milliseconds. A penalty method adds a large cost when the constraint is violated.' },
    { k: 'own', t: 'A constraint on the mean heat duty', ar: '', en: 'With a constraint of at least seventy kilowatts on the mean heat duty, the exchanger is at the edge: the mean is seventy point two, so about half of the cases fall below seventy. A constraint under uncertainty needs a safety margin.' }
  ],
  c15: [
    { k: 'ind', t: 'The evolved NASA antenna', ar: '', en: 'NASA used a genetic algorithm to design an antenna for a satellite. The strange shape it found beat the engineers design, because the algorithm needs neither derivatives nor assumptions about the shape.' },
    { k: 'be', t: 'Evolutionary hyperparameter search', ar: '', en: 'Instead of a grid search we keep a population of configurations, keep the best and mix and mutate them. Like particle swarm and genetic algorithms, it needs many evaluations but escapes local minima.' },
    { k: 'own', t: 'The kink breaks gradient methods', ar: '', en: 'At a capacity ratio of one the model has a kink and the derivative is not defined. If we optimise around that region, a particle swarm is safer than a gradient method.' }
  ],
  c16: [
    { k: 'ind', t: 'Fuel economy against performance', ar: '', en: 'A faster car is less economical. There is no single best design, there is a Pareto front of designs where improving one objective worsens the other. The final choice is a business decision.' },
    { k: 'be', t: 'Cost against latency', ar: '', en: 'More servers mean lower latency but higher cost. The Pareto front shows all the options for which nothing is better in both.' },
    { k: 'own', t: 'Mean heat duty against its spread', ar: '', en: 'You could optimise the exchanger for the highest mean heat duty or for the smallest spread. These are not necessarily the same design, which leads to the robust design of the next chapter.' }
  ],
  c17: [
    { k: 'ind', t: 'Taguchi: quality by design', ar: '', en: 'Taguchi said that instead of controlling all noise, we should choose settings that make the product insensitive to it. A robust design works well despite changes in temperature and manufacturing.' },
    { k: 'be', t: 'Error budgets and reliability', ar: '', en: 'Reliability is the probability that the system works. We set a service level of ninety-nine point nine percent and design for the required probability of failure, not only for a good average.' },
    { k: 'own', t: 'A design that is less sensitive to T', ar: '', en: 'A sensitivity of one point two two to the temperature means the heat duty reacts more than one to one. A robust design reduces the standard deviation of nine point zero four, not only raises the mean.' }
  ],
  c18: [
    { k: 'ind', t: 'The recuperator of a micro gas turbine', ar: '', en: 'The exchanger of your project is essentially the recuperator of a micro gas turbine: it takes heat from the exhaust gas and preheats the air entering the turbine. Its inputs are uncertain, which is the subject of the chapter.' },
    { k: 'be', t: 'UQ in capacity planning', ar: '', en: 'Real projects apply uncertainty quantification to performance models: generate traffic scenarios, compute the performance and obtain the probability of breaking the service level. The steps are the same as yours.' },
    { k: 'own', t: 'Your pipeline matches the applications', ar: '', en: 'The applications in the chapter follow the same order as your project: design of experiments, response surface, Monte Carlo and comparison with the approximated method. Your project is a small real workflow.' }
  ]
};

const BDATA_EG = [
  /* after the CCGT dataset */
  [
    { k: 'ind', t: 'Gas turbines lose power on hot days', ar: '', en: 'The output of a gas turbine falls on hot days, because the air is lighter and less mass enters the machine. This is why the correlation between the power and the ambient temperature is minus zero point nine five.' },
    { k: 'be', t: 'Collinearity like CPU and load average', ar: '', en: 'Temperature and vacuum are correlated, like processor load and load average. Regression coefficients become unstable, but principal components are independent and solve the problem.' },
    { k: 'be', t: 'Five shuffled copies cause data leakage', ar: '', en: 'The five sheets contain the same rows in a different order. If a row is in the training set and its copy in the test set, the model memorises the answer, like the same user appearing in both sets.' },
    { k: 'own', t: 'RMSE of 1 % against a 1 % fault', ar: '', en: 'The error of about four and a half megawatts is about one percent of an output of roughly four hundred and fifty megawatts. A fault that lowers the power by one percent would be at the noise level of the model, which is the critical question.' },
  ],
  /* after C-MAPSS */
  [
    { k: 'ind', t: 'PC1 as an engine health index', ar: '', en: 'The first component grows as the engine approaches failure, so it behaves like a health index. Airlines use a similar idea in engine health monitoring.' },
    { k: 'be', t: 'Normalise per operating mode', ar: '', en: 'Two of the datasets have six operating conditions, like weekday and weekend traffic. Mixing them in one model produces many false alarms, so we normalise per condition.' },
    { k: 'be', t: 'Labels as severity levels', ar: '', en: 'Urgent, short, medium and long are like alert severity levels. The labels come from the remaining life, so the detection is semi-supervised, not fully unsupervised.' },
    { k: 'ind', t: 'Only the last record of each engine', ar: '', en: 'In the test set we use only the last record of each engine because it is the closest to failure, like checking an engine at its last landing before maintenance, not at every flight.' }
  ],
  /* after the three exercise recipes */
  [
    { k: 'ind', t: 'Three cheap meters instead of one expensive one', ar: '', en: 'Three cheap meters of the same flow together with the balance equation give an accuracy close to the expensive meter. Compare the standard deviation before and after reconciliation to show the idea.' },
    { k: 'be', t: 'One health index from many metrics', ar: '', en: 'From fourteen sensors to two components that explain seventy-nine percent of the variance: one dashboard instead of fourteen. Explain why we standardise and how we chose k.' },
    { k: 'be', t: 'Prefer the simpler model unless the gain matters', ar: '', en: 'If the quadratic model lowers the error only slightly, choose the linear one, as we prefer the simpler algorithm when the performance difference does not matter for the product.' }
  ]
];

/* plain renderer for course.html (own CSS variables, no style.css) */
function plainEgHTML(list, title) {
  if (!list || !list.length) return '';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const lab = { ind: '🏭 Industrial / famous', be: '💻 Back-end', own: '🔥 From your project' };
  return `<h3>${title}</h3><div class="egs">` + list.map(e =>
    `<div class="eg"><div><span class="egtag">${lab[e.k] || lab.own}</span> <b>${esc(e.t)}</b></div><p>${e.ar}</p><div class="egen">${esc(e.en)}</div><button class="btn alt egsp" data-t="${esc(e.en)}">🔊 Listen</button></div>`).join('') + '</div>';
}
function plainEgBind(root) {
  root.querySelectorAll('.egsp').forEach(b => {
    b.onclick = () => {
      if (!window.speechSynthesis) return;
      const s = window.speechSynthesis; if (s.speaking) { s.cancel(); return; }
      const u = new SpeechSynthesisUtterance(b.dataset.t); u.lang = 'en-US'; u.rate = 0.9;
      const v = s.getVoices().find(x => /^en(-|_)US/i.test(x.lang)) || s.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v;
      s.speak(u);
    };
  });
}
