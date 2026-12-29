/* One example per quiz question, shown under the explanation after answering.
   Entries: ['A', topicId, i] / ['B', topicKey, i] = example from the topic pages,
            ['C', 'A'|'B', cardIndex] = example used on the flash card,
            or a new example object {k, t, ar, en}. k: 'ind' industrial, 'be' back-end, 'own' your project. */
const QUIZ_EG_A = [
  /* model */
  { k: 'ind', t: 'Effectiveness = actual / maximum possible', ar: '', en: 'The twenty-five is the cold inlet temperature, which sets the maximum possible temperature difference. Effectiveness is the actual heat transfer divided by the maximum possible, like the efficiency of an engine compared with its theoretical limit.' },
  ['C', 'A', 3],
  { k: 'be', t: 'Diminishing returns when adding servers', ar: '', en: 'If we increase the area, the effectiveness grows but saturates. Doubling the area does not double the effectiveness, as when adding servers gives less and less benefit.' },
  { k: 'be', t: 'A special case to avoid 0/0', ar: '', en: 'The general formula divides by one minus C_r times z, which becomes zero when C_r equals one, so we use the limiting formula. It is a guard clause that avoids a division by zero.' },
  ['A', 'proj', 1],
  ['C', 'A', 5],
  { k: 'be', t: 'Negative log-likelihood is a loss', ar: '', en: 'The negative log-likelihood is a loss that we minimise, which is the same as maximising the likelihood. It is the same idea as the cross-entropy loss used to train a classifier.' },
  { k: 'be', t: 'A density can be larger than one', ar: '', en: 'A density is not a probability, so it can exceed one when the distribution is narrow. A latency in seconds concentrated in a window of twenty milliseconds has a density of fifty. Only the area is bounded by one.' },
  { k: 'ind', t: 'Candidates depend on the type of variable', ar: '', en: 'The candidates depend on the nature of the variable. Positive and skewed quantities, such as insurance claims or rainfall, suggest gamma or lognormal, while symmetric ones suggest normal. We compare them instead of assuming.' },
  { k: 'ind', t: 'AIC penalises extra parameters', ar: '', en: 'A distribution with more parameters always fits better but is more complex. Criteria such as AIC and BIC penalise extra parameters, so the improvement must be worth it.' },
  ['C', 'A', 9],
  ['C', 'A', 14],
  { k: 'be', t: 'Stratified sampling', ar: '', en: 'Latin hypercube points fall inside equal-probability bins, not exactly at the ends, so the maximum coded level is below one. It is like stratified sampling in an A/B test, with a sample from each segment.' },
  ['A', 'doe', 2],
  ['C', 'A', 11],
  ['A', 'mc', 3],
  { k: 'be', t: 'Polynomial features: counting the columns', ar: '', en: 'Three variables in a quadratic surface give one constant, three linear, three squared and three interaction terms, ten coefficients. It is the number of columns of a degree-two polynomial feature expansion.' },
  ['C', 'A', 13],
  { k: 'be', t: 'Interaction effects', ar: '', en: 'The bilinear surface adds interaction terms, where the effect of one variable depends on another. A cache helps only when the database is slow, so its effect is not constant on its own.' },
  { k: 'be', t: 'Every added feature must pay for itself', ar: '', en: 'The adjusted R-squared penalises extra coefficients, so the improvement must justify them, just as every new dependency in a codebase must justify its existence.' },
  ['A', 'doe', 4],
  { k: 'be', t: 'Feature importance needs scaled inputs', ar: '', en: 'When the variables are coded between minus one and one, the size of each coefficient shows the strength of the variable, like feature importance. Without coding, the comparison would not be fair.' },
  ['C', 'A', 19],
  { k: 'ind', t: 'A smooth curve rounds a sharp corner', ar: '', en: 'A polynomial is smooth, so fitted to a curve with a kink it cuts the corner. It is like a robot or a CNC machine rounding a sharp corner, which shifts the average slightly.' },
  ['B', 'ml', 4],
  ['A', 'proj', 3],
  { k: 'be', t: 'Clamp inputs to valid ranges', ar: '', en: 'A random sample can give an impossible value, such as a negative flow. We clamp it to a valid minimum before the model, as input validation in an API rejects impossible values.' },
  ['A', 'rsa', 1],
  { k: 'be', t: 'Measuring before and after cancels linear drift', ar: '', en: 'The central difference uses a point before and a point after, so the first-order error cancels and only the second-order error remains. It is like measuring symmetrically before and after a change.' },
  { k: 'ind', t: 'Sensitivity above one is gearing', ar: '', en: 'A sensitivity of one point two two means amplification: a one percent change in temperature changes the heat duty by one point two two percent. It is like leverage in finance, where small changes are magnified.' },
  ['A', 'rsa', 3],
  ['C', 'A', 26],
  ['A', 'rsa', 0],
  ['C', 'A', 27],
  { k: 'be', t: 'Reporting only the mean and σ', ar: '', en: 'The sensitivity analysis gives only the mean and the standard deviation, so to draw a distribution we assume a normal one. It is like reporting a median and a deviation for latency and assuming symmetry, while the real one is skewed.' },
  ['C', 'A', 28],
  ['A', 'mc', 0]
];

