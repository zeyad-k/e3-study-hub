/* Examples for the practice page, the labs, the presentation trainer and the summaries.
   Needs lesson-examples.js (lessonEgHTML / lessonEgBind). k: 'ind' | 'be' | 'own'. */

/* one example per slide of slides.html (same order) */
const SLIDE_EG = [
  { k: 'be', t: 'The 30-second pitch', ar: '', en: 'It is like an elevator pitch for a new service: the problem, what we did and the result, in three sentences, without details.' },
  { k: 'ind', t: 'Two pipes that never mix', ar: '', en: 'Picture the lubricating oil cooler of a power plant: hot oil and cold water flow in separate pipes and the heat passes through the wall without mixing.' },
  { k: 'be', t: 'Mean close to the median means symmetric', ar: '', en: 'When the median and the mean of a latency are close, the distribution is symmetric. This is why the normal distribution wins here: the histogram is nearly symmetric and far from zero.' },
  { k: 'be', t: 'A test plan table', ar: '', en: 'This table is like a test plan: each row is a run with a different combination of inputs and a result column. The twenty rows are not random, each interval of every input has exactly one row.' },
  { k: 'ind', t: 'Test below and above the regime change', ar: '', en: 'It is like testing an aircraft both below and above the speed of sound. Our points lie on both sides of the point where the capacity ratio equals one, so the surface saw the kink.' },
  { k: 'be', t: 'Choose the simpler model unless the gain is real', ar: '', en: 'It works like a code review: extra complexity without a clear gain is rejected. A gain of zero point zero one eight is above our limit of zero point zero zero five, so the more complex surface is accepted.' },
  { k: 'be', t: 'Slice a dashboard: two knobs move, one stays fixed', ar: '', en: 'Each 3D plot shows two inputs varying while the third is fixed at its mean, like a dashboard filtered to one region while the other variables change.' },
  { k: 'ind', t: 'Opinion polls: margin of error', ar: '', en: 'An opinion poll of twenty thousand people has a tiny margin of error that shrinks with the square root of the sample size. To halve it we need four times more people, as in the standard error of our simulation.' },
  { k: 'be', t: 'A parity plot of predicted against actual', ar: '', en: 'For any regression model we plot predicted against actual. Points on the diagonal mean a good model, and deviations at the edges are extrapolation, here the one point one percent outside the design box.' },
  { k: 'ind', t: 'Mortgage and the interest rate', ar: '', en: 'If the interest rate rises by one percent, the instalment changes by some percentage. That is a non-dimensional sensitivity. A high sensitivity of a rarely changing input contributes little to the spread.' },
  { k: 'be', t: 'Bump the setting by a small percentage and measure', ar: '', en: 'A finite difference is like changing a setting by ten percent and measuring the change in latency. We tried five steps and the result barely moved, so we choose zero point one with confidence.' },
  { k: 'ind', t: 'Normal approximation of a skewed risk', ar: '', en: 'Insurers approximate skewed losses with a normal distribution for a quick estimate, knowing that it understates the tails. The sensitivity method does the same: good mean and spread, but not the true shape.' },
  { k: 'be', t: 'Do not build a cache for a cheap query', ar: '', en: 'We should not build a surrogate for a cheap function, just as we should not cache a query that takes a microsecond. Here the model is cheap, so we recommend direct Monte Carlo, and use the surface or the sensitivity method for expensive models.' }
];

