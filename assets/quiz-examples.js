/* One example per quiz question, shown under the explanation after answering.
   Entries: ['A', topicId, i] / ['B', topicKey, i] = example from the topic pages,
            ['C', 'A'|'B', cardIndex] = example used on the flash card,
            or a new example object {k, t, ar, en}. k: 'ind' industrial, 'be' back-end, 'own' your project. */
const QUIZ_EG_A = [
  /* model */
  { k: 'ind', t: 'Effectiveness = actual / maximum possible', ar: 'الرقم 25 هو حرارة دخول البارد، يعني أقصى فرق حرارة ممكن. الفعالية = الحرارة الفعلية ÷ القصوى الممكنة، زي كفاءة المحرك مقارنةً بالحد النظري (Carnot): النسبة للمستحيل المثالي.', en: 'The twenty-five is the cold inlet temperature, which sets the maximum possible temperature difference. Effectiveness is the actual heat transfer divided by the maximum possible, like the efficiency of an engine compared with its theoretical limit.' },
  ['C', 'A', 3],
  { k: 'be', t: 'Diminishing returns when adding servers', ar: 'لو زوّدت المساحة (A) الفعالية بتزيد لكن بتتشبع: ضعف المساحة مش ضعف الفعالية. زي إضافة سيرفرات: أول 4 بيفرقوا جداً، والـ 40 بعدهم تأثيرهم أقل (Amdahl).', en: 'If we increase the area, the effectiveness grows but saturates. Doubling the area does not double the effectiveness, as when adding servers gives less and less benefit.' },
  { k: 'be', t: 'A special case to avoid 0/0', ar: 'الصيغة العامة فيها قسمة (1 − C_r·z) بتبقى 0 لما C_r = 1 (وكمان بسط 0)، فبنستخدم الصيغة الحدية ε = NTU/(1+NTU). زي guard clause بتتأكد من القسمة على صفر قبل ما تحسب.', en: 'The general formula divides by one minus C_r times z, which becomes zero when C_r equals one, so we use the limiting formula. It is a guard clause that avoids a division by zero.' },
  ['A', 'proj', 1],
  ['C', 'A', 5],
  { k: 'be', t: 'Negative log-likelihood is a loss', ar: 'الـ NLogL هي الـ loss: بنصغّرها = بنعظّم الـ likelihood. نفس الـ cross-entropy loss اللي بتدرّب بيه classifier. −151.4 يعني log-likelihood = +151.4.', en: 'The negative log-likelihood is a loss that we minimise, which is the same as maximising the likelihood. It is the same idea as the cross-entropy loss used to train a classifier.' },
  { k: 'be', t: 'A density can be larger than one', ar: 'الكثافة (PDF) مش احتمال، فممكن تعدّي 1 لما التوزيع ضيق: لو latency بالثواني متركّز في 0.02 ثانية، الكثافة 50. الاحتمال (المساحة) هو اللي ≤ 1. عشان كده log-likelihood ممكن تكون موجبة.', en: 'A density is not a probability, so it can exceed one when the distribution is narrow. A latency in seconds concentrated in a window of twenty milliseconds has a density of fifty. Only the area is bounded by one.' },
  { k: 'ind', t: 'Candidates depend on the type of variable', ar: 'اختيار المرشحين بيتحدد بطبيعة المتغير: موجب ومنحرف (مطالبات التأمين، الأمطار) = Gamma أو Lognormal. متماثل (الطول) = Normal. لازم تقارن مش تفترض.', en: 'The candidates depend on the nature of the variable. Positive and skewed quantities, such as insurance claims or rainfall, suggest gamma or lognormal, while symmetric ones suggest normal. We compare them instead of assuming.' },
  { k: 'ind', t: 'AIC penalises extra parameters', ar: 'توزيع بمعاملات أكتر بيطابق الداتا أحسن دايماً، لكن بيعقّد الموديل. معيارا AIC وBIC بيعاقبوا زيادة المعاملات: التحسن لازم يستاهل.', en: 'A distribution with more parameters always fits better but is more complex. Criteria such as AIC and BIC penalise extra parameters, so the improvement must be worth it.' },
  ['C', 'A', 9],
  ['C', 'A', 14],
  { k: 'be', t: 'Stratified sampling', ar: 'نقط LHS بتقع جوّه خانات متساوية الاحتمال (strata) ومش على الأطراف بالظبط، فأقصى مستوى coded أقل من 1. زي stratified sampling في اختبار A/B: عينة من كل شريحة.', en: 'Latin hypercube points fall inside equal-probability bins, not exactly at the ends, so the maximum coded level is below one. It is like stratified sampling in an A/B test, with a sample from each segment.' },
  ['A', 'doe', 2],
  ['C', 'A', 11],
  ['A', 'mc', 3],
  { k: 'be', t: 'Polynomial features: counting the columns', ar: '3 متغيرات في سطح تربيعي = 1 ثابت + 3 خطي + 3 مربع + 3 تفاعل = 10 معامل. نفس عدد أعمدة PolynomialFeatures(degree=2) في sklearn لـ 3 features.', en: 'Three variables in a quadratic surface give one constant, three linear, three squared and three interaction terms, ten coefficients. It is the number of columns of a degree-two polynomial feature expansion.' },
  ['C', 'A', 13],
  { k: 'be', t: 'Interaction effects', ar: 'الـ bilinear بيضيف حدود التفاعل (x₁x₂): تأثير متغير بيعتمد على التاني. زي إن الـ cache بيفيد بس لما الـ DB بطيء: تأثيره مش ثابت لوحده.', en: 'The bilinear surface adds interaction terms, where the effect of one variable depends on another. A cache helps only when the database is slow, so its effect is not constant on its own.' },
  { k: 'be', t: 'Every added feature must pay for itself', ar: 'الـ R² المعدّل بيعاقب المعاملات الزيادة: لازم التحسن يستاهل. زي قاعدة في الكود: كل dependency جديدة لازم تبرّر وجودها، مش بس «بتزوّد حاجة».', en: 'The adjusted R-squared penalises extra coefficients, so the improvement must justify them, just as every new dependency in a codebase must justify its existence.' },
  ['A', 'doe', 4],
  { k: 'be', t: 'Feature importance needs scaled inputs', ar: 'لما المتغيرات مرمّزة (−1 إلى 1)، حجم كل معامل بيعبّر عن قوة تأثير المتغير، زي feature importance. من غير ترميز مقارنة المعاملات مش عادلة.', en: 'When the variables are coded between minus one and one, the size of each coefficient shows the strength of the variable, like feature importance. Without coding, the comparison would not be fair.' },
  ['C', 'A', 19],
  { k: 'ind', t: 'A smooth curve rounds a sharp corner', ar: 'كثيرة الحدود ناعمة، فلما بتركّبها على منحنى فيه نقطة كسر (kink) بتقصّ الركن. زي CNC أو robot بيعمّل الزاوية الحادة: النتيجة المتوسطة بتتغير شوية.', en: 'A polynomial is smooth, so fitted to a curve with a kink it cuts the corner. It is like a robot or a CNC machine rounding a sharp corner, which shifts the average slightly.' },
  ['B', 'ml', 4],
  ['A', 'proj', 3],
  { k: 'be', t: 'Clamp inputs to valid ranges', ar: 'العينة العشوائية ممكن تطلع قيمة مستحيلة (تدفق سالب). بنقصّها لحد أدنى معقول قبل الموديل. زي input validation في الـ API: ما تعدّيش قيمة مستحيلة للمنطق.', en: 'A random sample can give an impossible value, such as a negative flow. We clamp it to a valid minimum before the model, as input validation in an API rejects impossible values.' },
  ['A', 'rsa', 1],
  { k: 'be', t: 'Measuring before and after cancels linear drift', ar: 'الفرق المركزي بياخد نقطة قبل ونقطة بعد القيمة، فخطأ الدرجة الأولى بيتلاشى (الخطأ من الدرجة الثانية h²). زي ما بتقيس قبل وبعد deploy بشكل متماثل عشان الانحراف الخطي يتلغي.', en: 'The central difference uses a point before and a point after, so the first-order error cancels and only the second-order error remains. It is like measuring symmetrically before and after a change.' },
  { k: 'ind', t: 'Sensitivity above one is gearing', ar: 'S = 1.22 > 1 معناها تضخيم: تغيير 1% في الحرارة بيغيّر Q بـ 1.22%. زي الرافعة (leverage) في المالية: التغيير الصغير بيتكبّر في النتيجة.', en: 'A sensitivity of one point two two means amplification: a one percent change in temperature changes the heat duty by one point two two percent. It is like leverage in finance, where small changes are magnified.' },
  ['A', 'rsa', 3],
  ['C', 'A', 26],
  ['A', 'rsa', 0],
  ['C', 'A', 27],
  { k: 'be', t: 'Reporting only the mean and σ', ar: 'الـ RSA بيدّي μ وσ بس، فلما بنرسم توزيع بنفترض Normal. زي إنك تقول p50 وσ للـ latency وتفترض تماثل، وهو في الحقيقة منحرف بذيل طويل.', en: 'The sensitivity analysis gives only the mean and the standard deviation, so to draw a distribution we assume a normal one. It is like reporting a median and a deviation for latency and assuming symmetry, while the real one is skewed.' },
  ['C', 'A', 28],
  ['A', 'mc', 0]
];