const QUIZ_EG_B = [
  /* monitoring */
  ['B', 'strat', 0],
  ['B', 'strat', 2],
  { k: 'ind', t: 'Scheduled inspections are time-based', ar: '', en: 'A storage tank inspected at fixed intervals is a time-based, preventive approach, not a condition-based one. It is like a quarterly security audit or a scheduled certificate rotation.' },
  ['B', 'strat', 4],
  { k: 'be', t: 'Forecast error is a residual', ar: '', en: 'The residual is the measured value minus the expected one. If we forecast the request rate and subtract the actual one, the difference is what we monitor and compare with a threshold.' },
  ['C', 'B', 6],
  ['B', 'fdd', 0],
  ['B', 'fdd', 2],
  { k: 'ind', t: 'Remaining useful life', ar: '', en: 'Prognostics estimates the remaining useful life, like the health of a phone battery or the wear of brake pads. In back-end work it is the predicted time until the disk is full.' },
  ['C', 'B', 11],
  ['B', 'strat', 4],
  ['C', 'B', 12],
  { k: 'be', t: 'Isolability: which component is faulty?', ar: '', en: 'Detection says that something is wrong, while isolability says which service in which region. Without isolation the on-call engineer wastes hours searching.' },
  ['B', 'ctx', 3],
  /* DR */
  ['C', 'B', 18],
  ['B', 'dr', 0],
  ['C', 'B', 17],
  ['C', 'B', 20],
  ['B', 'dr', 2],
  ['C', 'B', 24],
  ['C', 'B', 26],
  ['C', 'B', 25],
  ['C', 'B', 27],
  { k: 'ind', t: 'Statistical process control in factories', ar: '', en: 'Factories use control charts to monitor one variable at a time. Applying PCA to the residuals is the multivariate extension, which detects smaller errors and identifies the faulty sensor.' },
  /* PCA */
  ['C', 'B', 35],
  ['C', 'B', 36],
  ['C', 'B', 34],
  ['C', 'B', 33],
  ['C', 'B', 56],
  ['B', 'pca', 1],
  ['B', 'pca', 2],
  ['C', 'B', 40],
  ['C', 'B', 41],
  /* C-MAPSS */
  { k: 'be', t: 'Evaluate before the incident, not after', ar: '', en: 'The training data show the whole life until the failure, but the test data stop some time before it, like reality: we predict before the incident. It is like testing an incident predictor on a truncated history.' },
  { k: 'be', t: 'Alert severity by time horizon', ar: '', en: 'The urgent class has a short remaining life, up to fifty cycles. It is like a disk that will be full in two hours, which is critical, against two weeks, which is a warning.' },
  ['B', 'ctx', 1],
  ['C', 'B', 42],
  { k: 'be', t: 'Traffic modes found by a mixture model', ar: '', en: 'Traffic has modes: weekday, weekend and sale day. A Gaussian mixture finds them as clusters, and we choose their number with AIC, which penalises extra complexity.' },
  { k: 'ind', t: 'Fraud detection with only normal transactions', ar: '', en: 'A one-class SVM learns only the boundary of normal behaviour, as in card fraud detection when we have millions of normal transactions and very few known frauds. Anything outside the boundary is flagged.' },
  { k: 'be', t: 'Labels only define "normal"', ar: '', en: 'We used the labels only to define normal behaviour, the long-life class, and the detection is unsupervised. It is like defining the baseline from a known-good release and comparing everything else with it.' },
  /* ML */
  { k: 'ind', t: 'Soft sensors: estimate what is expensive to measure', ar: '', en: 'A predictive emissions monitoring system estimates the emissions from process variables such as temperature and load, instead of an expensive analyser. It is a soft sensor: a data model replaces a difficult measurement.' },
  ['C', 'B', 45],
  ['C', 'B', 46],
  { k: 'be', t: 'A health check that always says OK', ar: '', en: 'If outages happen one percent of the time, a health check that always says healthy is ninety-nine percent accurate and completely useless. For rare faults we use recall and precision, not accuracy.' },
  { k: 'ind', t: 'Airport security and medical screening', ar: '', en: 'When missing a threat is much worse than a false alarm, we lower the threshold. Airport security and medical screening accept many false alarms in order not to miss something dangerous.' },
  { k: 'be', t: 'Sweeping the alert threshold', ar: '', en: 'Every threshold gives one point: a false alarm rate and a detection rate. The ROC curve contains all of them, and we choose according to the cost of a missed incident against the cost of waking the on-call engineer.' },
  ['C', 'B', 47],
  { k: 'be', t: 'Error in the units of the metric', ar: '', en: 'An RMSE of forty milliseconds is immediately understandable because it has the units of the latency. A mean square error of sixteen hundred square milliseconds is not.' },
  { k: 'be', t: 'A flat rule: simple, stable, always off', ar: '', en: 'A rule that always uses ten servers is simple and stable but wrong most of the time: high bias and low variance, which is underfitting. It does not follow the data.' },
  ['C', 'B', 50],
  ['B', 'ml', 2],
  { k: 'be', t: 'Leave one out when data are scarce', ar: '', en: 'Leave-one-out trains on all the cases but one and tests on the missing one, then repeats. It is useful when data are scarce, such as few incidents, but it is expensive because it needs n trainings.' },
  { k: 'be', t: 'Are the user segments really distinct?', ar: '', en: 'A silhouette close to one means that the clusters are compact and well separated. If we split the traffic into segments and the value is near zero, the segments overlap and the split is not meaningful.' },
  ['C', 'B', 54],
  ['B', 'ml', 4],
  ['C', 'B', 53]
];

