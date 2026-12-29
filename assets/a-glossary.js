/* Part A glossary. One term per line: group | English term | Arabic term | Arabic explanation | English definition to say. */
window.GLOSSARY = {
key: 'a',
groups: [['a1', 'A1 · الاحتمالات'], ['a2', 'A2 · عدم التأكد وANOVA'], ['a3', 'A3 · Monte Carlo'], ['a4', 'A4 · الطرق التقريبية'],
  ['a5d', 'A5 · DOE وأسطح الاستجابة'], ['a5o', 'A5 · Optimization'], ['a5r', 'A5–A6 · التصميم المتين'], ['e', '🔥 مشروعك (E)']],
rows: String.raw`
a1|Probability (frequentist)|الاحتمال (تكراري)|نسبة تكرار الحدث لما التجربة تتعاد عدد كبير جداً من المرات.|The long-run relative frequency of an event when the experiment is repeated many times.
a1|Probability (Bayesian)|الاحتمال (بايزي)|درجة اعتقاد بتتحدّث كل ما تيجي داتا جديدة.|A degree of belief that is updated as data are observed.
a1|Prior / Likelihood / Posterior|المسبق / الأرجحية / اللاحق|المسبق: اللي تعرفه قبل الداتا. الأرجحية: احتمال الداتا لو الفرض صح. اللاحق: اعتقادك بعد الداتا.|Prior is what we knew before the data, likelihood is how probable the data are under the model, posterior is the updated knowledge.
a1|Sample space|فضاء العينة|كل النتايج الممكنة للتجربة، ورمزه <code>Ω</code>.|The set of all possible outcomes of an experiment.
a1|Event|حدث|مجموعة جزئية من فضاء العينة.|A subset of the sample space.
a1|Sigma-field (σ-field)|حقل سيجما|مجموعة الأحداث اللي نقدر نديها احتمال، ومقفولة تحت الاتحاد والتقاطع والمكمّلة.|The collection of events that can be given a probability, closed under unions, intersections and complements.
a1|Probability space (Ω, F, P)|فضاء الاحتمال|تلاتة: النتايج، الأحداث، ومقياس الاحتمال.|The triple made of the sample space, the sigma-field and the probability measure.
a1|Random variable|متغير عشوائي|دالة بتحوّل نتيجة التجربة لرقم. منفصل (قيم معدودة) أو متصل.|A function that maps each outcome to a real number; it can be discrete or continuous.
a1|Cumulative distribution function (CDF)|دالة التوزيع التراكمي|احتمال إن المتغير يكون ≤ x.|The probability that the variable is less than or equal to a value x.
a1|Probability density function (PDF)|دالة الكثافة الاحتمالية|مشتقة الـ CDF. المساحة تحتها بين a وb هي الاحتمال، ومساحتها الكلية 1.|The derivative of the CDF; its integral over an interval gives the probability of that interval.
a1|Probability mass function (PMF)|دالة الكتلة الاحتمالية|للمتغير المنفصل: احتمال كل قيمة بالظبط.|For a discrete variable, the probability of each exact value.
a1|Support|نطاق الدالة الفعّال|القيم اللي الـ PDF فيها مش صفر.|The set of values where the density is not zero.
a1|Expectation (mean) μ|القيمة المتوقعة (المتوسط)|مركز التوزيع، العزم الأول.|The first moment: the probability-weighted average of the variable.
a1|Variance σ²|التباين|متوسط مربع البعد عن المتوسط، العزم المركزي التاني.|The second central moment: the expected squared distance from the mean.
a1|Standard deviation σ|الانحراف المعياري|جذر التباين، وبنفس وحدة المتغير.|The square root of the variance, in the same unit as the variable.
a1|Uniform distribution|التوزيع المنتظم|كل القيم بين a وb ليها نفس الاحتمال. <code>μ=(a+b)/2</code> و <code>σ²=(b−a)²/12</code>.|All values between a and b are equally likely.
a1|Normal (Gaussian) distribution|التوزيع الطبيعي|متماثل ومتعرّف بـ μ وσ. داخل ±1σ / ±2σ / ±3σ: ‏68.27% / 95.45% / 99.73%.|A symmetric distribution fully described by its mean and standard deviation.
a1|Weibull distribution|توزيع ويبل|غير متماثل، بمعامل شكل k ومقياس λ. بيستخدم للأعطال وسرعة الرياح.|An asymmetric distribution with a shape and a scale parameter, used for failures and wind speed.
a1|Gamma distribution|توزيع جاما|توزيع لقيم موجبة بذيل ناحية اليمين.|A right-skewed distribution for positive variables.
a1|Random vector|متجه عشوائي|كذا متغير عشوائي مع بعض.|A vector whose components are random variables.
a1|Covariance|التغاير|مقياس تغيّر متغيرين مع بعض: <code>E[XY] − E[X]E[Y]</code>.|A measure of the joint variability of two random variables.
a1|Pearson correlation coefficient ρ|معامل ارتباط بيرسون|تغاير متقسّم على الانحرافين، فيبقى بين −1 و1.|The covariance normalised by the two standard deviations, between minus one and one.
a1|Joint probability|الاحتمال المشترك|احتمال حدوث A وB مع بعض.|The probability that both events occur.
a1|Conditional probability|الاحتمال الشرطي|احتمال A مع العلم إن B حصل.|The probability of A given that B has occurred.
a1|Bayes' theorem|نظرية بايز|بتقلب الشرط: من احتمال الأثر لو السبب حصل، لاحتمال السبب لو الأثر ظهر. <code>P(A&#124;B)=P(B&#124;A)P(A)/P(B)</code>.|It inverts conditional probabilities to find the probability of a cause given its effect.
a1|Independence|الاستقلال|حدوث واحد مابيأثرش على التاني: <code>P(A,B)=P(A)P(B)</code>.|Two events are independent if the joint probability is the product of their probabilities.
a2|Verification|التحقق من الحل|هل بنحل المعادلات صح؟|Are we solving the equations correctly?
a2|Validation|التحقق من الواقع|هل بنحل المعادلات الصح؟ يعني الموديل بيمثل الحقيقة.|Are we solving the correct equations, that is, does the model represent reality?
a2|Error|خطأ|مشكلة في تحويل المعادلات لكود: تقريب، تقارب ناقص، أو bug.|A deficiency in translating the mathematical model into the numerical code.
a2|Uncertainty|عدم تأكد|راجع لتحديد المدخلات الفيزيائية، مش لغلط في الكود.|It is associated with the specification of the physical input parameters.
a2|Aleatory uncertainty|عدم تأكد عشوائي|تغيّر حقيقي في النظام أو البيئة، مانقدرش نقلله (تفاوت تصنيع، ظروف تشغيل).|The physical variability of the system or its environment; it cannot be reduced.
a2|Epistemic uncertainty|عدم تأكد معرفي|ناتج عن نقص معرفة أو افتراضات في الموديل، ممكن نقلله.|A deficiency due to lack of knowledge; it is reducible.
a2|Uncertainty quantification (UQ)|قياس عدم التأكد|تحديد قد إيه نثق في نتيجة المحاكاة.|The process of assigning confidence levels to numerical predictions.
a2|Validation domain|نطاق التحقق|المدى اللي عندنا فيه تجارب. لو التطبيق برّه، الثقة بتقل.|The region of parameters covered by experiments.
a2|Error bars / confidence interval|حدود الثقة|مدى بنتوقع القيمة الحقيقية جواه بنسبة معينة.|An interval that is expected to contain the true value with a given probability.
a2|Sensitivity analysis|تحليل الحساسية|قد إيه تغيّر مدخل بيأثر على المخرج.|It investigates how the inputs of a model affect its outputs.
a2|Sensitivity|الحساسية|المشتقة الأولى للمخرج بالنسبة للمدخل <code>∂g/∂Z</code>.|The first derivative of the output with respect to an input.
a2|Non-dimensional sensitivity|الحساسية اللابعدية|<code>(∂g/∂Z)·(Z_nom/g_nom)</code>: نسبة التغيير في المخرج لنسبة التغيير في المدخل، فنقدر نرتب المدخلات.|The sensitivity scaled by the nominal values, which allows the inputs to be ranked.
a2|Analysis of variance (ANOVA)|تحليل التباين|بيقسّم تشتت المخرج لأجزاء عشان نعرف علاقته بالمدخلات أو المجموعات.|A set of statistical models that partitions the variability to study how outputs depend on inputs.
a2|Sum of squares (SST, SSB, SSW)|مجموع المربعات|الكلي = بين المجموعات + داخل المجموعات.|The total sum of squares equals the between-groups part plus the within-groups part.
a2|Degrees of freedom|درجات الحرية|عدد المعلومات المستقلة: الكلي n−1، بين المجموعات k−1، داخلها n−k.|The number of independent pieces of information used to compute a statistic.
a2|F-test|اختبار F|نسبة التباين بين المجموعات للتباين داخلها. لو كبيرة يبقى المتوسطات مختلفة فعلاً.|The ratio of between-group to within-group variance, used to test whether group means differ.
a2|Null hypothesis|الفرضية الصفرية|إن الفرق الملاحظ صدفة بس.|The assumption that the observed difference is due to chance alone.
a2|Significance level α|مستوى المعنوية|احتمال نرفض الفرضية الصفرية وهي صح.|The accepted probability of rejecting a true null hypothesis.
a3|Forward uncertainty propagation|الانتشار الأمامي|عارفين توزيع المدخلات، عايزين توزيع المخرج.|Given the probability law of the inputs, compute that of the output.
a3|Inverse (backward) problem|المسألة العكسية|من الملاحظات والموديل نستنتج توزيع المدخلات.|Infer the inputs from the observations and the model.
a3|Intrusive method|طريقة تدخّلية|محتاجة تعديل كبير في الكود العددي.|It requires modifications of the numerical code.
a3|Non-intrusive method|طريقة غير تدخّلية|الموديل صندوق أسود بنشغّله بس.|The model is used as a black box without modifications.
a3|Sampling method|طريقة المعاينة|ندرس عينة من المجتمع عشان نقدّر خصائص الكل.|Observing a subset of a population to estimate the characteristics of the whole.
a3|Monte Carlo simulation|محاكاة مونت كارلو|نسحب مدخلات عشوائية، نشغّل الموديل، نكرر، ونطلع توزيع المخرج.|A statistical simulation that uses random numbers to get an approximate solution of a problem.
a3|Sample size N|حجم العينة|عدد التشغيلات. الخطأ بيقل بـ <code>N^(−1/2)</code>: عشان تنصّفه محتاج 4 أضعاف.|The number of runs; the probabilistic error decreases as one over the square root of N.
a3|Pseudorandom numbers|أرقام شبه عشوائية|أرقام من خوارزمية شكلها عشوائي، وبتتكرر بنفس الـ seed.|Numbers generated by an algorithm that behave as random and are reproducible with a seed.
a3|Inversion method|طريقة المعكوس|نولّد رقم بين 0 و1 ونعدّيه على معكوس الـ CDF.|A uniform number is passed through the inverse CDF to obtain a sample of the distribution.
a3|Quasi-Monte Carlo (Halton, Sobol)|شبه مونت كارلو|متتاليات محسوبة بتغطي الفضاء بانتظام فبتتقارب أسرع.|It uses low-discrepancy deterministic sequences, which converge faster than random sampling.
a3|Stratified sampling|معاينة طبقية|نقسم المجتمع لطبقات وناخد من كل طبقة.|The population is divided into strata and samples are taken from each.
a3|Latin hypercube sampling (LHS)|المكعب اللاتيني|كل مدخل متقسم N فترات، وعينة واحدة بس في كل فترة.|Each input is divided into N intervals and exactly one sample is taken in each.
a3|Convergence|التقارب|النتيجة بطّلت تتغير بشكل مهم لما نزود العينات.|The result stabilises when the number of samples increases.
a3|Mean square pure error (MSPE)|متوسط مربع الخطأ الصافي|تشتت المتوسط (أو σ) بين K تشغيلات مستقلة عند كل N: <code>Σ(y_ij−Ȳ_i)²/(K−1)</code>.|The scatter of the mean or standard deviation among K independent runs at each number of samples.
a3|Replication|تكرار|إعادة التجربة أو التشغيل عشان نقيس التشتت.|Repeating a run to quantify the scatter.
a3|Reliability|الموثوقية|احتمال إن النظام يأدي المطلوب من غير فشل.|The probability that the system performs as required.
a4|Approximate methods|الطرق التقريبية|بتضحي بشوية دقة مقابل وقت حساب أقل بكتير.|Methods that sacrifice some accuracy to reduce the computational time significantly.
a4|Response sensitivity analysis (RSA)|تحليل حساسية الاستجابة|بنطلع μ وσ للمخرج من المشتقات، من غير آلاف التشغيلات.|An uncertainty method that uses sensitivities to obtain the statistics of the outputs.
a4|Taylor series expansion|مفكوك تايلور|تقريب الدالة حوالين نقطة (هنا متوسط المدخلات) بحدود المشتقات.|An approximation of a function around a point using its derivatives.
a4|First-order mean|المتوسط من الدرجة الأولى|<code>μ_M ≅ g(μ_Z)</code>: قيمة الموديل عند المتوسطات.|The output mean is approximated by the model evaluated at the mean inputs.
a4|Second-order mean|المتوسط من الدرجة الثانية|بنضيف <code>½ Σ (∂²g/∂Z²)·σ²</code> عشان الانحناء.|A curvature correction is added using the second derivatives.
a4|First-order variance|التباين من الدرجة الأولى|<code>σ²_M ≅ Σ (∂g/∂Z_i)²·σ²_i</code> للمدخلات المستقلة.|The output variance is the sum of squared sensitivities times the input variances.
a4|Moments|العزوم|أرقام بتوصف التوزيع: المتوسط (أول)، التباين (تاني)، الالتواء (تالت)، التفلطح (رابع).|Quantities that describe a distribution, such as mean and variance.
a4|Finite difference|الفروق المحدودة|تقريب المشتقة بتشغيل الموديل عند نقط مزاحة.|A numerical estimate of a derivative from model evaluations at perturbed points.
a4|Central difference|الفرق المركزي|<code>(g(μ+δ) − g(μ−δ)) / 2δ</code>، دقة من الدرجة التانية.|A second-order accurate scheme using one point on each side.
a4|Perturbation step δ|خطوة الإزاحة|صغيرة تقلل خطأ القطع، بس لو صغيرة جداً تتلخبط بضوضاء المحاكاة.|It must be small to limit truncation error, but not so small that it is confused with numerical noise.
a4|Truncation error|خطأ القطع|اللي بنرميه من حدود تايلور العالية، <code>O(δ²)</code> أو <code>O(δ⁴)</code>.|The error caused by neglecting the higher-order terms of the series.
a4|Polynomial chaos expansion (PCE)|فوضى كثيرات الحدود|نمثل المخرج العشوائي كمجموع كثيرات حدود متعامدة في متغيرات عشوائية معروفة.|A spectral representation of the random output as a series of orthogonal polynomials.
a4|Orthogonal / orthonormal basis|أساس متعامد / متعامد معياري|عناصر حاصل ضربها الداخلي صفر، ولو طولها 1 تبقى orthonormal.|Basis functions with zero inner product between them, and unit norm if orthonormal.
a4|Projection vs regression|إسقاط مقابل انحدار|حساب معاملات PCE: تدخّلي بـ Galerkin projection، أو غير تدخّلي بـ least squares.|PCE coefficients are obtained by Galerkin projection, which is intrusive, or by least squares regression, which is not.
a4|Meta-model (surrogate)|موديل بديل|معادلة رخيصة بتقلد الموديل الغالي.|A cheap mathematical function that replaces an expensive model.
a5d|Design of experiments (DoE)|تصميم التجارب|نخطط فين نشغّل عشان ناخد أكبر معلومة بأقل عدد تجارب.|A technique to plan experiments to obtain maximum information with minimum resources.
a5d|Factor / level|العامل / المستوى|العامل: المدخل. المستوى: القيم اللي بنجربها له.|A factor is an input variable and a level is one of the values it takes.
a5d|Full factorial|عاملي كامل|كل التوليفات: <code>N = L^k</code>.|All combinations of the levels of all factors.
a5d|Fractional factorial|عاملي جزئي|جزء من الكامل بيتختار حسب alias structure.|A subset of the full factorial chosen according to an alias structure.
a5d|Generator / aliasing|المولّد / الالتباس|المولّد بيحدد عمود من حاصل ضرب أعمدة تانية، فتأثيرهم مابيتفرقش (aliased).|The rule that defines one column from others, so that their effects cannot be separated.
a5d|Central composite design (CCD)|التصميم المركب المركزي|عاملي بمستويين + نقطة مركز + نقط نجمية.|A two-level factorial plus a centre point and star points.
a5d|CCC / CCF / CCI|محيطي / وجهي / محاط|CCC: النقط على كرة. CCF: النجمية على وش المكعب. CCI: متصغّر عشان مايعديش الحدود.|Circumscribed, faced and inscribed variants of the central composite design.
a5d|Response surface methodology (RSM)|منهجية سطح الاستجابة|نركّب دالة (غالباً تربيعية) على نتايج الـ DoE بالانحدار.|A statistical tool that approximates the input–output relation with a fitted function.
a5d|Linear / bilinear / quadratic surface|خطي / ثنائي الخطية / تربيعي|خطي: كل مدخل لوحده. bilinear: يضيف التفاعلات. quadratic: يضيف المربعات (الانحناء).|Linear has main effects, bilinear adds interactions, quadratic also adds curvature.
a5d|Interaction|التفاعل|تأثير مدخل بيعتمد على قيمة مدخل تاني.|The effect of one input depends on the value of another.
a5d|Regression / least squares|الانحدار / المربعات الصغرى|اختيار المعاملات اللي تصغّر مجموع مربعات الأخطاء.|Coefficients are chosen to minimise the sum of squared errors.
a5d|Coefficient of determination R²|معامل التحديد|جزء تشتت الداتا اللي السطح بيفسره، بين 0 و1.|The fraction of the variation of the data explained by the fitted surface.
a5d|Noise factor|عامل الضوضاء|مدخل بيتغير ومش بنتحكم فيه.|A variable that varies and cannot be controlled.
a5o|Objective function|دالة الهدف|الرقم اللي عايزين نصغّره أو نكبّره.|The quantity to be minimised or maximised.
a5o|Constraint / feasible region|القيد / المنطقة المسموحة|الشروط، والنقط اللي بتحققها كلها.|The conditions to satisfy and the set of points that satisfy them.
a5o|Active constraint|قيد نشط|قيد قيمته صفر عند النقطة (إحنا على حدّه).|A constraint that holds with equality at the current point.
a5o|Gradient / Hessian|التدرّج / مصفوفة هيسيان|التدرّج: المشتقات الأولى. هيسيان: المشتقات التانية.|The vector of first derivatives and the matrix of second derivatives.
a5o|Deterministic optimization (DO)|تحسين حتمي|بيستخدم المشتقات، سريع ودقيق، بس ممكن يقف عند أمثل محلي.|Gradient-based search that converges fast but may stop in a local optimum.
a5o|Local vs global optimum|أمثل محلي وكلي|المحلي أحسن من اللي حواليه بس، الكلي أحسن حاجة في كل المجال.|A local optimum is best only in its neighbourhood; the global one is best everywhere.
a5o|Line search|البحث على خط|نختار اتجاه، وبعدين طول الخطوة.|Choose a descent direction and then a step length along it.
a5o|Wolfe conditions|شروط وولف|شرط يمنع الخطوة تبقى كبيرة أوي (نقصان كافي) وشرط يمنعها تبقى صغيرة أوي (الانحناء).|Two conditions that bound the step length from above and from below.
a5o|Trust region|منطقة الثقة|نصدق تقريب تربيعي جوه نصف قطر، ونكبّره أو نصغّره حسب دقته.|A quadratic model is trusted inside a radius that is adapted according to its accuracy.
a5o|Newton's method|طريقة نيوتن|نصغّر التقريب التربيعي: <code>G δ = −g</code>. محتاجة هيسيان موجب تعريف.|It minimises the local quadratic model and needs a positive definite Hessian.
a5o|Quasi-Newton method|شبه نيوتن|بنقرّب معكوس هيسيان بدل ما نحسبه.|The inverse Hessian is approximated and updated at each iteration.
a5o|Nelder–Mead simplex|سيمبلكس نيلدر–ميد|من غير مشتقات: بنعكس أسوأ رأس (reflection, expansion, contraction, shrinkage).|A derivative-free method that moves a simplex by reflecting its worst vertex.
a5o|Elimination method|طريقة الحذف|نستخدم قيود المساواة عشان نشيل متغيرات.|Equality constraints are used to remove some variables.
a5o|Lagrange multipliers|مضاعفات لاغرانج|<code>L = f + Σ λ_i c_i</code> وندوّر على النقط اللي تدرّجها صفر.|Stationary points of the Lagrange function solve the equality-constrained problem.
a5o|Penalty function|دالة الجزاء|نعاقب الهدف لما قيد يتكسر. سهلة، بس معامل كبير أوي يعمل ill-conditioning.|The objective is penalised when constraints are violated.
a5o|Barrier function|دالة الحاجز|قيمتها بتروح لمالانهاية وإنت بتقرب من حدود المنطقة المسموحة.|A function that grows to infinity near the boundary of the feasible region.
a5o|Ill-conditioned matrix|مصفوفة سيئة التكييف|قريبة من المنفردة، فالأخطاء العددية بتكبر.|A nearly singular matrix, which amplifies numerical errors.
a5o|LP / QP / NLP / MIP / SQP|أنواع البرمجة|خطية، تربيعية، غير خطية، مختلطة صحيحة، وSQP بتحل NLP كسلسلة مسائل QP.|Linear, quadratic, nonlinear and mixed-integer programming; SQP solves a sequence of quadratic problems.
a5o|Stochastic optimization (SO)|تحسين عشوائي|فيه عشوائية، بيستكشف أحسن ويهرب من المحلي، بس أبطأ.|Search with randomness, better for global optimisation but slower to converge.
a5o|Particle swarm optimization (PSO)|سرب الجسيمات|كل جسيم بيتحرك بسرعة متأثرة بأحسن مكان ليه وأحسن مكان للسرب.|Particles move according to their personal best and the best of the swarm.
a5o|Inertia W, cognitive C1, social C2|القصور والمعاملين|W: يكمّل في اتجاهه (استكشاف). C1: ينجذب لأحسنه. C2: ينجذب لأحسن الجيران.|Inertia keeps the direction, C1 attracts to the personal best and C2 to the leader.
a5o|Neighbourhood topology|شكل الجيرة|مين بيكلم مين: empty, local best, fully connected, tree, star.|The graph that defines which particles exchange information.
a5o|Evolutionary algorithm|خوارزمية تطورية|تقييم ← اختيار ← تزاوج ← طفرة، وتتكرر.|A population evolves by evaluation, selection, crossover and mutation.
a5o|Genetic algorithm (GA)|الخوارزمية الجينية|المتغيرات متشفرة binary (كروموسوم)، والتزاوج أهم من الطفرة.|Variables are encoded in binary strings and crossover is the main operator.
a5o|Genotype / phenotype|النمط الجيني / الظاهري|الجيني: الشفرة الثنائية. الظاهري: قيمة المتغير الفعلية.|The binary representation and the actual value of a variable.
a5o|Multi-objective optimization|تحسين متعدد الأهداف|كذا هدف متعارضين، والناتج مجموعة حلول.|Several objectives are optimised at once, giving a set of solutions.
a5o|Dominance|الهيمنة|حل بيهيمن لو مش أسوأ في أي هدف وأحسن في واحد على الأقل.|A solution dominates if it is no worse in all objectives and better in at least one.
a5o|Pareto front|جبهة باريتو|الحلول اللي مافيش حل بيهيمن عليها.|The set of non-dominated solutions.
a5o|Multi-criteria decision making (MCDM)|اتخاذ القرار متعدد المعايير|اختيار حل واحد من الجبهة حسب الأولويات.|Selecting one solution from the Pareto front according to given criteria.
a5r|Robust design|تصميم متين|أداؤه مابيتأثرش كتير بالتغيرات.|A design that copes well with variations with minimal loss of functionality.
a5r|Robust design analysis (RDA)|تحليل المتانة|نختبر الحل الأمثل لما نضيف ضوضاء على المدخلات.|It evaluates whether the solution keeps its performance when noise is added.
a5r|MORDO|تحسين متين متعدد الأهداف|كل هدف بيتحول لاتنين: نصغّر المتوسط (أو نكبّره) ونصغّر التباين. l أهداف ← 2l.|Each objective becomes two, its mean and its variance.
a5r|Reliability analysis (RA)|تحليل الموثوقية|تقدير احتمال الفشل <code>P_f</code>.|Estimating the probability that a design fails to meet a criterion.
a5r|Limit state function (LSF)|دالة حالة الحد|<code>g = R − L(x) = 0</code>: بتفصل الآمن عن الفاشل.|It separates the safe region from the failure region.
a5r|Reliability index β|مؤشر الموثوقية|أقل مسافة بين نقطة التصميم وحد الفشل في الفضاء المعياري.|The minimum distance from the design point to the limit state in standard normal space.
a5r|Load / resistance effect|الحِمل / المقاومة|الحِمل L: اللي النظام بيتعرضله. المقاومة R: الحد المقبول.|The load is the response and the resistance is the acceptable threshold.
e|Heat duty Q|الحِمل الحراري|الحرارة المنقولة بالـ kW، مخرج مشروعك.|The heat transferred by the exchanger, in kilowatts.
e|Effectiveness ε|الفعالية|الحرارة الفعلية على أقصى حرارة ممكنة.|The ratio of the actual heat transfer to the maximum possible.
e|Number of transfer units (NTU)|عدد وحدات الانتقال|<code>UA / C_min</code>: حجم المبادل الحراري نسبياً.|A non-dimensional measure of the size of the exchanger.
e|Heat capacity rate C|معدل السعة الحرارية|<code>ṁ·cp</code>. الأصغر C_min والأكبر C_max.|Mass flow rate times specific heat.
e|Capacity ratio Cr|نسبة السعة|<code>C_min / C_max</code>. عند Cr=1 بتتغير معادلة ε.|The ratio of the minimum to the maximum heat capacity rate.
e|Log-likelihood|لوغاريتم الأرجحية|مجموع لوغاريتم الـ PDF عند الداتا؛ الأعلى أحسن. ممكن يطلع موجب لو الكثافة أكبر من 1.|The sum of the logarithms of the density at the data; higher means a better fit.
e|Maximum likelihood estimation|تقدير الأرجحية العظمى|نختار معاملات التوزيع اللي تخلي الداتا أرجح ما يمكن.|Choosing the parameters that make the observed data most probable.
e|Coded variables|متغيرات مرمّزة|كل مدخل بيتحول لمدى من −1 لـ 1: <code>x = (z − مركز) / نصف المدى</code>.|Inputs rescaled to the range from minus one to one.
e|Extrapolation|استقراء خارج النطاق|استخدام السطح برّه حدود الـ DoE، وخطؤه بيكبر.|Using a model outside the range where it was built.
`
};