const QUIZ_EG_B = [
  /* monitoring */
  ['B', 'strat', 0],
  ['B', 'strat', 2],
  { k: 'ind', t: 'Scheduled inspections are time-based', ar: 'خزان التخزين بيتفتّش بفترات ثابتة (معيار API 653) = تفتيش دوري، يعني preventive حسب الوقت مش حسب الحالة المقاسة. زي penetration test ربع سنوي أو rotate للشهادات.', en: 'A storage tank inspected at fixed intervals is a time-based, preventive approach, not a condition-based one. It is like a quarterly security audit or a scheduled certificate rotation.' },
  ['B', 'strat', 4],
  { k: 'be', t: 'Forecast error is a residual', ar: 'الـ residual = المقاس − المتوقع. زي ما تتوقع الـ QPS من الموديل وتطرح الفعلي: الفرق هو اللي بتراقبه وتحط له threshold، مش الرقم الخام.', en: 'The residual is the measured value minus the expected one. If we forecast the request rate and subtract the actual one, the difference is what we monitor and compare with a threshold.' },
  ['C', 'B', 6],
  ['B', 'fdd', 0],
  ['B', 'fdd', 2],
  { k: 'ind', t: 'Remaining useful life', ar: 'الـ prognostics بتقدّر العمر المتبقي: زي صحة بطارية الموبايل (80% بعد 12 شهر) أو تآكل تيل الفرامل. وفي الباك إند: وقت امتلاء الـ disk المتوقع.', en: 'Prognostics estimates the remaining useful life, like the health of a phone battery or the wear of brake pads. In back-end work it is the predicted time until the disk is full.' },
  ['C', 'B', 11],
  ['B', 'strat', 4],
  ['C', 'B', 12],
  { k: 'be', t: 'Isolability: which component is faulty?', ar: 'الـ detection بتقول «فيه مشكلة»، والـ isolability بتقول «في السيرفس X وفي الـ region Y». من غير عزل، الـ on-call بيضيّع ساعات يدوّر.', en: 'Detection says that something is wrong, while isolability says which service in which region. Without isolation the on-call engineer wastes hours searching.' },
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
  { k: 'ind', t: 'Statistical process control in factories', ar: 'مصانع كتير بتراقب بـ control charts (Shewhart) لمتغير واحد. Tong & Crowe طبّقوا PCA على الـ residuals: امتداد متعدد المتغيرات بيكشف أخطاء أصغر ويحدد الحساس الغلط.', en: 'Factories use control charts to monitor one variable at a time. Applying PCA to the residuals is the multivariate extension, which detects smaller errors and identifies the faulty sensor.' },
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
  { k: 'be', t: 'Evaluate before the incident, not after', ar: 'التدريب بيشوف الدورة كاملة لحد العطل، لكن الاختبار بيقف قبل العطل بفترة (مجهولة)، وده شبه الواقع: بتتنبأ قبل ما الحادثة تحصل. زي اختبار predictor للـ incidents على تاريخ مقطوع.', en: 'The training data show the whole life until the failure, but the test data stop some time before it, like reality: we predict before the incident. It is like testing an incident predictor on a truncated history.' },
  { k: 'be', t: 'Alert severity by time horizon', ar: 'فئة urgent = RUL قليل (حتى 50 دورة). زي disk هيتملي خلال ساعتين (critical) مقابل أسبوعين (warning): الأفق الزمني بيحدد الأولوية.', en: 'The urgent class has a short remaining life, up to fifty cycles. It is like a disk that will be full in two hours, which is critical, against two weeks, which is a warning.' },
  ['B', 'ctx', 1],
  ['C', 'B', 42],
  { k: 'be', t: 'Traffic modes found by a mixture model', ar: 'الترافيك له أنماط: weekday، weekend، يوم sale. الـ GMM بيلاقيها كـ clusters، وبنختار عددها بـ AIC (يعاقب التعقيد الزيادة) مش بالعين.', en: 'Traffic has modes: weekday, weekend and sale day. A Gaussian mixture finds them as clusters, and we choose their number with AIC, which penalises extra complexity.' },
  { k: 'ind', t: 'Fraud detection with only normal transactions', ar: 'One-Class SVM بيتعلّم حدود «الطبيعي» بس. زي كشف احتيال البطاقات لما عندك ملايين العمليات الطبيعية وقليل جداً من الاحتيال المعروف: أي حاجة برّه الحدود تتعلّم.', en: 'A one-class SVM learns only the boundary of normal behaviour, as in card fraud detection when we have millions of normal transactions and very few known frauds. Anything outside the boundary is flagged.' },
  { k: 'be', t: 'Labels only define "normal"', ar: 'استخدمنا الـ labels (RUL) بس لتعريف الطبيعي (فئة long)، وبعدين الكشف unsupervised. زي ما تعرّف الـ baseline من release «known-good» وتقارن الباقي بيه.', en: 'We used the labels only to define normal behaviour, the long-life class, and the detection is unsupervised. It is like defining the baseline from a known-good release and comparing everything else with it.' },
  /* ML */
  { k: 'ind', t: 'Soft sensors: estimate what is expensive to measure', ar: 'PEMS بيقدّر الانبعاثات (NOx مثلاً) من متغيرات العملية (حرارة، حمل) بدل محلل غالي. فكرة الـ soft sensor: موديل من داتا بيحل محل قياس صعب.', en: 'A predictive emissions monitoring system estimates the emissions from process variables such as temperature and load, instead of an expensive analyser. It is a soft sensor: a data model replaces a difficult measurement.' },
  ['C', 'B', 45],
  ['C', 'B', 46],
  { k: 'be', t: 'A health check that always says OK', ar: 'لو الأعطال 1% بس، health check بيرد «سليم» دايماً هيبقى دقته 99%، وهو عديم الفايدة. عشان كده في الأعطال النادرة بنستخدم recall وprecision مش accuracy.', en: 'If outages happen one percent of the time, a health check that always says healthy is ninety-nine percent accurate and completely useless. For rare faults we use recall and precision, not accuracy.' },
  { k: 'ind', t: 'Airport security and medical screening', ar: 'لما تفويت التهديد (FN) أخطر بكتير من إنذار كاذب، بنخفض الـ threshold: الأمن في المطارات والفحص الطبي بيقبلوا إنذارات كاذبة كتير عشان ما يفوتوش حاجة خطيرة.', en: 'When missing a threat is much worse than a false alarm, we lower the threshold. Airport security and medical screening accept many false alarms in order not to miss something dangerous.' },
  { k: 'be', t: 'Sweeping the alert threshold', ar: 'كل threshold بيدّي نقطة (نسبة إنذارات كاذبة، نسبة كشف). الـ ROC هي كل النقط دي، وبتختار منها حسب تكلفة العطل الفايت مقابل تعب الـ on-call.', en: 'Every threshold gives one point: a false alarm rate and a detection rate. The ROC curve contains all of them, and we choose according to the cost of a missed incident against the cost of waking the on-call engineer.' },
  ['C', 'B', 47],
  { k: 'be', t: 'Error in the units of the metric', ar: 'RMSE = 40 ms مفهومة فورًا لأنها بنفس وحدة الـ latency. MSE = 1600 ms² مش حاسة بيها. عشان كده بنعرض RMSE للناس.', en: 'An RMSE of forty milliseconds is immediately understandable because it has the units of the latency. A mean square error of sixteen hundred square milliseconds is not.' },
  { k: 'be', t: 'A flat rule: simple, stable, always off', ar: 'قاعدة «دايماً 10 سيرفرات» بسيطة ومستقرة لكنها غلط في كل وقت تقريباً: bias عالي وvariance قليل (underfitting). مش بتتأثر بالداتا لكن مش بتتبعها كمان.', en: 'A rule that always uses ten servers is simple and stable but wrong most of the time: high bias and low variance, which is underfitting. It does not follow the data.' },
  ['C', 'B', 50],
  ['B', 'ml', 2],
  { k: 'be', t: 'Leave one out when data are scarce', ar: 'Leave-one-out: تدرّب على كل الحالات إلا واحدة وتختبر عليها، وتكرر. مفيد لما الداتا قليلة (حوادث قليلة)، لكنه غالي (k = n تدريب).', en: 'Leave-one-out trains on all the cases but one and tests on the missing one, then repeats. It is useful when data are scarce, such as few incidents, but it is expensive because it needs n trainings.' },
  { k: 'be', t: 'Are the user segments really distinct?', ar: 'الـ silhouette قريب من 1 معناه إن الـ clusters متباعدة ومتماسكة. لو قسّمت الـ traffic لشرائح وقيمتها قريبة من 0، الشرائح متداخلة والتقسيم ملوش قيمة.', en: 'A silhouette close to one means that the clusters are compact and well separated. If we split the traffic into segments and the value is near zero, the segments overlap and the split is not meaningful.' },
  ['C', 'B', 54],
  ['B', 'ml', 4],
  ['C', 'B', 53]
];