/* Replacements for questions where a more specific example fits better (kept apart so the lists above stay aligned by index). */
QUIZ_EG_A[30] = { k: 'own', t: 'Only the bottleneck stream controls Q', ar: '', en: 'In the project the hot stream is the minimum capacity rate, so it controls the heat duty. The cold stream acts only through the capacity ratio. In a chain of requests, slowing a service that is not on the critical path barely changes the total latency.' };
QUIZ_EG_A[35] = { k: 'ind', t: 'Linearising a strongly nonlinear system fails', ar: '', en: 'A linear approximation works when the spread is small. If the input moves over a wide range and the model is strongly curved, as the latency of a server near saturation, the tangent line is wrong and the sensitivity method underestimates the spread.' };
QUIZ_EG_B[1] = { k: 'be', t: 'The time between the warning and the outage', ar: '', en: 'The P-F interval is the time from the first detectable sign to the actual failure. Memory starts growing hours before an out-of-memory crash, and a disk logs errors before it dies. We must check more often than this interval.' };
QUIZ_EG_B[3] = { k: 'ind', t: 'Fuel consumption at a standard speed', ar: '', en: 'We compare the fuel consumption of two cars at the same speed and load, as in a standard test cycle. The exchanger KPI is corrected to reference conditions in the same way, so that a difference reflects the condition and not the load.' };
QUIZ_EG_B[46] = { k: 'be', t: 'A bigger model always fits training data better', ar: '', en: 'Adding more features always raises the R-squared, even random ones. The adjusted version subtracts a penalty for every extra coefficient, so it rises only if the improvement is real.' };

function quizEgResolve(entry) {
  if (!entry) return null;
  if (!Array.isArray(entry)) return entry;
  if (entry[0] === 'C') return cardEgResolve((entry[1] === 'A' ? CARD_EG_A : CARD_EG_B)[entry[2]]);
  return cardEgResolve(entry);
}
function attachQuizExamples(bank, list) { bank.forEach((q, i) => { q.eg = quizEgResolve(list[i]); }); }
