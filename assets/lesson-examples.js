/* Examples shown at the end of every lesson (lessons.html = Part A, b-lessons.html = Part B).
   k: 'ind' industrial / well known, 'be' back-end analogy, 'own' from your project. */
const LESSON_EG_A = [
  /* 1: the device and the problem */
  [
    { k: 'ind', t: 'Heat exchangers are everywhere', ar: 'الرادياتير في العربية، مكثّف التكييف، مبرّد الزيت في الطيارة، وبسترة اللبن: كلها مبادلات حرارية بنفس المعادلات. اللي اتعلمته على مبادل المشروع بيتطبق على كلهم.', en: 'A car radiator, an air conditioner condenser, an aircraft oil cooler and a milk pasteuriser are all heat exchangers, and the same equations describe them.' },
    { k: 'be', t: 'Report a distribution, like p50 and p99', ar: 'ما بتقولش «الـ latency 120 ms» وبس. بتقول p50 وp99 لأن الحمل بيتغير. نفس الفكرة: Q مش رقم واحد، هي متوسط وانحراف معياري لأن المدخلات بتتغير.', en: 'We never report a single latency number. We report the median and the ninety-ninth percentile, because the load changes. In the same way the heat duty is a mean and a standard deviation, not one number.' },
    { k: 'own', t: 'Why 71.6 kW alone is not an answer', ar: 'عند المتوسط Q = 71.6، لكن مع تغيّر المدخلات النتيجة 70.2 ± 9.0 kW. يعني ± حوالي 13%. لو سلّمت 71.6 من غير تشتت يبقى بتقول إنك متأكد، وإنت مش متأكد.', en: 'At the mean inputs the heat duty is seventy-one point six kilowatts, but with the input variability it is seventy point two plus or minus nine. Reporting only seventy-one point six hides about thirteen percent of uncertainty.' }
  ],
  /* 2: the model */
  [
    { k: 'ind', t: 'Water-to-water exchangers in a data centre', ar: 'غرف السيرفرات الكبيرة بتبرّد بمياه عبر مبادلات حرارية. 71.6 kW تقريباً حرارة 7 racks (حوالي 10 kW للـ rack). فالمبادل في مشروعك بحجم حقيقي.', en: 'Large data centres cool the servers with water through heat exchangers. Seventy kilowatts is roughly the heat of seven server racks, so the exchanger in the project has a realistic size.' },
    { k: 'be', t: 'The slowest stage sets the throughput', ar: 'pipeline من 3 مراحل: 500 و200 و800 طلب/ثانية. الناتج 200 بس. زي C_min: التيار الأضعف هو اللي بيحدد أقصى حرارة ممكن تنتقل.', en: 'In a pipeline with three stages of five hundred, two hundred and eight hundred requests per second, the output is two hundred. The weaker stream, the minimum capacity rate, similarly sets the maximum heat that can move.' },
    { k: 'be', t: 'min() makes a kink in the curve', ar: 'autoscaler بيتبدّل بين «CPU هو الـ bottleneck» و«الـ network هو الـ bottleneck». عند نقطة التبديل منحنى الأداء بيتكسر. نفس الكسر عند C_hot = C_cold في الموديل.', en: 'A service switches between being limited by the processor and being limited by the network. At the switching point the performance curve has a kink, like the one at equal capacity rates in the model.' }
  ],
  /* 3: Task 1 */
  [
    { k: 'be', t: 'Why Normal works here and not for latency', ar: 'latency موجب ومنحرف فبنستخدم Gamma أو Lognormal. لكن m_hot متوسطه 0.787 وσ = 0.16، يعني حوالي 5σ عن الصفر، ومتماثل تقريباً، فـ Normal كويس.', en: 'Latency is positive and skewed, so we would use gamma or lognormal. Here the mean flow is about five standard deviations above zero and almost symmetric, so a normal distribution fits well.' },
    { k: 'ind', t: 'Weibull for lifetimes, lognormal for repair times', ar: 'في الـ reliability engineering بيفترضوا Weibull لزمن الأعطال وLognormal لزمن الإصلاح. اختيار التوزيع بيجي من طبيعة المتغير، وبعدها بتقارن بالـ log-likelihood.', en: 'Reliability engineers use the Weibull distribution for times to failure and the lognormal for repair times. The nature of the variable suggests the candidates, then we compare the log-likelihood.' },
    { k: 'own', t: 'How much better is 151.4 than 145.9?', ar: 'الفرق 5.5 في log-likelihood، يعني الداتا أرجح بحوالي e^5.5 ≈ 245 مرة تحت Normal. والتوزيعين بمعاملين لكل واحد، فالمقارنة عادلة بدون AIC.', en: 'A difference of five point five in log-likelihood means the data are about two hundred and forty-five times more likely under the normal distribution. Both have two parameters, so the comparison is fair.' }
  ],
  /* 4: Tasks 2 and 3 */
  [
    { k: 'ind', t: 'Crash tests are simulated, then summarised', ar: 'محاكاة تصادم العربية بتاخد ساعات. المهندسين بيشغّلوها بعدد قليل من الحالات المنتقاة وبيركّبوا معادلة بديلة (surrogate) لتحسين التصميم بسرعة. نفس فكرة الـ 20 نقطة.', en: 'A car crash simulation takes hours, so engineers run a small number of carefully chosen cases and fit a surrogate equation to explore the design quickly. It is the same idea as the twenty points.' },
    { k: 'be', t: 'Twenty load tests instead of a grid', ar: 'عايز تفهم تأثير threads وcache size وpayload على الـ latency؟ grid بـ 10 قيم لكل واحد = 1000 تجربة. LHS بـ 20 تجربة موزعة على المدى كله بتديك معادلة تقريبية.', en: 'To understand how threads, cache size and payload affect latency, a grid with ten values each needs one thousand tests. Twenty well-spread tests are enough to fit an approximate equation.' },
    { k: 'own', t: 'Is the extra accuracy worth the extra terms?', ar: 'من bilinear (0.9801) إلى quadratic (0.9980) المكسب 0.0179، أكبر من الحد اللي حطيناه (0.005). عشان كده نقبل 3 حدود زيادة. لو كان 0.001 كنا نفضّل الأبسط.', en: 'From the bilinear surface at point nine eight to the quadratic at point nine nine eight, the gain is about point zero one eight, above our threshold of point zero zero five, so the three extra terms are worth it.' }
  ],
  /* 5: Task 4 */
  [
    { k: 'ind', t: 'Banks measure risk with Monte Carlo', ar: 'البنوك بتحسب الـ Value at Risk بتوليد آلاف السيناريوهات لأسعار السوق وتحسب خسارة المحفظة في كل واحد. نفس خطوات مشروعك: ولّد مدخلات، احسب، استخرج المتوسط والتشتت.', en: 'Banks estimate the value at risk by generating thousands of market scenarios and computing the portfolio loss in each. We do the same: generate inputs, compute the output and extract the mean and spread.' },
    { k: 'be', t: 'Flaky tests come from unseeded randomness', ar: 'لو الـ test بيعتمد على random من غير seed، مرة ينجح ومرة يفشل. rng(2026) بيخلّي أي حد يشغّل الكود يطلع نفس الأرقام بالظبط، وده المطلوب في التسليم.', en: 'A test that uses randomness without a seed passes once and fails the next time. Fixing the seed makes anyone who runs the code get exactly the same numbers, which the delivery requires.' },
    { k: 'own', t: 'Is the 0.68 kW gap luck or real?', ar: 'الخطأ المعياري للمتوسط = 9.04/√20000 ≈ 0.064 kW. الفرق بين الموديل والسطح (70.22 − 69.54 = 0.68) حوالي 10 أضعاف الخطأ ده، يعني فرق حقيقي في السطح مش حظ.', en: 'The standard error of the mean is about point zero six kilowatts. The gap of point six eight between the model and the surface is about ten times larger, so it is a real approximation error, not luck.' }
  ],
  /* 6: Tasks 5 and 6 */
  [
    { k: 'ind', t: 'A tornado chart ranks the inputs', ar: 'في التصميم الهندسي بيرسموا tornado chart: أعمدة مرتبة بتأثير كل معامل على النتيجة. بتعرف تركّز مجهود التحسين فين. الـ sensitivity في مشروعك هي نفس الفكرة بأرقام.', en: 'Engineers draw a tornado chart, with bars ordered by the effect of each parameter on the result, to decide where to focus the effort. The sensitivities of the project are the same idea with numbers.' },
    { k: 'be', t: 'Sensitivity is not the same as contribution', ar: 'علم JVM حساسيته عالية بس بتغيّره مرة في السنة، والـ traffic حساسيته متوسطة وبيتغير كل ثانية. اللي بيفسّر تذبذب الـ latency هو الـ traffic. زي m_hot: 77% من التباين رغم S = 0.51.', en: 'A configuration flag may be very sensitive but changes once a year, while the traffic is less sensitive but changes every second, so the traffic explains the latency spread. This is why the hot flow rate explains seventy-seven percent of the variance with a sensitivity of only point five one.' },
    { k: 'own', t: 'Seven evaluations versus twenty thousand', ar: 'RSA محتاج 7 تقييمات: 1 عند المتوسط + 2 لكل مدخل × 3. ده أقل بحوالي 2,857 مرة من MC (20,000). والثمن: σ أقل بـ 5.4% (8.55 بدل 9.04).', en: 'The sensitivity method needs seven evaluations, about twenty-eight hundred times fewer than the Monte Carlo run. The price is a standard deviation that is five point four percent lower.' }
  ]
];

