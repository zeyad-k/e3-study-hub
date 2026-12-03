/* Examples for the Part B topics. k: 'ind' = industrial / well known, 'be' = back-end engineering analogy, 'own' = from your data/project. */
const B_EG = {
dr: [
  { k: 'ind', t: 'Water utility: district metering', ar: 'شركة مياه بتقيس اللي داخل المنطقة واللي خارج منها (وعدادات المنازل). الموازنة: الداخل = مجموع الخارج + التسريب. القياسات مش بتتطابق، فبتعمل reconciliation، وفرق كبير ثابت معناه خطأ جسيم (تسريب أو عداد معيوب).',
    en: 'A water utility measures the inflow of a district and the consumption of its meters. The balance never closes exactly, so reconciliation adjusts the readings, and a large persistent gap suggests a leak or a faulty meter.' },
  { k: 'ind', t: 'Refinery and power plant mass balances', ar: 'المصافي ومحطات الطاقة بتستخدم DR فعلاً قبل حساب الكفاءة والـ KPI، عشان القياسات المتناقضة تدّي كفاءة غلط (ممكن تطلع أكتر من 100%!). VDI 2048 معيار ألماني لده بالظبط.',
    en: 'Refineries and power plants reconcile their measurements before computing efficiency, because raw inconsistent data can give impossible values. The German guideline VDI 2048 describes this procedure.' },
  { k: 'be', t: 'Event pipeline: produced vs consumed counts', ar: 'سيرفس بيبعت 1,000,000 رسالة، والـ consumer سجّل 998,200، والـ DB فيها 999,000 صف. دي 3 قياسات لنفس الكمية بدقة مختلفة. القيد: الاتنين لازم يساويوا. الفرق الجسيم = رسائل ضايعة (bug). والـ smearing: الفرق بيظهر في كل مكان فمش عارف أنهي سيرفس وقعت.',
    en: 'A producer reports one million messages, a consumer reports 998,200 and the database holds 999,000 rows. These are three measurements of one quantity, with different reliability. The constraint is that they must agree, and a large gap is a gross error, like a dropped message.' },
  { k: 'be', t: 'Payment ledger: debits = credits', ar: 'في دفتر الحسابات المزدوج القيد: مجموع المدين = مجموع الدائن. ده نفس فكرة معادلة الاتزان F·x = 0. وفحص الفروق في الـ reconciliation الليلي = اختبار χ² بشكل مبسّط.',
    en: 'In double-entry bookkeeping the sum of debits must equal the sum of credits. This is the same idea as a balance equation, and the nightly reconciliation job plays the role of the gross error test.' }
],
pca: [
  { k: 'ind', t: 'Eigenfaces: PCA for face recognition', ar: 'من أشهر تطبيقات PCA: صور الوجوه (آلاف البكسلات) بتتختصر لعدد قليل من «eigenfaces». نفس الفكرة: متغيرات كتير مرتبطة ← محاور قليلة بتشرح معظم التباين.',
    en: 'A classic use of PCA is face recognition: thousands of correlated pixels are reduced to a few eigenfaces that explain most of the variance.' },
  { k: 'ind', t: 'Aircraft engine health monitoring', ar: 'شركات المحركات (Rolls-Royce، GE) بتجمع بيانات ضخمة من حساسات المحرك في كل رحلة وبتراقب الانحراف عن السلوك الطبيعي. داتا C-MAPSS بتاعتك محاكاة لنفس الفكرة.',
    en: 'Engine manufacturers collect sensor data from every flight and look for deviations from the normal behaviour. The C-MAPSS data set simulates exactly this situation.' },
  { k: 'be', t: 'Server metrics: hundreds of correlated signals', ar: 'كل سيرفر بيطلّع CPU، load، memory، latency، network… وكلهم مرتبطين. PCA بيختصرهم لمحورين تراقبهم. ولو ظهرت نقطة بعيدة (Mahalanobis عالي) فيه شذوذ حتى لو كل متر لوحده «طبيعي».',
    en: 'A server exports CPU, load, memory, latency and network metrics, and they are strongly correlated. PCA compresses them into two axes, and a point with a large Mahalanobis distance is an anomaly even if every single metric looks normal.' },
  { k: 'be', t: 'Embeddings and dimensionality reduction', ar: 'لو اشتغلت مع search أو recommendation، الـ embeddings بتبقى 768 بُعد، وبنختصرها بـ PCA قبل التخزين أو الرسم. التحذير نفسه: بنخسر معلومة، ولازم نقيس خسارة الجودة.',
    en: 'In search or recommendation systems, embeddings often have hundreds of dimensions. We reduce them with PCA for storage or plotting, and we must measure what quality we lose.' }
],
ml: [
  { k: 'ind', t: 'The Netflix Prize: when complexity does not pay', ar: 'الفريق الفايز في مسابقة Netflix استخدم مزيج موديلات معقد جداً، ولسه Netflix ما طبّقوهوش لأن الأداء الإضافي ما بيستاهلش الصعوبة الهندسية. مثال مشهور إن التعقيد مش قيمة في حد ذاته.',
    en: 'The winning solution of the Netflix Prize was a very complex ensemble, and Netflix reportedly never deployed it, because the extra accuracy did not justify the engineering cost. Complexity is not a value by itself.' },
  { k: 'ind', t: 'Predictive maintenance in a wind farm', ar: 'موديل بيتنبأ بقدرة التوربينة من سرعة الرياح. لو القدرة الفعلية أقل باستمرار من المتوقعة = تدهور. ده نفس CCGT عندك: residual = المقاس − المتوقع.',
    en: 'A model predicts the power of a turbine from the wind speed. If the measured power stays below the prediction, the turbine is degrading. This is the same logic as the CCGT example.' },
  { k: 'be', t: 'Train / validation / test = dev / staging / prod', ar: 'train بيظبط الأوزان زي dev، validation بيظبط الإعدادات زي staging، والـ test زي production: بتجربه مرة واحدة. لو بقيت تعدّل الكود على نتيجة الـ production يبقى اتحوّل لـ staging ومبقاش مقياس حقيقي.',
    en: 'Training is like development, validation is like staging, and the test set is like production. If we keep tuning on the test result, it stops being an honest measure.' },
  { k: 'be', t: 'Data leakage: using the future', ar: 'تتنبأ بإن الطلب هيفشل، وإنت حاطط في الـ features عمود بيتملي بعد الفشل (زي status). الموديل هيطلع 99% وهو مجرد بيغش. ونفس الشيء لو خلطت صفوف التدريب والاختبار (زي sheets الـ CCGT الـ5).',
    en: 'You predict whether a request will fail, but one feature is filled only after the failure, for example a status column. The model scores ninety-nine percent because it is cheating. Mixing the same rows in training and test, like the five CCGT sheets, has the same effect.' },
  { k: 'be', t: 'Extrapolation: capacity model outside the tested range', ar: 'موديل بيتنبأ بالـ latency اتدرّب على 100 لـ 1000 طلب في الثانية. تسأله عن 50,000؟ ما عندوش أي معلومة هناك. زي سؤال الدكتور عن مبيعات 200$ والداتا لحد 150$.',
    en: 'A latency model is trained between one hundred and one thousand requests per second. Asking it about fifty thousand is an extrapolation, and it has no information there.' }
],
strat: [
  { k: 'ind', t: 'Aircraft maintenance: hours-based vs condition-based', ar: 'الطيران كان بيغيّر قطع بعدد ساعات طيران ثابت (preventive). دلوقتي محركات كتير بتتصان بالحالة، من بيانات حساسات كل رحلة، وده بيقلل الأعطال المفاجئة وتغيير القطع السليمة.',
    en: 'Airlines used to replace parts after a fixed number of flight hours. Today many engines are maintained according to their measured condition, which reduces both surprise failures and unnecessary replacements.' },
  { k: 'ind', t: 'Wind turbines and train wheels', ar: 'توربينات الرياح بتتراقب بالاهتزاز، وعجلات القطارات بتتراقب بحساسات حرارة ع الطريق. الفكرة: اكتشف العطل في فترة P-F قبل ما يبقى فشل.',
    en: 'Wind turbines are monitored with vibration sensors, and train wheels with temperature detectors along the track. The goal is to detect the fault inside the P-F interval, before the failure.' },
  { k: 'be', t: 'SRE: breakdown vs preventive vs condition-based', ar: 'breakdown = تصلّح بعد ما السيرفس يقع. preventive = تعمل restart أو rotate للشهادة كل فترة. condition-based = alert على اتجاه استخدام الـ disk أو الـ memory قبل ما يوصل 100%. و P-F = المدة بين تحذير 80% والوقوع.',
    en: 'Breakdown maintenance is fixing the service after an outage. Preventive maintenance is a scheduled restart or certificate rotation. Condition-based maintenance is alerting on the disk usage trend before it reaches one hundred percent, and the P-F interval is the time between the eighty percent warning and the outage.' },
  { k: 'be', t: 'The autoscaler masks a memory leak', ar: 'تسريب ذاكرة بيحصل، والـ autoscaler والـ restarts بيعوّضوا، فمؤشر «السيرفس بخير» أخضر. الكنترولر بيخبّي التدهور. تراقب المتغير المعدّل: عدد الـ replicas وعدد الـ restarts.',
    en: 'A memory leak is present, but the autoscaler and the restarts compensate, so the health check stays green. The controller hides the degradation, so we monitor the manipulated variables: the number of replicas and the restart count.' },
  { k: 'own', t: 'Heat exchanger: fouling in the project model', ar: 'من موديل مشروعك: U من 1.2 لـ 0.9 (−25%) بينزّل Q من 71.6 لـ 65.2 kW (−9%)، وده أصغر من تباين المدخلات (±9 kW)، فلازم تقارن مع الموديل عند الظروف المقاسة.',
    en: 'In my project model, a twenty-five percent drop of the heat transfer coefficient lowers the heat duty by nine percent, which is smaller than the variation caused by the inputs. So I compare with the model at the measured conditions.' }
],
fdd: [
  { k: 'ind', t: 'Car on-board diagnostics (OBD-II)', ar: 'أضواء العربية والأكواد (زي P0300) = detection + identification. اللي بيشخّص السبب (diagnosis) الميكانيكي بيستخدم الكود مع خبرته.',
    en: 'The check-engine light and the trouble codes are detection and identification. The mechanic then performs the diagnosis by combining the code with experience.' },
  { k: 'ind', t: 'Fault simulation in aviation and nuclear training', ar: 'الأعطال النادرة الخطرة بتتحاكى (simulators الطيارين، ومحطات النووي) لأن مفيش داتا كفاية ولا ينفع نكسّر الحاجة الحقيقية. نفس فكرة محاكاة SOFC في المحاضرة.',
    en: 'Rare and dangerous faults are simulated, as in flight simulators and nuclear plant training, because there is little real data and we cannot break the real system. This is the idea of the fuel cell fault simulation.' },
  { k: 'be', t: 'Incident response: detect, identify, diagnose', ar: 'Alert بيرن (detection)، تعرف أنهي سيرفس (identification/isolation)، وبعدين الـ root cause (diagnosis): deploy، config، ولا dependency. وـ post-mortem بيبني الـ labels للمرات الجاية.',
    en: 'An alert fires, which is detection. We find which service is affected, which is identification. Then the root cause analysis tells us if it was a deploy, a configuration or a dependency, which is diagnosis.' },
  { k: 'be', t: 'Prometheus "for: 5m" is a persistence test', ar: 'في Prometheus قاعدة الـ alert بتحتمل «for: 5m»: الإنذار ما يطلعش إلا لو الشرط فضل صحيح 5 دقايق. ده بالظبط الـ persistence test اللي الدكتور ذكره لتقليل الإنذارات الكاذبة، والتكلفة: كشف أبطأ.',
    en: 'A Prometheus alert rule can use a for clause, so the alert fires only if the condition stays true for five minutes. This is a persistence test: fewer false alarms, but a slower detection.' },
  { k: 'be', t: 'Chaos engineering = fault simulation', ar: 'Chaos Monkey من Netflix بيوقّع سيرفرات عشوائياً في الـ production عشان يشوف النظام هيتصرف إزاي. ده زي fault simulation: بتصنع العطل وتشوف هل الكشف بيشتغل.',
    en: 'Netflix Chaos Monkey randomly terminates servers to see how the system reacts. It is fault simulation: we create the fault on purpose and check whether the detection works.' }
],
ctx: [
  { k: 'ind', t: 'Condenser fouling and the cleaning dates', ar: 'مكثف محطة بيتنضّف سنوياً قبل الصيف. لو دربت الموديل بعد التنضيف مباشرة، هيشتغل كويس على الحالة النضيفة بس وبيدّي إنذارات كاذبة في مواسم تانية. لو دربت على سنة كاملة، التنضيف نفسه بيتخبّى.',
    en: 'A condenser is cleaned every year before summer. A model trained right after the cleaning is precise for the clean state but gives false alarms in other seasons. A model trained on a whole year hides the effect of the cleaning.' },
  { k: 'ind', t: 'Two units running in parallel', ar: 'وحدتين شغالين على التوازي بيغيّروا سلوك بعض. لو الموديل ما اتدرّبش على الحالة دي، أي تشغيل جديد يبان كعطل. لازم تسأل المشغّلين.',
    en: 'Two units running in parallel change each other behaviour. If the model was not trained on this mode, a normal operation looks like a fault, so we must ask the operators.' },
  { k: 'be', t: 'Alert fatigue', ar: 'فريق on-call بيجيله 200 alert في اليوم، ومعظمها كدّاب، فبيبدأ يتجاهلها، وبعدين يفوته الحقيقي. الدكتور بيقول نفس الشيء عن المشغّلين: الإنذارات الكاذبة بتقتل النظام.',
    en: 'An on-call team receives two hundred alerts a day, most of them false, so people start ignoring them and miss the real one. False alarms can kill a monitoring system.' },
  { k: 'be', t: 'Seasonality, deploys and the baseline window', ar: 'لو baseline الـ traffic اتحسب على أسبوع عادي، الـ Black Friday هيبان كشذوذ. وبعد deploy كبير الـ baseline القديم مبقاش صالح. نفس مشكلة اختيار فترة التدريب.',
    en: 'If the traffic baseline is computed on a normal week, Black Friday looks like an anomaly, and after a big deploy the old baseline is no longer valid. It is the same problem as choosing the training period.' },
  { k: 'be', t: 'Keep it simple: a rule beats a complex model you cannot trust', ar: 'أحياناً قاعدة بسيطة (p99 أكبر من 500ms لـ 5 دقايق) أحسن من موديل deep learning محدش فاهمه. ونفس الدكتور: التعقيد مش قيمة في حد ذاته، وبعض الأنظمة القديمة تفرض البساطة.',
    en: 'Sometimes a simple rule, such as p99 latency above five hundred milliseconds for five minutes, is better than a deep model that nobody understands. Complexity is not a value by itself.' }
]
};
