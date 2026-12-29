/* Examples for the Part B topics. k: 'ind' = industrial / well known, 'be' = back-end engineering analogy, 'own' = from your data/project. */
const B_EG = {
dr: [
  { k: 'ind', t: 'Water utility: district metering', ar: '',
    en: 'A water utility measures the inflow of a district and the consumption of its meters. The balance never closes exactly, so reconciliation adjusts the readings, and a large persistent gap suggests a leak or a faulty meter.' },
  { k: 'ind', t: 'Refinery and power plant mass balances', ar: '',
    en: 'Refineries and power plants reconcile their measurements before computing efficiency, because raw inconsistent data can give impossible values. The German guideline VDI 2048 describes this procedure.' },
  { k: 'be', t: 'Event pipeline: produced vs consumed counts', ar: '',
    en: 'A producer reports one million messages, a consumer reports 998,200 and the database holds 999,000 rows. These are three measurements of one quantity, with different reliability. The constraint is that they must agree, and a large gap is a gross error, like a dropped message.' },
  { k: 'be', t: 'Payment ledger: debits = credits', ar: '',
    en: 'In double-entry bookkeeping the sum of debits must equal the sum of credits. This is the same idea as a balance equation, and the nightly reconciliation job plays the role of the gross error test.' }
],
pca: [
  { k: 'ind', t: 'Eigenfaces: PCA for face recognition', ar: '',
    en: 'A classic use of PCA is face recognition: thousands of correlated pixels are reduced to a few eigenfaces that explain most of the variance.' },
  { k: 'ind', t: 'Aircraft engine health monitoring', ar: '',
    en: 'Engine manufacturers collect sensor data from every flight and look for deviations from the normal behaviour. The C-MAPSS data set simulates exactly this situation.' },
  { k: 'be', t: 'Server metrics: hundreds of correlated signals', ar: '',
    en: 'A server exports CPU, load, memory, latency and network metrics, and they are strongly correlated. PCA compresses them into two axes, and a point with a large Mahalanobis distance is an anomaly even if every single metric looks normal.' },
  { k: 'be', t: 'Embeddings and dimensionality reduction', ar: '',
    en: 'In search or recommendation systems, embeddings often have hundreds of dimensions. We reduce them with PCA for storage or plotting, and we must measure what quality we lose.' }
],
ml: [
  { k: 'ind', t: 'The Netflix Prize: when complexity does not pay', ar: '',
    en: 'The winning solution of the Netflix Prize was a very complex ensemble, and Netflix reportedly never deployed it, because the extra accuracy did not justify the engineering cost. Complexity is not a value by itself.' },
  { k: 'ind', t: 'Predictive maintenance in a wind farm', ar: '',
    en: 'A model predicts the power of a turbine from the wind speed. If the measured power stays below the prediction, the turbine is degrading. This is the same logic as the CCGT example.' },
  { k: 'be', t: 'Train / validation / test = dev / staging / prod', ar: '',
    en: 'Training is like development, validation is like staging, and the test set is like production. If we keep tuning on the test result, it stops being an honest measure.' },
  { k: 'be', t: 'Data leakage: using the future', ar: '',
    en: 'You predict whether a request will fail, but one feature is filled only after the failure, for example a status column. The model scores ninety-nine percent because it is cheating. Mixing the same rows in training and test, like the five CCGT sheets, has the same effect.' },
  { k: 'be', t: 'Extrapolation: capacity model outside the tested range', ar: '',
    en: 'A latency model is trained between one hundred and one thousand requests per second. Asking it about fifty thousand is an extrapolation, and it has no information there.' }
],
strat: [
  { k: 'ind', t: 'Aircraft maintenance: hours-based vs condition-based', ar: '',
    en: 'Airlines used to replace parts after a fixed number of flight hours. Today many engines are maintained according to their measured condition, which reduces both surprise failures and unnecessary replacements.' },
  { k: 'ind', t: 'Wind turbines and train wheels', ar: '',
    en: 'Wind turbines are monitored with vibration sensors, and train wheels with temperature detectors along the track. The goal is to detect the fault inside the P-F interval, before the failure.' },
  { k: 'be', t: 'SRE: breakdown vs preventive vs condition-based', ar: '',
    en: 'Breakdown maintenance is fixing the service after an outage. Preventive maintenance is a scheduled restart or certificate rotation. Condition-based maintenance is alerting on the disk usage trend before it reaches one hundred percent, and the P-F interval is the time between the eighty percent warning and the outage.' },
  { k: 'be', t: 'The autoscaler masks a memory leak', ar: '',
    en: 'A memory leak is present, but the autoscaler and the restarts compensate, so the health check stays green. The controller hides the degradation, so we monitor the manipulated variables: the number of replicas and the restart count.' },
  { k: 'own', t: 'Heat exchanger: fouling in the project model', ar: '',
    en: 'In my project model, a twenty-five percent drop of the heat transfer coefficient lowers the heat duty by nine percent, which is smaller than the variation caused by the inputs. So I compare with the model at the measured conditions.' }
],
fdd: [
  { k: 'ind', t: 'Car on-board diagnostics (OBD-II)', ar: '',
    en: 'The check-engine light and the trouble codes are detection and identification. The mechanic then performs the diagnosis by combining the code with experience.' },
  { k: 'ind', t: 'Fault simulation in aviation and nuclear training', ar: '',
    en: 'Rare and dangerous faults are simulated, as in flight simulators and nuclear plant training, because there is little real data and we cannot break the real system. This is the idea of the fuel cell fault simulation.' },
  { k: 'be', t: 'Incident response: detect, identify, diagnose', ar: '',
    en: 'An alert fires, which is detection. We find which service is affected, which is identification. Then the root cause analysis tells us if it was a deploy, a configuration or a dependency, which is diagnosis.' },
  { k: 'be', t: 'Prometheus "for: 5m" is a persistence test', ar: '',
    en: 'A Prometheus alert rule can use a for clause, so the alert fires only if the condition stays true for five minutes. This is a persistence test: fewer false alarms, but a slower detection.' },
  { k: 'be', t: 'Chaos engineering = fault simulation', ar: '',
    en: 'Netflix Chaos Monkey randomly terminates servers to see how the system reacts. It is fault simulation: we create the fault on purpose and check whether the detection works.' }
],
ctx: [
  { k: 'ind', t: 'Condenser fouling and the cleaning dates', ar: '',
    en: 'A condenser is cleaned every year before summer. A model trained right after the cleaning is precise for the clean state but gives false alarms in other seasons. A model trained on a whole year hides the effect of the cleaning.' },
  { k: 'ind', t: 'Two units running in parallel', ar: '',
    en: 'Two units running in parallel change each other behaviour. If the model was not trained on this mode, a normal operation looks like a fault, so we must ask the operators.' },
  { k: 'be', t: 'Alert fatigue', ar: '',
    en: 'An on-call team receives two hundred alerts a day, most of them false, so people start ignoring them and miss the real one. False alarms can kill a monitoring system.' },
  { k: 'be', t: 'Seasonality, deploys and the baseline window', ar: '',
    en: 'If the traffic baseline is computed on a normal week, Black Friday looks like an anomaly, and after a big deploy the old baseline is no longer valid. It is the same problem as choosing the training period.' },
  { k: 'be', t: 'Keep it simple: a rule beats a complex model you cannot trust', ar: '',
    en: 'Sometimes a simple rule, such as p99 latency above five hundred milliseconds for five minutes, is better than a deep model that nobody understands. Complexity is not a value by itself.' }
]
};