/* one example per problem type of practice.html (same order as PROBLEMS) */
const PRACTICE_EG = [
  { k: 'ind', t: 'Why cooling systems use water', ar: '', en: 'The specific heat of water is four point one eight and that of air one point zero zero five, so a kilogram of water carries four times more heat per degree. This is why engines and servers are cooled with water.' },
  { k: 'be', t: 'min over max of two capacities', ar: '', en: 'The capacity ratio is the smaller capacity divided by the larger one, like the throughput of the weakest service over the strongest in a chain. At one they are equal and the bottleneck switches.' },
  { k: 'be', t: 'NTU is capacity relative to load', ar: '', en: 'The number of transfer units is the size of the exchanger divided by the thermal load, like server capacity divided by demand. The larger it is, the higher the effectiveness, until it saturates.' },
  { k: 'be', t: 'Effectiveness is like a hit ratio', ar: '', en: 'Effectiveness is the actual heat divided by the maximum possible, like a cache hit ratio: how much of the maximum we achieved. Zero point eight means eighty percent.' },
  { k: 'ind', t: 'An economiser recovers heat from the flue gas', ar: '', en: 'In a boiler an economiser takes heat from the flue gas and uses it to preheat the feed water, saving fuel. It uses the same heat duty calculation.' },
  { k: 'be', t: 'Min-max scaling of a feature', ar: '', en: 'A coded variable is min-max scaling to the range from minus one to one: the value minus the centre, divided by half the range. It is the same as scaling a feature before training a model.' },
  { k: 'be', t: 'Predict from a fitted formula', ar: '', en: 'After fitting, a prediction is just substitution: a constant plus each coefficient times its coded input, like using a trained linear model to predict latency from features.' },
  { k: 'ind', t: 'Acceptance tests allow a small tolerance', ar: '', en: 'In equipment acceptance tests a small tolerance of one or two percent is accepted. The relative error, the difference from the reference divided by the reference, is how we judge an approximate method.' },
  { k: 'be', t: 'Bump a parameter by 1 % up and down', ar: '', en: 'Change a parameter by plus and minus one percent and see how the latency moves. The difference divided by twice the step is the derivative, and scaling it gives the non-dimensional sensitivity.' },
  { k: 'ind', t: 'Error propagation in a laboratory', ar: '', en: 'In a laboratory, if we measure a length and a width with uncertainty, the uncertainty of the area is the square root of the sum of squared contributions. This is the same formula as the standard deviation of the sensitivity method.' },
  { k: 'be', t: 'Average of a nonlinear function', ar: '', en: 'The average of a squared latency is not the square of the average latency. If the response is curved, the curvature adds a correction of one half times the second derivative times the variance. That is why the mean of Q differs from Q at the mean.' },
  { k: 'ind', t: 'Polls: four times the people, half the error', ar: '', en: 'The error of a poll shrinks with the square root of the sample size, so halving it needs four times the people. That is why twenty thousand samples are enough here, with a standard error of about point zero six four kilowatts.' }
];

/* examples after each section of lab.html (Part A) and b-lab.html (Part B) */
const LAB_EG_A = [
  [{ k: 'ind', t: 'A small digital twin', ar: '', en: 'Moving the sliders is a small digital twin: engineers change the inputs of a plant model and see the effect before touching the real plant. Look for the kink where the capacity ratio equals one.' }],
  [{ k: 'be', t: 'Repeat a benchmark with a new seed', ar: '', en: 'Run the simulation twice with a new seed and the numbers move slightly, as when a benchmark is repeated ten times. With one hundred samples the noise is large, with twenty thousand it is tiny.' }],
  [{ k: 'be', t: 'The window of a rate() function', ar: '', en: 'The step is like the window of a rate function in monitoring: too small and it is noise, from round-off, too large and it smooths over the curvature. We pick a middle value and check that the result does not change.' }]
];
const LAB_EG_B = [
  [{ k: 'ind', t: 'Three scales weighing the same load', ar: '', en: 'Three scales weigh the same load. We take a weighted average, with the most accurate scale counting most. Change the standard deviation in the tool and watch the correction move towards the least accurate measurement.' }],
  [{ k: 'be', t: 'CPU and load average along a diagonal', ar: '', en: 'The processor load and the load average move together, so the cloud stretches along a diagonal. The first component is that diagonal and the second is the deviation from it, which flags anomalies.' }],
  [{ k: 'be', t: 'A lookup table of the training points', ar: '', en: 'A high degree with few samples is a lookup table of the training points: zero error on them and a wild error between and beyond them, like a student who memorised the answers.' }],
  [{ k: 'ind', t: 'Two dimensions of a machined part', ar: '', en: 'The length and width of a machined part are correlated. Each can be inside its limits while the pair is outside the ellipse. The Hotelling statistic checks the ellipse, not the box.' }],
  [{ k: 'be', t: 'The alert threshold slider', ar: '', en: 'As we move the threshold, more alerts catch more incidents, the true positive rate, but wake the on-call engineer for more false alarms, the false positive rate. The ROC curve plots all these trade-offs.' }]
];