/* Replacements for questions where a more specific example fits better (kept apart so the lists above stay aligned by index). */
QUIZ_EG_A[30] = { k: 'own', t: 'Only the bottleneck stream controls Q', ar: 'في مشروعك التيار الساخن هو C_min، فـ Q بيتحدد بيه تقريباً. التيار البارد بيأثر بس من خلال C_r. زي سلسلة طلبات: بطء الخدمة اللي مش على الـ critical path ما بيغيّرش الـ latency الكلي كتير.', en: 'In the project the hot stream is the minimum capacity rate, so it controls the heat duty. The cold stream acts only through the capacity ratio. In a chain of requests, slowing a service that is not on the critical path barely changes the total latency.' };
QUIZ_EG_A[35] = { k: 'ind', t: 'Linearising a strongly nonlinear system fails', ar: 'تقريب خطي بيشتغل لما التشتت صغير. لو المتغير بيتحرك في مدى واسع والموديل منحني بشدة (زي ضغط الغاز قرب نقطة حرجة أو latency قرب تشبّع السيرفر)، الخط المماس بيغلط والـ RSA بيقلّل σ جداً.', en: 'A linear approximation works when the spread is small. If the input moves over a wide range and the model is strongly curved, as the latency of a server near saturation, the tangent line is wrong and the sensitivity method underestimates the spread.' };
QUIZ_EG_B[1] = { k: 'be', t: 'The time between the warning and the outage', ar: 'الـ P-F interval هو المدة من أول علامة ممكن تكتشفها (P) لحد العطل الفعلي (F). مثال: الـ memory بيبدأ يزيد قبل الـ OOM بساعات، والـ disk بيبدأ يكتب أخطاء قبل ما يموت. لازم تفحص بوتيرة أقصر من الفترة دي.', en: 'The P-F interval is the time from the first detectable sign to the actual failure. Memory starts growing hours before an out-of-memory crash, and a disk logs errors before it dies. We must check more often than this interval.' };
QUIZ_EG_B[3] = { k: 'ind', t: 'Fuel consumption at a standard speed', ar: 'مقارنة استهلاك وقود عربيتين لازم تتم عند نفس السرعة والحمل (زي اختبار WLTP). نفس الحاجة مع KPI المبادل: بتصحّحها لظروف مرجعية عشان الفرق يبقى بسبب الحالة مش بسبب الحمل.', en: 'We compare the fuel consumption of two cars at the same speed and load, as in a standard test cycle. The exchanger KPI is corrected to reference conditions in the same way, so that a difference reflects the condition and not the load.' };
QUIZ_EG_B[46] = { k: 'be', t: 'A bigger model always fits training data better', ar: 'إضافة features كتير بتزوّد R² دايماً حتى لو عشوائية. R² المعدّل بيخصم عقوبة على كل معامل زيادة، فبيزيد بس لو التحسن حقيقي. زي code review بيرفض dependency مش بتدّي قيمة.', en: 'Adding more features always raises the R-squared, even random ones. The adjusted version subtracts a penalty for every extra coefficient, so it rises only if the improvement is real.' };

function quizEgResolve(entry) {
  if (!entry) return null;
  if (!Array.isArray(entry)) return entry;
  if (entry[0] === 'C') return cardEgResolve((entry[1] === 'A' ? CARD_EG_A : CARD_EG_B)[entry[2]]);
  return cardEgResolve(entry);
}
function attachQuizExamples(bank, list) { bank.forEach((q, i) => { q.eg = quizEgResolve(list[i]); }); }
