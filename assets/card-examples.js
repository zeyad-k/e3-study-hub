/* One example per flash card. Entries are either a reference ['A', topicId, index] / ['B', topicKey, index]
   to an example that already exists in a-topics.js / b-examples.js, or a new example object {k, t, ar, en}.
   k: 'ind' industrial / well known, 'be' back-end analogy, 'own' from your project. */
const CARD_EG_A = [
  ['A', 'proj', 2], ['A', 'uq', 3], ['A', 'proj', 0],
  { k: 'be', t: 'NTU is a size-to-workload ratio', ar: 'الـ NTU مش حجم المبادل لوحده، هو حجمه نسبةً للشغل اللي عليه. زي سيرفر: 16 core عادي لـ 100 طلب في الثانية، وقليل جداً لـ 100,000. المهم النسبة بين السعة والحمل.', en: 'NTU is not the absolute size of the exchanger, it is its size relative to the duty. A sixteen-core server is plenty for a hundred requests per second and tiny for a hundred thousand.' },
  { k: 'be', t: 'min(capacity, demand) has a kink', ar: 'الـ throughput = أصغر قيمة بين سعة النظام والطلب. عند النقطة اللي الطلب بيعدّي فيها السعة، الـ bottleneck بيتبدّل والمنحنى بيتكسر. نفس الـ kink اللي في C_min لما C_hot وC_cold يتقابلوا.', en: 'Throughput is the minimum of the capacity and the demand. At the point where the demand passes the capacity the bottleneck switches and the curve has a kink, as when the minimum capacity rate switches streams.' },
  ['A', 'uq', 2], ['A', 'uq', 0],
  { k: 'be', t: 'Fitting on a quiet month, deploying before Black Friday', ar: 'لو طابقت توزيع الـ traffic على شهر هادي، الموديل هيستهين بالذروة. نفس حدود سنة داتا واحدة وافتراض الاستقلال، فلازم تذكرها صراحة.', en: 'If we fit the traffic distribution on a quiet month, the model underestimates the peak. The same limits apply to a single year of data and to the independence assumption, so we must state them.' },
  ['A', 'doe', 1], ['A', 'doe', 3], ['A', 'doe', 2],
  { k: 'ind', t: 'Response surface methodology comes from the chemical industry', ar: 'الـ RSM وCCD اتطوّروا في الخمسينات (Box وWilson) لتحسين العمليات الكيماوية: ضغط، حرارة، زمن تفاعل. بنفس الفكرة: كام تجربة بس تقدّر منها الانحناء.', en: 'Response surface methodology and the central composite design were developed in the nineteen fifties for chemical processes, to estimate the curvature with a small number of experiments.' },
  ['A', 'doe', 4],
  { k: 'be', t: 'A trend line of latency vs load', ar: 'لما بتحط trend line على latency ضد الحمل في Grafana أو Excel، ده least squares: b = (XᵀX)⁻¹Xᵀy. نفس معادلة المعاملات اللي بتطلّع الـ response surface.', en: 'When we add a trend line of latency against load in a spreadsheet, it is a least squares fit, the same equation that gives the coefficients of the response surface.' },
  { k: 'be', t: 'Feature scaling before regression', ar: 'قبل ما تدرّب موديل بتعمل scaling للـ features (z-score أو min-max) عشان وحدة كبيرة (bytes) ما تسيطرش على وحدة صغيرة (ms). نفس سبب المتغيرات المرمّزة (من −1 لـ 1).', en: 'Before training a model we scale the features so that a large unit, such as bytes, does not dominate a small one, such as milliseconds. This is why we use coded variables between minus one and one.' },
  { k: 'be', t: '100 % coverage does not mean no bugs', ar: 'الـ test coverage 100% معناه إن الكود اتشغّل مش إنه صح. زي R² عالي: بيقول الموديل كويس على النقط اللي اتركّب عليها، ومبيقولش حاجة عن اللي برّاها.', en: 'One hundred percent test coverage only says that the code was executed, not that it is correct. A high R-squared likewise describes the points used for the fit, and says nothing about the others.' },
  ['B', 'ml', 0],
  ['B', 'ml', 2], ['A', 'mc', 1], ['A', 'mc', 2],
  { k: 'be', t: 'Replay the same traffic in an A/B comparison', ar: 'لما بتقارن إصدارين من السيرفس، بتبعتلهم نفس الـ requests (replay) عشان الفرق يبقى بسبب الكود مش بسبب اختلاف الحمل العشوائي. نفس سبب استخدام نفس العينات للموديل والسطح.', en: 'When we compare two versions of a service we replay the same requests, so that the difference comes from the code and not from random load. This is why the model and the surface use the same samples.' },
  ['A', 'doe', 0],
  ['A', 'rsa', 2],
  { k: 'be', t: 'Local vs global: tune around the current value, or scan the range', ar: 'المحلية: غيّر الـ cache TTL حوالين القيمة الحالية. العالمية: جرّب المدى كله، لأن معامل ممكن ما يأثرش في الحمل العادي ويبقى حاسم في الذروة.', en: 'A local sensitivity changes the cache TTL around its current value. A global one scans the whole range, because a parameter can be irrelevant in normal traffic and decisive at the peak.' },
  ['A', 'rsa', 3], ['A', 'rsa', 0],
  { k: 'ind', t: 'Linear risk approximations underestimate the tails', ar: 'في المالية، حساب مخاطر محفظة فيها options بتقريب خطي (delta-normal) بيقلّل المخاطر لأن الانحناء مهمل. نفس سبب إن σ بتاعة RSA أقل من المرجع.', en: 'In finance, a delta-normal risk estimate of a portfolio with options underestimates the risk because it neglects the curvature. It is the same reason why the RSA standard deviation is below the reference.' },
  { k: 'be', t: 'Micro-benchmark step size', ar: 'لو غيّرت parameter بنسبة صغيرة جداً هتتدفن في ضوضاء الـ benchmark من تشغيلة لتشغيلة، ولو كبيرة هتخرج من المنطقة الخطية. لازم خطوة وسط، وتتأكد بخطوتين.', en: 'If we change a parameter by a tiny amount, the effect is buried in the run-to-run noise of the benchmark, and if we change it too much we leave the linear region. We need a middle step and we check with two.' },
  { k: 'be', t: 'Independence is an assumption: shared dependencies', ar: 'قانون جمع التباين بيفترض استقلال. لو 3 سيرفسات بتعتمد على نفس الـ database، بطء الـ DB بيأثر عليهم مع بعض والتباين الحقيقي أكبر. لازم تذكر الافتراض.', en: 'The sum of variances assumes independence. If three services depend on the same database, a slow database affects all of them together and the real variance is larger, so we must state the assumption.' },
  ['A', 'proj', 3]
];