const LESSON_EG_B = [
  /* 1: monitoring idea and design */
  [
    { k: 'ind', t: 'Oil-life monitor instead of a fixed 10,000 km', ar: 'العربيات الحديثة بتحسب عمر الزيت من الاستخدام الفعلي (حرارة، رحلات قصيرة) بدل تغييره كل 10,000 كم. ده condition-based maintenance: الحالة هي اللي تقرر مش التقويم.', en: 'Modern cars estimate the oil life from the actual use, such as temperature and short trips, instead of a fixed distance. This is condition-based maintenance: the condition decides, not the calendar.' },
    { k: 'be', t: 'Alert on the residual, not the raw metric', ar: 'CPU 80% عادي وقت الذروة وغلط الساعة 4 الفجر. بتقارن المقاس بتوقع الموديل (حسب الحمل) وبتراقب الفرق. ده الـ residual = المقاس − الموديل.', en: 'Eighty percent processor load is normal at peak time and wrong at four in the morning. We compare the measurement with the model prediction for the current load and monitor the difference, the residual.' },
    { k: 'be', t: 'Control hides degradation', ar: 'الـ autoscaler بيضيف سيرفرات كل ما instance يبقى أبطأ، فالـ latency يفضل ثابت والتكلفة بتزيد بهدوء. نفس الـ thermostat: بيحافظ على الحرارة وإنت مش واخد بالك إن السخان بيضعف.', en: 'An autoscaler adds servers as instances get slower, so the latency stays flat while the cost grows quietly. A thermostat does the same: it keeps the temperature constant while the heater weakens.' },
    { k: 'ind', t: 'Correct the KPI to reference conditions', ar: 'كفاءة التوربينات الغازية بتتصحّح لظروف ISO (حرارة هواء 15°C وضغط 1 atm) عشان تقارن توربين في الصحرا بآخر في النرويج. نفس سبب تصحيح KPI المبادل.', en: 'The efficiency of gas turbines is corrected to standard ISO conditions so that a turbine in a desert can be compared with one in Norway. The same reason applies to the exchanger indicator.' }
  ],
  /* 2: terminology and FDD */
  [
    { k: 'ind', t: 'Fault versus failure in a jet engine', ar: 'شقّ في ريشة التوربين = fault (حالة غير طبيعية). المحرك مبقاش يدّي دفع = failure (فقد القدرة على الأداء). الـ fault ممكن يعيش فترة قبل ما يتحول لـ failure.', en: 'A crack in a turbine blade is a fault, an abnormal condition. The engine no longer producing thrust is the failure. A fault can exist for a long time before it becomes a failure.' },
    { k: 'be', t: 'Detect, identify, diagnose on call', ar: 'Detection: الـ alert رنّ. Identification: «الـ checkout service». Diagnosis: «connection pool استُنفد بسبب query بطيئة». الـ on-call بيعدّي بالتلات مراحل دي كل مرة.', en: 'Detection is the alert firing. Identification is knowing it is the checkout service. Diagnosis is finding that the connection pool was exhausted by a slow query. Every on-call engineer goes through these three stages.' },
    { k: 'ind', t: 'A smoke detector in the kitchen', ar: 'من خصائص نظام التشخيص الجيد: أقل إنذارات كاذبة (low false alarm rate). كاشف دخان جنب المطبخ بيرنّ كل يوم، فالناس بتشيله. بنفس الشكل alert كتير بيتجاهله الفريق.', en: 'A good diagnostic system must have few false alarms. A smoke detector next to the kitchen rings every day, so people remove its battery. Likewise a team ignores an alert that fires too often.' },
    { k: 'be', t: 'Runbook versus anomaly detection', ar: 'knowledge-based = runbook: لو X حصل اعمل Y (قواعد معروفة). data-driven = موديل بيتعلّم الطبيعي من المتريكس ويكتشف الشاذ. الأول يحتاج خبرة، التاني يحتاج داتا.', en: 'Knowledge-based diagnosis is a runbook: if X happens, do Y. Data-driven diagnosis learns normal behaviour from metrics and finds anomalies. The first needs expertise, the second needs data.' }
  ],
  /* 3: data reconciliation theory */
  [
    { k: 'be', t: 'Double-entry bookkeeping', ar: 'في المحاسبة المدين لازم يساوي الدائن. لو الأرقام ما اتساوتش، بتدوّر على الغلط. الـ DR نفس الفكرة: معادلة الميزان (داخل = خارج) هي القيد اللي بنصلّح القياسات بيه.', en: 'In bookkeeping the debits must equal the credits, and if they do not we look for an error. Data reconciliation uses the balance equation, input equals output, as the constraint to correct the measurements.' },
    { k: 'ind', t: 'A refinery never closes its mass balance', ar: 'المصافي والمحطات الكيماوية قياساتها ما بتقفلش الميزان بالظبط، دايماً فيه فرق صغير. بيستخدموا DR لتصحيح القياسات قبل ما يحسبوا الكفاءة أو الإنتاج.', en: 'In refineries and chemical plants the measurements never close the mass balance exactly. Reconciliation corrects them before efficiency or production is calculated.' },
    { k: 'be', t: 'The noisier counter gets corrected more', ar: 'القياس اللي σ بتاعه أكبر هو الأقل ثقة فبيتعدّل أكتر. زي ما بتصدّق الـ metric الدقيق أكتر من التقدير التقريبي لما بيتعارضوا. الـ W = Σ⁻¹ بيعمل كده.', en: 'The measurement with the larger standard deviation is trusted less, so it receives a larger correction, just as we trust an accurate metric more than a rough estimate when they conflict.' },
    { k: 'ind', t: 'A stuck flow meter shows up as a gross error', ar: 'لو عدّاد تدفق علق على قيمة ثابتة، الميزان مش بيقفل بفرق كبير مش ممكن تفسّره الضوضاء. اختبار χ² بيعلّم ده، وبعدين serial elimination بيحدد أنهي عدّاد.', en: 'If a flow meter sticks at a constant value, the balance fails by an amount that the noise cannot explain. The chi-square test flags it, and serial elimination identifies which meter.' }
  ],
  /* 4: practical reconciliation */
  [
    { k: 'be', t: 'Gateway 101, backends 52 and 45', ar: 'الـ gateway عدّ 101 طلب، والـ backend الأول 52 والتاني 45 (المجموع 97). r = 4. بالأوزان σ = (2, 1, 1): x1 = 98.3 وx2 = 52.7 وx3 = 45.7. الأكبر σ اتعدّل أكتر، والميزان قفل.', en: 'The gateway counted one hundred and one requests and the two backends fifty-two and forty-five, a gap of four. With the given standard deviations the corrected values are about ninety-eight, fifty-three and forty-six, so the balance closes and the noisiest counter moves most.' },
    { k: 'ind', t: 'VDI 2048 for steam power plants', ar: 'VDI 2048 معيار ألماني لتقدير عدم التأكد في اختبارات القبول لمحطات الطاقة، واستخدامه بيعتمد على DR. تمرين محطة البخار في المادة مبني عليه.', en: 'The standard VDI two zero four eight is used for the uncertainty of acceptance tests of power plants and relies on reconciliation. The steam plant exercise of the course is based on it.' },
    { k: 'be', t: 'Constrained optimisation with a solver', ar: 'لما الميزان مش خطي (حاصل ضرب تدفق × enthalpy) بتستخدم solver: مسألة تصغير مع قيود. زي scipy.optimize.minimize بقيد equality، وSQP هو اللي بيحلها بتكرار.', en: 'When the balance is nonlinear, with products of flow and enthalpy, we use a solver for a constrained minimisation. It is like calling a minimise function with an equality constraint, and sequential quadratic programming solves it iteratively.' }
  ],
  /* 5: strategy, fault simulation, statistics */
  [
    { k: 'ind', t: 'Flight simulators train for rare failures', ar: 'مفيش داتا لأعطال المحرك لأنها نادرة وخطيرة، فبيستخدموا محاكاة. في المادة: موديل خلية الوقود بيولّد أعطال محاكاة عشان نعرف نكتشفها. نفس فكرة الـ simulator.', en: 'There are no data of engine failures because they are rare and dangerous, so training uses simulation. In the course, a fuel cell model generates simulated faults so that we can learn to detect them.' },
    { k: 'be', t: 'Chaos engineering generates fault data', ar: 'Netflix بتقتل سيرفرات عشوائياً (Chaos Monkey) عشان تشوف إزاي النظام والـ monitoring بيتصرفوا. ده بيولّد بيانات أعطال من غير ما تستنى حادثة حقيقية.', en: 'Netflix kills servers at random with a tool called Chaos Monkey to see how the system and its monitoring behave. This produces fault data without waiting for a real incident.' },
    { k: 'ind', t: 'Control charts on the factory floor', ar: 'المصانع بتراقب كل قياس بمخطط Shewhart (حدود ±3σ). المشكلة إن قياسين مرتبطين ممكن يبقوا الاتنين جوّه حدودهم والنقطة المشتركة شاذة. Mahalanobis بتحلها.', en: 'Factories monitor each measurement with a control chart and limits at three standard deviations. Two correlated measurements may each be inside their limits while the pair is abnormal, and the Mahalanobis distance solves this.' },
    { k: 'be', t: 'A z-score for a vector', ar: 'z-score بيقول الـ latency بعيدة كام σ عن المتوسط. Mahalanobis هي نفس الفكرة لمجموعة metrics مع بعض (latency وCPU وmemory) مع احتساب الارتباط بينهم.', en: 'A z-score tells how many standard deviations a latency is from its mean. The Mahalanobis distance is the same idea for a group of metrics together, taking their correlation into account.' }
  ],
  /* 6: PCA */
  [
    { k: 'ind', t: 'Eigenfaces: PCA recognises faces', ar: 'أول أنظمة التعرف على الوجوه استخدمت PCA: صور آلاف البكسلات اتلخّصت في 50-100 مكوّن (eigenfaces). نفس الفكرة: أبعاد كتير، معلومة قليلة فعلاً.', en: 'Early face recognition used PCA: images of thousands of pixels were summarised in fifty to a hundred components called eigenfaces. Many dimensions often carry little real information.' },
    { k: 'be', t: 'Two hundred metrics, five numbers', ar: 'سيرفر بيطلّع 200 metric وأغلبها بتتحرك مع بعض. PCA بيلخّصها في 5 مكوّنات بتشرح 95% من التباين، فبدل 200 alert بتراقب 5 أرقام.', en: 'A server exposes two hundred metrics and most of them move together. PCA summarises them in five components that explain ninety-five percent of the variance, so we monitor five numbers instead of two hundred.' },
    { k: 'be', t: 'T² and SPE catch different failures', ar: 'T² عالي = الحمل غير معتاد بس العلاقات سليمة (ذروة traffic). SPE عالي = العلاقات اتكسرت (CPU عالي والـ traffic واطي). التاني غالباً هو العطل الحقيقي.', en: 'A high T squared means unusual load with intact relationships, such as a traffic peak. A high SPE means that the relationships broke, such as high processor load with low traffic, which is usually the real fault.' }
  ],
  /* 7: C-MAPSS */
  [
    { k: 'ind', t: 'NASA turbofan run-to-failure data', ar: 'C-MAPSS داتا محاكاة لمحركات طيارة بتشتغل لحد العطل، 21 حساس. حساسات كتير ثابتة فبتتشال (تباين صفر)، زي ما بتشيل الأعمدة الثابتة في أي feature engineering.', en: 'C-MAPSS is simulated data of aircraft engines run until failure, with twenty-one sensors. Several sensors are constant and are removed, just as constant columns are dropped in feature engineering.' },
    { k: 'be', t: 'A 99 % alert threshold from chi-square', ar: 'في فضاء PC1 وPC2 المسافة بتتبع χ² بدرجتين حرية. حد 99% = 9.21، يعني 1% من الطبيعي بس هيطلع إنذار. زي p99 alert لكن مستخرج من توزيع.', en: 'In the space of two components the statistic follows a chi-square distribution with two degrees of freedom. The ninety-nine percent limit is nine point two one, so only one percent of normal points raise an alarm.' },
    { k: 'ind', t: 'Take-off and cruise are different regimes', ar: 'المحرك بيشتغل بظروف مختلفة (إقلاع، طيران على ارتفاع). FD002 وFD004 فيهم 6 ظروف فالطبيعي نفسه مجموعات متعددة. لازم تعالج كل ظرف لوحده.', en: 'An engine works in different regimes such as take-off and cruise. Two of the datasets have six operating conditions, so the normal behaviour itself is made of several groups and each regime must be treated separately.' },
    { k: 'be', t: 'Weekday, weekend and sale day', ar: 'نفس مشكلة الـ multimodal: الترافيك الطبيعي له أنماط. لو موديل واحد للكل، الإنذارات هتبقى كتير. الحل GMM أو موديل لكل نمط، زي ما عملنا.', en: 'It is the multimodal problem: normal traffic has several patterns. A single model for all of them raises too many alarms. The solution is a mixture model or one model per pattern.' }
  ],
  /* 8: data-driven models */
  [
    { k: 'ind', t: 'The air-cooled condenser example', ar: 'مثال الدكتور: توقّع أداء مكثف هوائي بمتغيرين بس (حمل + حرارة). الموديل شبه الفيزيائي طلع الأدق (≈7%) لأنه بيعمّم، والـ black box محتاج داتا أكتر.', en: 'In the lecture example an air-cooled condenser is predicted from two variables only. The semi-empirical physical model was the most accurate, because it generalises, while a black box needs more data.' },
    { k: 'be', t: 'Fraud and outages are rare classes', ar: 'احتيال أو عطل بنسبة 1%: موديل بيقول «سليم» دايماً دقته 99% وعديم الفايدة. بتستخدم recall وprecision وROC، وتحدد الـ threshold حسب تكلفة الفوت.', en: 'When fraud or outages occur one percent of the time, a model that always says normal is ninety-nine percent accurate and useless. We use recall, precision and the ROC curve, and set the threshold by the cost of a miss.' },
    { k: 'be', t: 'Do not test on the future you trained on', ar: 'لو بتتنبأ بالـ traffic وعشوائياً قسّمت الداتا، موديلك هيشوف المستقبل وهو بيتدرّب (leakage). في داتا زمنية بتقسم بالزمن: تدرّب على الماضي واختبر على اللاحق.', en: 'If we forecast traffic and split the data at random, the model sees the future while training, which is leakage. For time series we split by time: train on the past and test on what follows.' },
    { k: 'be', t: 'Start with a moving average', ar: 'القاعدة الذهبية: ابدأ بأبسط موديل. قبل LSTM جرّب متوسط متحرك. لو الفرق صغير فالبسيط أسهل في الصيانة والتفسير ومش بيعمل overfitting.', en: 'The golden rule is to start with the simplest model. Before a recurrent network, try a moving average. If the difference is small, the simple one is easier to maintain, easier to explain and less likely to overfit.' }
  ]
];

/* Renders a card of example boxes (each with its own speak button) and binds the buttons. */
function lessonEgHTML(list, title) {
  if (!list || !list.length) return '';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const lab = { ind: ['🏭', 'صناعي / مشهور', 'pink'], be: ['💻', 'باك إند', 'teal'], own: ['🔥', 'من مشروعك', 'yellow'] };
  const items = list.map(e => {
    const l = lab[e.k] || lab.own;
    return `<div class="egbox"><p><span class="tag ${l[2]}">${l[0]} ${l[1]}</span> <b>${esc(e.t)}</b></p><p>${e.ar}</p><div class="say">${esc(e.en)}</div><button class="btn small egSpeakL" data-t="${esc(e.en)}">🔊 اسمعها</button></div>`;
  }).join('');
  return `<div class="card violet"><h3>${title || "💡 أمثلة على الدرس"}</h3>${items}</div>`;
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
