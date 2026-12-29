/* Part B glossary. One term per line: group | English term | Arabic term | Arabic explanation | English definition to say. */
window.GLOSSARY = {
key: 'b',
groups: [['b1', 'B1 · المونيتورنج والصيانة'], ['b2', 'B1 · FDD والطرق الصناعية'], ['dr', 'B2 · Data Reconciliation'],
  ['st', 'B3 · الإحصاء ومحاكاة الأعطال'], ['pca', 'B3 · PCA والتمرين'], ['dd', 'B4 · Data-driven models']],
rows: String.raw`
b1|Monitoring|المراقبة|متابعة وفحص حالة أو جودة حاجة على مدى الزمن، بخطة محددة مسبقاً.|Observing and checking the progress or quality of something over time, according to a planned strategy.
b1|Condition monitoring|مراقبة الحالة|اكتشاف وجمع المعلومات والداتا اللي بتوضح حالة الماكينة.|The detection and collection of information and data that indicate the state of a machine.
b1|Degradation / wear-out|التدهور / التآكل|عملية لا رجعية في خصائص المكوّن مع الزمن أو الاستخدام، وممكن توصل لفشل.|An irreversible process in one or more characteristics of an item, which may lead to failure.
b1|Repairable system|نظام قابل للإصلاح|بعد الفشل ممكن يرجع يشتغل بصيانة.|A system that can be restored to a functional condition after a failure.
b1|Breakdown maintenance (run-to-failure)|صيانة بعد العطل|نصلّح لما يبوظ. تكلفة مراقبة صفر، بس مخاطر وتوقف أكتر.|Maintenance is performed only after the failure.
b1|Preventive maintenance|صيانة وقائية|على جدول زمني «صلّحه قبل ما يبوظ»، وممكن تبقى من غير لزوم.|Scheduled maintenance performed before a failure, based on time or cycles.
b1|Condition-based / predictive maintenance (CBM)|صيانة حسب الحالة / تنبؤية|نصلّح لما القياسات تقول. استثمار أعلى ومفاجآت أقل.|Maintenance is performed when the measured condition shows that it is needed.
b1|P–F interval|الفترة من P لـ F|من أول ما التغير يبقى قابل للاكتشاف (P) لحد الفشل (F). بتحدد تردد القياس.|The time between a detectable change in performance and the functional failure.
b1|Early warning|إنذار مبكر|تنبيه قبل ما المشكلة تكبر.|A notification of a developing problem before it becomes a failure.
b1|Continuous (on-line) monitoring|مراقبة مستمرة|داتا بتتجمع على طول.|Data are collected continuously.
b1|Intermittent monitoring|مراقبة متقطعة|داتا على فترات (زي فحص التانكات).|Data are collected periodically.
b1|Risk-based inspection (RBI)|فحص مبني على المخاطر|فترة الفحص بتتحدد حسب المخاطرة، وبتقلل تكلفة الفحص.|The inspection interval is set according to the risk.
b1|Health indicator / KPI|مؤشر الصحة / الأداء|رقم مجمّع من القياسات بيلخص حالة النظام.|An aggregate parameter that summarises the condition of a system.
b1|Threshold|حد الإنذار|القيمة اللي لو اتعدّت نعتبر الحالة غير طبيعية.|The limit that separates normal from faulty behaviour.
b1|Baseline|خط الأساس|وصف السلوك الطبيعي اللي بنقارن بيه، وبيتراجع بعد الصيانة الكبيرة.|A descriptor of the normal behaviour of a machine under various process states.
b1|Boundary conditions|ظروف الحدود|ظروف خارجية (حرارة الجو، الحمل) بتغير الأداء من غير عطل.|External conditions that change performance independently of any fault.
b1|Make them comparable|خلّيهم قابلين للمقارنة|أول قاعدة: فلترة، أو تصحيح للظروف المرجعية، أو مقارنة بموديل New & Clean.|The first rule of monitoring: filter or correct the data so that they can be compared.
b1|Reference (project) conditions|الظروف المرجعية|ظروف ثابتة بنحوّل لها القياسات.|Fixed conditions to which measurements are corrected.
b1|New and clean|جديد ونضيف|أداء المعدة وهي سليمة، مرجع قياس التدهور.|The performance of the equipment in healthy condition, used as a baseline.
b1|Steady-state filter|فلتر الحالة المستقرة|ناخد بس النقط اللي النظام فيها ثابت.|Keeping only the data in which the system is stable.
b1|Control system masking|الكنترول بيخبّي العطل|الكنترول بيعوّض التدهور فالمتغير المتحكَّم فيه يبان سليم؛ بص على المتغيرات المعدَّلة.|The control system compensates degradation, so the controlled variable looks healthy; watch the manipulated variables.
b1|PLC / DCS / SCADA|أنظمة التحكم|PLC: تحكم سريع متكرر. DCS: تحكم مستمر معقد بمركز موحّد. SCADA: إشراف وجمع داتا.|Programmable logic controller, distributed control system and supervisory control and data acquisition.
b1|CEMS|مراقبة الانبعاثات المستمرة|مثال مراقبة مستمرة بحدود قانونية (AIA).|Continuous emission monitoring system, with limits set by law.
b1|Response / controllable / noise variables|استجابة / متحكَّم فيها / ضوضاء|Y: المخرج. C: نقدر نتحكم فيها. N: مابنتحكمش فيها ولازم تدخل في الموديل.|Outputs, variables that can be set, and uncontrolled variables that must be included in the model.
b1|DoE vs monitoring|التجارب مقابل المراقبة|في التجربة بنغيّر المتغيرات بقصد؛ في المراقبة بنستغل اللي بيحصل طبيعي.|In experiments we set the variables; in monitoring we exploit what naturally happens.
b1|Residual|الفرق|المقاس ناقص المتوقع من الموديل.|The difference between the measured value and the value calculated by the model.
b1|Observer|المراقِب (الموديل)|موديل للنظام السليم بيحسب القيم المتوقعة بالتوازي.|A system model that predicts the expected outputs.
b1|Knowledge-based (first-principle) model|موديل فيزيائي|من معادلات الفيزياء: مفهوم ويقدر يستقرئ، بس صعب بناؤه.|Built on physics: understandable and able to extrapolate, but complex to develop.
b1|Data-driven model|موديل من الداتا|سريع البناء، بس مابيستقرئش، وارتباط مش سببية.|Fast to develop, but it relies on correlation and cannot extrapolate beyond the training range.
b1|Grey-box (hybrid) model|موديل رمادي|خليط فيزياء + معاملات متظبطة من الداتا.|A hybrid of physical equations and parameters fitted on data.
b2|Fault|عطل (حالة)|حالة مكوّن اتدهور أو سلوكه مش طبيعي، وممكن تؤدي لفشل.|A condition of a component that degrades or behaves abnormally and may lead to failure.
b2|Failure|فشل (حدث)|انتهاء قدرة العنصر على أداء وظيفته. حدث مش حالة.|The termination of the ability of an item to perform a required function; it is an event.
b2|Fault progression|تطور العطل|تغير شدة العطل مع الزمن.|The change in severity of a fault over time.
b2|Diagnostics|التشخيص|فحص الأعراض لتحديد طبيعة العطل ونوعه ومكانه ومداه.|Examination of symptoms to determine the nature of faults and failures.
b2|Diagnosis vs prognosis|تشخيص مقابل تنبؤ|التشخيص: الحالة دلوقتي (وقبل). التنبؤ: الحالة الجاية.|Diagnosis assesses the current and past health, prognosis the future health.
b2|Remaining useful life (RUL)|العمر المتبقي|عدد دورات التشغيل الباقية قبل الفشل.|The number of operating cycles left before failure.
b2|Descriptor / feature|واصف / ميزة|معلومة مشتقة من قياسات خام أو من ملاحظة خارجية.|A data item derived from raw or processed measurements or observations.
b2|Sign / symptom|علامة / عَرَض|خاصية في الإشارة بتدي معلومة عن الحالة: قيمة، ميل، قفزة، تذبذب.|A characteristic of a signal that shows information about a state.
b2|Fault detection|كشف العطل|هل فيه عطل؟|Is a fault present?
b2|Fault identification (isolation)|تحديد العطل|أنهي عطل وفين؟|Which is the fault and where is it?
b2|Fault diagnosis|تشخيص السبب|إيه السبب؟|What is the cause of the fault?
b2|Analytical (software) redundancy|تكرار تحليلي|العلاقات بين المتغيرات بتدي معلومة زيادة بدل ما نركب حساس تاني. أساس FDD.|Relations among process variables that replace physical redundancy; the basis of fault detection.
b2|Physical (hardware) redundancy|تكرار مادي|أكتر من حساس بيقيس نفس الحاجة.|Several sensors measuring the same quantity.
b2|Feature selection vs extraction|اختيار مقابل استخلاص الميزات|الاختيار: ناخد شوية قياسات أصلية. الاستخلاص: نحوّلها لفضاء أصغر.|Selection keeps some original variables; extraction transforms them into a smaller space.
b2|Quick detection|سرعة الكشف|خاصية 1، وعكسها الإنذارات الكاذبة.|Fast detection and diagnosis, in trade-off with false alarms.
b2|Isolability|قابلية الفصل|يقدر يفرق بين الأعطال.|The ability to distinguish between different failures.
b2|Robustness|المتانة|ماتأثرش بالضوضاء وعدم التأكد.|Insensitivity to noise and uncertainty, in trade-off with speed.
b2|Novelty identifiability|اكتشاف الجديد|يعرف إن الحالة غير طبيعية حتى لو عطل ماشافوش قبل كده.|Detecting abnormal behaviour even when its origin is unknown.
b2|Classification error estimate|تقدير خطأ التصنيف|يقول مسبقاً احتمال إنه يغلط.|An a priori estimate of the possible classification error.
b2|Adaptability|التكيف|يتأقلم مع التغيرات الخارجية.|Adaptable to external changes.
b2|Explanation facility|القدرة على التفسير|يشرح العطل جه منين وانتشر إزاي، فالمشغل يثق فيه.|It explains how the fault originated and propagated, which helps operator acceptance.
b2|Modelling / storage requirements|متطلبات النمذجة والتخزين|أقل مجهود وحساب ممكن.|Modelling effort, storage and computation should be as low as possible.
b2|Multiple fault identifiability|كشف أعطال متعددة|يعرف كذا عطل في نفس الوقت.|The ability to identify several simultaneous faults.
b2|Parameter / structural / sensor-actuator failures|أنواع الأعطال التلاتة|معامل اتغير (fouling)، تغير في العملية نفسها (صمام عالق، تسريب)، أو حساس/مشغّل بايظ.|Gross parameter changes, structural changes, and malfunctioning sensors and actuators.
b2|Neural network (ANN, MLP)|شبكة عصبية|بتتعلم من داتا، ومعرفتها في الأوزان. مش محتاجة فيزياء، بس ماتستقرئش ومحتاجة داتا كتير.|A model that learns from data and stores knowledge in synaptic weights.
b2|Bayesian network|شبكة بايزية|رسم احتمالي (DAG) للاعتماد بين المتغيرات، وبيتعامل مع الداتا الناقصة.|A directed acyclic graph representing variables and their conditional dependencies.
b2|Conditional probability table (CPT)|جدول الاحتمالات الشرطية|احتمالات كل متغير حسب آبائه.|The conditional probabilities of a variable given the others.
b2|Case-based reasoning (CBR)|الاستدلال بالحالات|ندور على حالة قديمة شبهها: Retrieve, Reuse, Revise, Retain.|A new problem is solved by finding and reusing a similar past case.
b2|Rule-based reasoning|الاستدلال بالقواعد|قواعد IF–THEN مع inference engine. سهلة، بس صيانتها صعبة لما تكبر.|An expert system that uses if–then rules.
b2|Expert system|نظام خبير|برنامج بيطبق معرفة الخبراء.|A program that applies expert knowledge to a specific domain.
b2|ISO 13372 / ISO 13379-1|المعايير|13372: مصطلحات مراقبة وتشخيص الماكينات. 13379-1: تفسير الداتا وتقنيات التشخيص.|The vocabulary standard and the data interpretation standard for condition monitoring and diagnostics.
dr|Measurement error model|موديل خطأ القياس|<code>y = x + ε</code>: المقاس = الحقيقي + خطأ.|The measured value equals the true value plus an error.
dr|Random error|خطأ عشوائي|ضوضاء متوسطها صفر، بنفترضها Gaussian.|Zero-mean noise, assumed normally distributed.
dr|Gross (systematic) error|خطأ جسيم|انحياز أو عطل حساس أو معايرة غلط.|A bias or instrument failure that is not explained by random noise.
dr|Drift / precision degradation / bias|انجراف / تدهور الدقة / انحياز|الانجراف: خطأ بيزيد مع الزمن. تدهور الدقة: الضوضاء بتزيد. الانحياز: إزاحة ثابتة.|A slowly growing error, an increasing noise, and a constant offset.
dr|Uncertainty / 95% confidence interval|عدم التأكد / فترة الثقة|<code>σ = CI / 1.96</code>.|The standard deviation is the 95 percent confidence interval divided by 1.96.
dr|Variance–covariance matrix Σ|مصفوفة التغاير|القطر: تباين كل قياس. برّه القطر: ارتباط الأخطاء.|It contains the accuracy of the measurements and the correlations between their errors.
dr|Plausibility check|فحص المعقولية|مقارنة القياس بحد أدنى وأقصى.|Comparing each measurement with minimum and maximum limits.
dr|Freezed measurement control|كشف القياس المتجمد|حساس واقف على نفس القيمة.|Detecting a sensor stuck at a constant value.
dr|Data reconciliation (DR)|مصالحة البيانات|نعدّل القياسات بأقل قدر، موزوناً بالدقة، لحد ما تحقق معادلات الاتزان.|Adjusting measurements as little as possible, weighted by their uncertainty, so that they satisfy the process equations.
dr|Data validation and reconciliation (DVR)|التحقق والمصالحة|خطوة أساسية قبل التشخيص.|The step of validating and reconciling data before diagnostics.
dr|Reconciled value|القيمة المصالَحة|التقدير الجديد، وعدم تأكده أقل من المقاس.|The adjusted estimate, more accurate than the raw measurement if there are no gross errors.
dr|Vector of improvements ν|متجه التصحيحات|<code>ν = x_reconciled − y</code>.|The adjustments applied to the measurements.
dr|Weight matrix W = Σ⁻¹|مصفوفة الأوزان|القياس الأدق ياخد وزن أكبر، <code>1/σ²</code>. خلي بالك: نص سلايد B2 بيقول «معكوس σ» والصح معكوس التباين.|More accurate measurements receive larger weights, the inverse of the variance.
dr|Balance (constraint) equations|معادلات الاتزان|دخول − خروج + توليد − استهلاك − تراكم = 0.|Mass and energy balances used as constraints.
dr|Constraint matrix A|مصفوفة القيود|صف لكل معادلة؛ في ميزان التدفق عناصرها +1 أو −1 أو 0.|One row per constraint; in flow balances the entries are plus one, minus one or zero.
dr|Linear closed-form solution|الحل الخطي|<code>x̂ = y − ΣAᵀ(AΣAᵀ)⁻¹Ay</code> بمضاعفات لاغرانج.|For linear constraints the solution follows directly from Lagrange multipliers.
dr|Reconciled covariance|تغاير القيم المصالَحة|<code>S̄ = S − SFᵀ(FSFᵀ)⁻¹FS</code>: دايماً ≤ الأصلي.|The original covariance minus a positive term, so the uncertainty never increases.
dr|Jacobian F|مصفوفة المشتقات|مشتقات القيود بالنسبة للمتغيرات المقاسة.|The derivatives of the constraints with respect to the measured variables.
dr|Sequential quadratic programming (SQP)|البرمجة التربيعية المتتالية|للقيود غير الخطية: مسألة QP ورا التانية.|A nonlinear problem solved as a series of quadratic programs with linearised constraints.
dr|Successive linearisation|الخطية المتتالية|نعمل linearisation للقيود ونكرر.|Constraints are linearised repeatedly around the current estimate.
dr|Levenberg–Marquardt (novel technique)|الصياغة كمربعات صغرى|بتحول المسألة المقيدة لمسألة least squares أسرع.|The constrained problem is turned into a least squares problem, which is faster to solve.
dr|Measured / unmeasured variables (x, u)|مقاسة / غير مقاسة|x عليها حساس، u مفيش.|Variables with and without a sensor.
dr|Redundant measurement|قياس زائد (redundant)|لو شلناه نقدر نحسبه من الباقي، فممكن يتصالح.|It could also be computed from the other measurements, so it can be reconciled.
dr|Just-determined (non-redundant)|محدد بالكاد|مفيش طريقة تانية تحسبه، فمايتغيرش.|It cannot be checked or adjusted by the other data.
dr|Observable / unobservable|قابل للحساب / غير قابل|متغير مش مقاس نقدر (أو مانقدرش) نحسبه من القياسات والمعادلات.|Whether an unmeasured variable can be determined from the measurements and equations.
dr|Projection matrix (QR factorisation)|مصفوفة الإسقاط|<code>P A_u = 0</code> بتشيل المتغيرات غير المقاسة. من QR: <code>P = Q2ᵀ</code>.|It removes the unmeasured variables from the constraints; it can be obtained by QR factorisation.
dr|Gross error detection (GED)|كشف الخطأ الجسيم|كشف وجوده، نوعه ومكانه، ولو أكتر من واحد، وتقدير حجمه.|Detecting, identifying, locating and estimating gross errors.
dr|Balance residuals r|بواقي الموازين|<code>r = Ay − c</code>. من غير خطأ جسيم: طبيعية بمتوسط صفر.|The degree of violation of the constraints by the raw measurements.
dr|Covariance of residuals V|تغاير البواقي|<code>V = AΣAᵀ</code>.|The covariance matrix of the balance residuals.
dr|H0 / H1|الفرض الصفري / البديل|H0: مفيش خطأ جسيم. H1: فيه واحد أو أكتر.|No gross error is present, versus one or more gross errors are present.
dr|Global test γ|الاختبار الشامل|<code>γ = rᵀV⁻¹r</code>، وبيساوي أقل قيمة لدالة الـ DR.|A statistic equal to the minimum of the reconciliation objective, used to detect gross errors.
dr|Chi-square distribution|توزيع كاي تربيع|مجموع مربعات k متغيرات طبيعية معيارية مستقلة. هنا k = rank(A).|The distribution of the sum of squares of k independent standard normal variables.
dr|Serial elimination|الحذف المتتالي|نشيل قياس قياس ونعيد الاختبار لحد ما يعدّي.|Measurements are removed one at a time and the test repeated, to locate the error.
dr|Smearing effect|تأثير التلطيخ|خطأ جسيم في قياس بيتوزع على قياسات تانية سليمة.|A gross error is spread over the adjustments of other correlated measurements.
dr|VDI 2048|المعيار الألماني|عدم تأكد القياسات في اختبارات محطات الطاقة، ومنه تمرين محطة البخار.|The guideline on measurement uncertainty in acceptance tests of power plants.
st|Monitoring strategy steps|خطوات استراتيجية المراقبة|اختار أسلوب النمذجة، وبعدين أسلوب الملاحظة والكشف.|Choose the modelling approach, then the observation and detection strategy.
st|Four detection strategies|استراتيجيات الكشف الأربعة|a: نتابع آلية التدهور. b: residual + threshold. c: حالات سابقة بـ labels. d: إنذار مبكر من داتا من غير labels.|Follow the degradation, use residuals with thresholds, compare with labelled cases, or give an early warning from unlabelled data.
st|Label|وسم|اسم العطل المسجل مع الداتا.|The identifier of the fault attached to the data.
st|Fault simulation|محاكاة الأعطال|نعمل الأعطال في موديل متحقق منه عشان داتا الأعطال نادرة.|Faults are imposed on a validated model, because real faulty data are rare.
st|Synthetic database|قاعدة داتا صناعية|داتا أعطال مولّدة من المحاكاة ومعاها labels.|Labelled data generated by simulating faults.
st|Run-to-failure data|داتا حتى الفشل|تسجيل من التشغيل السليم لحد العطل. نادرة وغالية.|Data recorded from healthy operation until failure.
st|SOFC (solid oxide fuel cell)|خلية وقود أكسيد صلب|مثال الدكتور: تسريب هوا/وقود، تدهور الـ stack، تسمم الـ reformer.|The fuel cell example used for fault simulation.
st|Normalised residual (NDR)|البواقي المعيارية|<code>residual / threshold</code>: لو القيمة المطلقة أكبر من 1 يبقى تعدّى الحد.|The residual divided by its detection threshold.
st|Fault signature|بصمة العطل|نمط البواقي اللي بيميز كل عطل.|The pattern of residuals that characterises a fault.
st|Stochastic process / time series|عملية عشوائية / سلسلة زمنية|القياسات تحقيق واحد لعملية عشوائية.|Measurements are a single realisation of an underlying random process.
st|In control / out of control|تحت السيطرة / خارجها|التوزيع ثابت في التشغيل الطبيعي وبيتغير لما العملية تخرج.|The distribution of the observations changes when the process goes out of control.
st|Shewhart control chart|خريطة شيوهارت|متغير واحد بحدود ±3σ (بتفترض توزيع طبيعي).|A univariate chart with limits at plus and minus three sigma.
st|CUSUM chart|خريطة المجموع التراكمي|بتجمع الانحرافات فتمسك التغيرات الصغيرة.|It accumulates deviations and detects small shifts.
st|Univariate vs multivariate|متغير واحد ضد متعدد|الواحد مابيشوفش الارتباط بين المتغيرات.|Univariate methods cannot handle the correlation between variables.
st|Euclidean distance|المسافة الإقليدية|كل الأبعاد بنفس الوزن.|It weights all dimensions equally.
st|Mahalanobis distance|مسافة ماهالانوبس|مسافة عن المتوقع بتاخد التباين والارتباط في الحساب.|A distance from the expected value that accounts for variance and correlation.
pca|Principal component analysis (PCA)|تحليل المكونات الرئيسية|بيلخص متغيرات كتير مرتبطة في محاور جديدة غير مرتبطة.|It summarises correlated variables into uncorrelated linear combinations.
pca|Principal component|مكوّن رئيسي|تركيبة خطية من المتغيرات الأصلية؛ الأول بيفسر أكبر تباين. مالوش معنى فيزيائي.|A linear combination of the original variables, ordered by explained variance.
pca|Dimensionality reduction|تقليل الأبعاد|نحتفظ بـ k من p.|Keeping k components out of p variables with little loss of information.
pca|Centering and scaling|التوسيط والتوحيد|نطرح المتوسط ونقسم على σ عشان الوحدات ماتسيطرش.|Subtracting the mean and dividing by the standard deviation.
pca|Covariance matrix C|مصفوفة التغاير|<code>C = BᵀB / (n−1)</code> لداتا متوسّطة B.|The matrix of covariances of the centred data.
pca|Eigenvalue / eigenvector|قيمة / متجه ذاتي|<code>CV = VD</code>: المتجه اتجاه المكوّن، والقيمة التباين عليه.|The eigenvector gives the direction of a component and the eigenvalue its variance.
pca|Explained variance|التباين المفسَّر|مجموع λ لأول k على مجموع كل λ. (λ هي التباين نفسه.)|The sum of the first k eigenvalues divided by the sum of all of them.
pca|Loadings (coefficients)|معاملات التحميل|وزن كل متغير أصلي في المكوّن.|The weights of the original variables in a component.
pca|Scores|الإحداثيات|قيم العينات على المحاور الجديدة: <code>T = BV</code>.|The coordinates of the observations in the principal component space.
pca|Residual matrix E|مصفوفة البواقي|الجزء اللي مش في أول k مكونات (ضوضاء، أو تغير ارتباط).|The variation not captured by the retained components.
pca|Squared prediction error (SPE)|مربع خطأ التنبؤ|لو كبر يبقى الارتباط الطبيعي اتكسر.|The squared size of the residual; it increases when the correlation changes.
pca|Sensor validation|التحقق من الحساسات|نكتشف أو نعيد بناء قياس حساس من باقي الحساسات.|Checking or reconstructing a sensor from the others.
pca|Biplot|رسمة biplot|النقط (scores) ومتجهات المتغيرات (loadings) مع بعض.|A plot showing scores and loadings together.
pca|Multiple linear regression (MLR)|انحدار خطي متعدد|متغير تابع من كذا متغير مستقل.|A linear model of one response on several explanatory variables.
pca|Ordinary least squares (OLS)|المربعات الصغرى العادية|طريقة حساب معاملات MLR.|The method used to estimate the coefficients of the linear regression.
pca|Multicollinearity|تعدد الارتباط الخطي|متغيرات الدخل مرتبطة ببعض جداً، فالانحدار يتلخبط.|Strong correlation among the predictors, which harms regression.
pca|Principal component regression (PCR)|انحدار على المكونات|انحدار على أهم المكونات بدل المتغيرات الأصلية.|Regression on the retained principal components.
pca|ICA / CCA|طرق بديلة|بتتخطى قيود PCA (زي الخطية وعدم الارتباط بس).|Alternative methods used to overcome limits of PCA.
pca|C-MAPSS|محاكي التوربينة|محاكي NASA لمحرك turbofan، منه داتا التدهور.|The NASA turbofan engine simulation used to generate degradation data.
pca|FD001 data set|مجموعة FD001|100 محرك تدريب و100 اختبار، ظرف تشغيل واحد، وعطل واحد (تدهور الـ HPC).|100 training and 100 test engines, one operating condition and one fault mode.
pca|HPC degradation|تدهور ضاغط الضغط العالي|نوع العطل في FD001.|Degradation of the high pressure compressor.
pca|Hotelling's T²|إحصاء هوتيلينج|مربع مسافة ماهالانوبس؛ بيفترض توزيع بقمة واحدة.|The squared Mahalanobis distance, assuming unimodal data.
pca|Chi-square threshold|حد كاي تربيع|مع عينات كتير، T² تقريباً χ² بدرجات حرية = عدد المكونات.|With many samples, the threshold follows a chi-square with as many degrees of freedom as components.
pca|Gaussian mixture model (GMM)|خليط جاوسي|للداتا اللي ليها أكتر من قمة.|The data are modelled as a mixture of several Gaussians.
pca|Expectation–Maximization (EM)|خوارزمية EM|بتقدّر معاملات الخليط بالتكرار.|The iterative algorithm used to fit the mixture by maximum likelihood.
pca|Akaike information criterion (AIC)|معيار أكايكي|لاختيار عدد المجموعات: توازن بين الدقة والتعقيد.|A criterion for model selection that balances fit and complexity.
pca|One-class SVM|SVM بفئة واحدة|طريقة non-parametric بتحدد حدود الطبيعي.|A non-parametric method that learns the boundary of normal data.
pca|Parametric / non-parametric|بارامتري / غير بارامتري|البارامتري بيفترض شكل توزيع.|Whether the method assumes a specific form of distribution.
dd|Machine learning|تعلم الآلة|موديلات بتتعلم من الداتا.|Methods that learn patterns from data.
dd|Supervised learning|تعلم بإشراف|داتا متعلّمة بالإجابة الصح.|Learning from labelled data to predict the output of new data.
dd|Unsupervised learning|تعلم بدون إشراف|داتا من غير labels، بندور على أنماط.|Finding patterns in unlabelled data.
dd|Classification|تصنيف|المخرج فئة.|The output is categorical.
dd|Regression|انحدار|المخرج رقم متصل.|The output is numerical and continuous.
dd|Clustering|تجميع|نقسم الداتا لمجموعات متشابهة.|Partitioning unlabelled data into groups of similar objects.
dd|Association|قواعد الارتباط|علاقات بين متغيرات في قاعدة كبيرة.|Finding relationships between variables in large databases.
dd|Confusion matrix|مصفوفة الالتباس|TP, FP, TN, FN.|A table of true and false positives and negatives.
dd|False positive / false negative|إنذار كاذب / عطل فايت|FP: قال عطل وهو سليم. FN: قال سليم وهو عطلان.|A healthy case flagged as faulty, and a faulty case missed.
dd|Accuracy|الدقة الكلية|<code>(TP+TN) / الكل</code>.|The fraction of correct predictions.
dd|Precision|الإحكام|<code>TP / (TP+FP)</code>.|The fraction of predicted positives that are real.
dd|Recall / sensitivity / TPR|الاستدعاء|<code>TP / (TP+FN)</code>.|The fraction of real positives that are detected.
dd|Specificity / TNR|النوعية|<code>TN / (TN+FP)</code>.|The fraction of real negatives correctly identified.
dd|False positive rate (FPR)|معدل الإنذار الكاذب|<code>FP / (FP+TN) = 1 − specificity</code>.|The fraction of negatives wrongly flagged.
dd|F1 score|درجة F1|<code>2·P·R / (P+R)</code>.|The harmonic mean of precision and recall.
dd|Decision threshold|حد القرار|تقليله بيقلل FN بس بيزود FP.|The score above which a case is assigned to the positive class.
dd|ROC curve|منحنى ROC|TPR ضد FPR لكل قيم الحد.|The true positive rate against the false positive rate for all thresholds.
dd|AUC|المساحة تحت المنحنى|1 مثالي، 0.5 عشوائي.|The area under the ROC curve.
dd|SSE|مجموع مربعات الخطأ|الفرق بين الداتا والموديل؛ الأقل أحسن.|The summed square of the residuals.
dd|SST / SSR|الكلي / المفسَّر|<code>SST = SSR + SSE</code> (في الانحدار الخطي بثابت).|Total sum of squares and regression sum of squares.
dd|R-squared|معامل التحديد|<code>1 − SSE/SST</code>. بيزيد مع أي معامل جديد.|The fraction of the total variation explained by the model.
dd|Adjusted R-squared|R² المعدّل|<code>1 − (SSE/SST)·(n−1)/v</code> حيث <code>v = n − m</code>؛ بيعاقب زيادة المعاملات.|R-squared corrected for the residual degrees of freedom.
dd|MSE / RMSE|متوسط مربع الخطأ وجذره|<code>MSE = SSE/v</code>. RMSE بنفس وحدة المتغير.|The residual mean square and its square root, which has the units of the variable.
dd|Elbow method|طريقة الكوع|نختار عدد المجموعات عند انكسار منحنى المسافات.|Choose K where the within-cluster variation stops decreasing significantly.
dd|Silhouette coefficient|معامل السيلويت|<code>(b−a)/max(a,b)</code>: a المسافة جوه المجموعة، b لأقرب مجموعة.|It measures how well a point fits its cluster compared with the nearest one.
dd|Generalization|التعميم|الأداء على داتا جديدة.|The ability of a model to perform on new data.
dd|Underfitting|نقص المطابقة|موديل أبسط من اللازم: bias عالي، خطأ تدريب واختبار عاليين.|A model too simple to capture the structure of the data.
dd|Overfitting|فرط المطابقة|موديل حفظ الضوضاء: خطأ تدريب قليل واختبار عالي.|A model that fits the noise of the training data and fails on new data.
dd|Bias|الانحياز|خطأ من افتراضات مبسطة.|Error due to inaccurate assumptions of the model.
dd|Variance (of a model)|تباين الموديل|قد إيه الموديل بيتغير لو غيرنا داتا التدريب.|How much the model changes with a different training set.
dd|Ways to avoid overfitting|علاج الـ overfitting|داتا أكتر، ميزات أقل، موديل أبسط، وvalidation. (سلايد B4 فيه غلطة كتابة تحت «Decrease complexity».)|More data, fewer features, lower complexity and validation.
dd|Training set|داتا التدريب|بنظبط عليها المعاملات.|The data used to fit the model.
dd|Validation set|داتا التحقق|بنختار عليها الموديل والـ hyperparameters.|The data used to tune the model and compare candidates.
dd|Test set|داتا الاختبار|مرة واحدة في الآخر للتقييم النهائي.|The data used only once to evaluate the final model.
dd|Hyperparameter|معامل ضبط|اختيار بنحدده قبل التدريب (زي عدد الطبقات).|A setting chosen before training.
dd|Cross-validation|التحقق المتقاطع|نقسم الداتا ونبدّل جزء التحقق ونحسب المتوسط.|The data are partitioned several times and the validation errors averaged.
dd|Leave-one-out|اترك واحدة|عدد الأقسام = عدد العينات.|Cross-validation with as many folds as samples.
dd|Holdout|حجز جزء|تقسيمة واحدة train وtest، مناسبة للداتا الكبيرة.|A single split, suitable for large data sets.
dd|Feature selection|اختيار المتغيرات|نشيل المتغيرات اللي مش مفيدة أو المكررة.|Removing uninformative or redundant variables.
dd|Sample selection (data reduction)|اختيار العينات|نقلل عدد الصفوف من غير ما نضيع التوزيع.|Keeping a representative subset of the samples.
dd|CvPartition|تقسيم يحافظ على التوزيع|دالة MATLAB بتحافظ على توزيع متغير.|A partition that keeps the distribution of a chosen variable.
dd|Autotraining|توزيع متساوي|بيعمل histogram مسطح لمتغير الدخل عشان المناطق النادرة تتمثل.|Sampling to obtain a flat input histogram.
dd|Homogeneous multipartition (HMP)|التقسيم المتجانس|يقسم على أساس المسافة الإقليدية لأقسام كلها بنفس توزيع الأصل.|A distance-based split into partitions that keep the original distribution.
dd|Resampling with replacement|إعادة المعاينة مع الإرجاع|نفس العينة ممكن تتاخد أكتر من مرة.|A sample can be drawn more than once.
dd|Data pre-treatment|المعالجة المسبقة|فلترة وتنضيف قبل النمذجة.|Filtering and cleaning the data before modelling.
dd|Partial correlation|الارتباط الجزئي|ارتباط متغيرين بعد إزالة تأثير تالت (زي الرياح والحرارة).|Correlation after removing the effect of other variables.
dd|Extrapolation|الاستقراء|تنبؤ برّه مدى داتا التدريب؛ مش مضمون.|Predicting outside the training range, which is not reliable.
dd|Parsimonious model|موديل مقتصد|أبسط موديل يكفي: ابدأ بالخطي.|Always try the simplest possible model first.
dd|Semi-empirical model|موديل شبه تجريبي|شكل معادلة من الفيزياء ومعاملاته من الداتا (مثال المكثف المبرد بالهوا).|A physically shaped equation with coefficients fitted on data.
dd|Air cooled condenser (ACC)|مكثف مبرد بالهوا|مثال الانحدار: الضغط (vacuum) من حرارة الجو والحمل.|The regression example used in the course.
`
};