const CARD_EG_B = [
  ['B', 'strat', 1], ['B', 'strat', 0], ['B', 'strat', 2], ['B', 'strat', 4], ['B', 'strat', 3],
  { k: 'be', t: 'Production metrics vs a controlled load test', ar: 'في staging بتتحكم في الحمل وتكرّره (زي DOE). في production بتراقب بس، ومش هتقدر تختار الترافيك. فلازم تتأكد إن الداتا اللي عندك بتغطي الحالات اللي تهمك.', en: 'In staging we control and repeat the load, as in a designed experiment. In production we only observe, so we must check that our data cover the conditions that matter.' },
  { k: 'be', t: 'A queueing formula vs a forecasting model', ar: 'معادلة الـ queueing (فيزيائية) بتتوقع الأداء لمنتج جديد لسه ما اتطلقش (extrapolation)، لكن موديل ML على ترافيك السنة اللي فاتت لازم يكون عنده تاريخ مشابه.', en: 'A queueing formula, which is knowledge-based, can predict the performance of a new product, while a model trained on last year traffic needs a similar history.' },
  ['B', 'fdd', 0], ['B', 'fdd', 2],
  { k: 'be', t: 'Checksums and RAID parity', ar: 'الـ redundancy هي أساس كشف الأعطال: الـ checksum والـ parity في RAID بيخلّوك تكتشف تلف البيانات لأن فيه معلومة زيادة بتتقارن. من غير معلومة زيادة ما فيش حاجة تقارن بيها.', en: 'Redundancy is the basis of fault detection: checksums and RAID parity reveal corrupted data because extra information is compared. Without redundancy there is nothing to compare with.' },
  ['B', 'fdd', 3],
  { k: 'be', t: 'Three kinds of failures in a service', ar: 'تغيّر بارامتر تدريجي = memory leak بيزيد. تغيّر هيكلي = dependency اتشالت أو config اتغيّر. عطل حساس/actuator = الـ monitoring agent واقف أو valve عالقة. نفس التصنيف التلاتي.', en: 'A gradual parameter change is a growing memory leak. A structural change is a removed dependency or a configuration change. A sensor fault is a stopped monitoring agent.' },
  { k: 'be', t: 'Alerting: rules, classifiers or anomaly detection', ar: 'عندك موديل وSLO = قواعد threshold. عندك incidents قديمة بـ labels = classifier. عندك metrics طبيعية بس = anomaly detection. نفس الاختيار الثلاثي.', en: 'With a model and an SLO we use threshold rules. With labelled past incidents we train a classifier. With only normal metrics we use anomaly detection.' },
  ['B', 'fdd', 4],
  { k: 'be', t: 'Burn rate = error rate / SLO threshold', ar: 'في Google SRE بيحسبوا burn rate = معدل الخطأ ÷ الحد المسموح. لو أكبر من 1 يبقى بتستهلك الـ error budget أسرع من اللازم ويطلع alert. ده نفس الـ NDR بالظبط.', en: 'In site reliability engineering the burn rate is the error rate divided by the allowed rate. Above one we are consuming the error budget too fast and an alert fires. It is the same as the normalised residual.' },
  ['B', 'pca', 2],
  ['B', 'dr', 0],
  { k: 'ind', t: 'Sensor fusion: GPS and accelerometer', ar: 'الموبايل أو الطيارة بتجمع GPS وaccelerometer، وكل واحد بوزن 1/σ². الأدق بياخد وزن أكبر، والنتيجة أدق من الاتنين. ده نفس منطق Σ⁻¹ في DR (وفي Kalman filter).', en: 'A phone or an aircraft combines GPS and accelerometer data, weighting each by the inverse of its variance. The more accurate one gets a larger weight, and the result is more accurate than either. This is the logic of the inverse covariance in reconciliation.' },
  { k: 'be', t: 'Voting among replicas reduces the error', ar: 'لما بتقرا من 3 replicas وتاخد المتوسط أو الأغلبية، الخطأ بيقل لأن فيه معلومة زيادة. ده نفس ليه DR بيقلل التباين.', en: 'When we read from three replicas and take the average or the majority, the error decreases because there is extra information. This is why reconciliation reduces the variance.' },
  ['B', 'dr', 3],
  { k: 'be', t: 'A reconciliation job alerts only on gaps that noise cannot explain', ar: 'الـ job الليلي اللي بيقارن العدّادات مبيعملش alert على أي فرق، لأن فيه فروق توقيت طبيعية. بيحسب الحد اللي الضوضاء بتفسّره، وفوقه يبقى فيه مشكلة. ده اختبار χ² بالظبط.', en: 'A nightly job that compares counters does not alert on every gap, because small timing differences are normal. It computes the gap that the noise can explain, and alerts above it. This is the chi-square test.' },
  { k: 'be', t: 'Only independent invariants count', ar: 'لو عندك 3 فحوصات للـ pipeline لكن اتنين منهم بيفحصوا نفس الـ invariant، فعدد الفحوصات المستقلة 2 مش 3. درجات الحرية = القيود المستقلة (rank).', en: 'If three checks of a pipeline test the same invariant twice, there are only two independent checks. The degrees of freedom equal the number of independent constraints, the rank.' },
  { k: 'be', t: 'A green CI is not proof of no bugs', ar: 'نجاح الـ test معناه إن مفيش دليل على عطل، مش ضمان إنه مفيش. زي اختبار χ² الناجح: ممكن أخطاء صغيرة تعدّي.', en: 'A green build means that there is no evidence of a failure, not a guarantee that there are none. A passed chi-square test is the same: small errors can pass.' },
  ['B', 'dr', 2],
  { k: 'be', t: 'git bisect: eliminate one at a time', ar: 'عشان تلاقي الـ commit اللي كسر حاجة، بتستبعد واحد واحد (git bisect). ونفس الشيء مع الـ serial elimination: بتشيل قياس قياس وتشوف مين بيخفّض γ أكتر.', en: 'To find the commit that broke something we eliminate candidates one at a time with git bisect. Serial elimination works the same way: we remove one measurement at a time and see which one lowers the statistic the most.' },
  { k: 'be', t: 'Measured, derived and unobservable quantities', ar: 'في الـ observability: قيمة مقاسة (counter)، وقيمة تتحسب من غيرها (errors = total − success)، وقيمة مش ممكن تتعرف لأن مفيش log (unobservable). نفس تصنيف المتغيرات في DR.', en: 'In observability some values are measured, some can be derived from others, such as errors equal total minus success, and some cannot be known because nothing is logged. This is the classification of the variables.' },
  { k: 'be', t: 'Infer a missing counter from the balance', ar: 'لو عدّاد الـ retries مش موجود، ممكن تحسبه من الـ balance: attempts − unique requests. ده المتغير unmeasured observable، وبنشيله من المعادلات بإسقاطها على المقاس.', en: 'If the retry counter does not exist, we can compute it from the balance: attempts minus unique requests. It is an unmeasured but observable variable, and we eliminate it by projecting the equations.' },
  { k: 'ind', t: 'Energy balances are nonlinear', ar: 'موازين الطاقة في محطة بخار فيها حاصل ضرب (تدفق × enthalpy)، فمش خطية. بنحلها بتكرار: خطّ وحل (SQP)، زي طريقة Newton. ده معيار VDI 2048 في المحطات.', en: 'Energy balances in a steam plant contain products of flow and enthalpy, so they are nonlinear. We solve them iteratively, linearising at each step as in the Newton method, which is the approach used for plant data.' },
  ['B', 'dr', 1],
  { k: 'be', t: 'Three cheap counters instead of one expensive meter', ar: 'بدل ما تشتري عدّاد غالي ودقيق، بتستخدم 3 عدّادات رخيصة لنفس الكمية وتصالحهم بالـ balance. النتيجة المصالَحة بتبقى قريبة من دقة الغالي. ده بالظبط استخدام DR في المونيتورنج.', en: 'Instead of buying one expensive and accurate meter, we use three cheap counters of the same quantity and reconcile them with the balance. The reconciled result can be close to the accuracy of the expensive one.' },
  { k: 'be', t: 'Reconciliation assumes steady state', ar: 'في وقت deploy أو spike، الـ counters بتتأخر عن بعض والفرق مش خطأ حساس، هو تأخير. لو افترضت steady state هتفسّره غلط كـ gross error.', en: 'During a deploy or a spike the counters lag behind each other, and the gap is a delay, not a sensor error. Assuming steady state would wrongly read it as a gross error.' },
  ['B', 'pca', 0], ['B', 'pca', 3],
  { k: 'be', t: 'Bytes and milliseconds in the same vector', ar: 'لو حطيت bytes وms في نفس الـ vector من غير scaling، الـ bytes (أرقام ضخمة) هتسيطر على PC1. لازم standardise عشان الوحدة ما تحدّدش النتيجة.', en: 'If bytes and milliseconds are in the same vector without scaling, the bytes, which are huge numbers, dominate the first component. We must standardise so that the unit does not decide the result.' },
  { k: 'ind', t: 'Height and weight: one "size" axis', ar: 'الطول والوزن مرتبطين، فالمحور الأول (حجم الجسم) بيشرح معظم التباين، والتاني (نحيف مقابل ممتلئ) بيشرح الباقي. المحورين متعامدين وغير مرتبطين.', en: 'Height and weight are correlated, so the first axis, the body size, explains most of the variance, and the second one, slim against heavy, explains the rest. The axes are orthogonal and uncorrelated.' },
  { k: 'be', t: 'The first axis is often the overall load', ar: 'في metrics السيرفرات المحور الأول عادة = «الحمل العام» وبيشرح 60–70% من التباين. الـ eigenvalue هو الرقم اللي بيقولك كام من التباين على المحور ده.', en: 'In server metrics the first axis is often the overall load and it explains most of the variance. The eigenvalue is the number that tells how much variance lies on that axis.' },
  { k: 'ind', t: 'JPEG compression: keep enough components', ar: 'ضغط الصور بيحتفظ بالمكونات الأهم بس وبيرمي الباقي. جودة الصورة = نسبة التباين المحتفظ بها. نفس اختيار k من scree plot أو 90–95%.', en: 'Image compression keeps the most important components and discards the rest. The image quality corresponds to the variance that we keep, as when we choose k from the scree plot or from ninety to ninety-five percent.' },
  { k: 'be', t: 'Loadings tell what the axis is made of', ar: 'الـ loadings بتقول إن محور «الحمل» مكوّن من CPU وload average وlatency. والـ score هو مكان كل host على المحور ده. عشان كده تقدر تفسّر المحور.', en: 'The loadings say that the load axis is made of the CPU, the load average and the latency, and the score tells where each host lies on it. This is how we interpret a component.' },
  { k: 'ind', t: 'A daily cycle is not linear', ar: 'لو رسمت دورة يومية (sin ضد cos) بتطلع دايرة. PCA خطي، فمش هيقدر «يفرد» الدايرة في محور واحد. وبرضه لو المتغيرات مش مرتبطة (IDs عشوائية) مفيش حاجة يختصرها.', en: 'A daily cycle plotted as sine against cosine is a circle. PCA is linear, so it cannot flatten it onto one axis, and with uncorrelated variables there is nothing to compress.' },
  ['B', 'pca', 1],
  { k: 'be', t: 'Regression on collinear metrics', ar: 'CPU وload average متتبعين بعض، فمعاملات الانحدار بتبقى غير مستقرة (بتتغير جداً بتغيير بسيط في الداتا). PCR بيستخدم الـ PCs اللي مستقلة بدل المتغيرات المرتبطة.', en: 'The CPU and the load average move together, so the regression coefficients are unstable. Principal component regression uses independent components instead of the correlated variables.' },
  { k: 'be', t: 'High CPU is normal only if traffic is high', ar: '90% CPU طبيعي لما الترافيك عالي، وشاذ لما الترافيك قليل. المسافة الإقليدية بتشوف المتغيرين منفصلين وما بتلاحظش. Mahalanobis بتاخد الارتباط في الحساب فبتكشفه.', en: 'Ninety percent CPU is normal with high traffic and abnormal with low traffic. The Euclidean distance looks at each variable separately and misses it, while the Mahalanobis distance accounts for the correlation.' },
  { k: 'be', t: 'A 5 % threshold means thousands of false alarms', ar: 'threshold 5% معناه إن 1 من كل 20 نقطة طبيعية هتتعلّم كشذوذ. لو بتقيس كل ثانية، يبقى 4,320 إنذار كاذب يومياً! عشان كده بتختار 1% أو 0.1% وقاعدة استمرارية.', en: 'A five percent threshold flags one in twenty normal points. With one measurement per second that is over four thousand false alarms a day, so we use one percent or less and a persistence rule.' },
  ['B', 'ctx', 1],
  { k: 'be', t: 'Spam filter, latency forecast, user segments', ar: 'Classification: الإيميل spam ولا لأ. Regression: توقّع الـ latency (رقم). Clustering: تقسيم المستخدمين لمجموعات من غير labels.', en: 'Classification decides whether an email is spam. Regression forecasts a latency value. Clustering groups users without labels.' },
  { k: 'be', t: 'Alerts: precision and recall', ar: 'Recall = كام من الـ incidents الحقيقية اتكشفت. Precision = كام من الـ alerts اللي رنّت كانت حقيقية. الإنذارات الكاذبة بتقلل الـ precision، والعطل الفايت بيقلل الـ recall.', en: 'Recall is the share of the real incidents that we caught. Precision is the share of the alerts that were real. False alarms lower the precision and missed incidents lower the recall.' },
  ['B', 'ctx', 2], ['B', 'ml', 1], ['B', 'ml', 0],
  { k: 'be', t: 'Tests tuned to pass staging', ar: 'overfitting زي كود متظبّط عشان يعدّي اختبارات staging بالظبط وبيفشل في production. underfitting زي قاعدة بسيطة جداً مبتلقطش أي حاجة. الأول خطأ التدريب واطي والاختبار عالي.', en: 'Overfitting is like code tuned to pass exactly the staging tests and then failing in production. Underfitting is like a rule so coarse that it catches nothing.' },
  { k: 'be', t: 'More diverse tests, simpler code', ar: 'نفس طريقة تقليل overfitting: داتا أكتر وأنواع أكتر من الحالات (test cases متنوعة)، موديل أبسط، وvalidation. زي ما بتكتب tests متنوعة وكود أبسط عشان ما تعدّيش بالصدفة.', en: 'To reduce overfitting we use more and more varied data, a simpler model and validation, just as we write varied tests and simpler code so that we do not pass by accident.' },
  ['B', 'ml', 2],
  { k: 'be', t: 'Rolling-window backtesting', ar: 'cross-validation في داتا زمنية بيتعمل بنافذة متحركة: تدرّب على أسابيع 1–4، تختبر على 5، وتزحلق. بتحافظ على الترتيب الزمني عشان ما تتسربش معلومة من المستقبل.', en: 'For time series, cross-validation uses a rolling window: train on weeks one to four, test on week five and slide. It keeps the time order so that no information leaks from the future.' },
  ['B', 'ctx', 4],
  { k: 'ind', t: 'Physics beats a black box when variables are few', ar: 'زي رادياتير العربية أو مكثف الهواء: لو عندك متغيرين بس، المعادلة الفيزيائية بتتفوّق على black box، ولو عندك كل المتغيرات والداتا، الـ data-driven بيكسب. اختار حسب المعلومات المتاحة.', en: 'For an air-cooled condenser or a car radiator, with only two variables a physical formula beats a black box, but with all the variables and plenty of data, the data-driven model wins.' },
  ['B', 'ml', 4],
  { k: 'be', t: 'You cannot zip random data', ar: 'ملف بيانات عشوائية مينفعش يتضغط (zip) لأن مفيش تكرار. نفس PCA على داتا مش مرتبطة: كل مكوّن بتباين متقارب ومفيش حاجة تتلخّص.', en: 'A file of random bytes cannot be compressed, because there is no redundancy. PCA on uncorrelated data is the same: every component has a similar variance and nothing can be summarised.' },
  { k: 'be', t: 'AI writes the code, you own the review', ar: 'Copilot بيكتب كود، لكن إنت اللي بتراجعه وتختبره وتشرح ليه شغال في الـ PR. لو ما فهمتش اللي بتقدّمه، الأداة هتبقى أحسن منك فعلاً. ده بالظبط كلام الدكتور.', en: 'A coding assistant writes code, but we review it, test it and explain why it works in the pull request. If we do not understand what we present, the tool is indeed better than us.' }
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
  const lab = { ind: ['🏭', 'صناعي / مشهور', 'pink'], be: ['💻', 'باك إند', 'teal'], own: ['🔥', 'من مشروعك', 'yellow'] }[e.k] || ['🔥', 'مثال', 'yellow'];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<div class="egbox"><p><span class="tag ${lab[2]}">${lab[0]} ${lab[1]}</span> <b>${esc(e.t)}</b></p><p>${e.ar}</p><div class="say">${esc(e.en)}</div><button class="btn small" id="egSpeak" data-t="${esc(e.en).replace(/"/g, '&quot;')}">🔊 اسمعها</button></div>`;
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
