/* Quiz bank. In every item the FIRST option is the correct one (shuffled on screen). */
const BANK = [
/* basics */
{c:'Model',q:'Q = ε·C_min·(T_hot,in − 25). The number 25 is…',o:['the inlet temperature of the cold stream','the area','the hot outlet temperature'],w:'The maximum temperature difference = T_hot,in − T_cold,in.'},
{c:'Model',q:'NTU in the project =',o:['1.2·A / C_min','C_min / (1.2·A)','C_min / C_max'],w:'U = 1.2 kW/m²K.'},
{c:'Model',q:'If we increase the area A, the effectiveness ε…',o:['increases (or approaches its maximum)','decreases','is not affected'],w:'Larger A ⇒ larger NTU ⇒ higher ε.'},
{c:'Model',q:'When C_r = 1 we use ε = NTU/(1+NTU). Why?',o:['Because the general formula becomes 0/0, so we take the limit','Because it is faster','Because NTU becomes zero'],w:'z = 1 ⇒ numerator and denominator are zero.'},
{c:'Model',q:'Q at the mean inputs = 71.6 but the mean of Q = 70.2. Why?',o:['The model is not linear (and is concave in m_hot)','A bug in the code','Too few samples'],w:'E[g(X)] ≠ g(E[X]) for a nonlinear model (Jensen).'},
/* task 1 */
{c:'Task 1',q:'MLE chooses the parameters that…',o:['maximise the probability of the observed data','minimise the mean','make the distribution symmetric'],w:'Maximum Likelihood Estimation.'},
{c:'Task 1',q:'NLogL = −151.4 means log-likelihood =',o:['+151.4','−151.4','1/151.4'],w:'log-likelihood = −NLogL.'},
{c:'Task 1',q:'A positive log-likelihood: is that possible?',o:['Yes, because a probability density can exceed 1','No, impossible','Only if the data are negative'],w:'σ = 0.16, so the PDF is about 2.5 at the peak.'},
{c:'Task 1',q:'What are the required candidates for Dataset 3?',o:['Normal, Lognormal, Gamma','Weibull, Gamma, InverseGaussian','Normal, Uniform, Beta'],w:'Table 3 in the assignment sheet.'},
{c:'Task 1',q:'How many parameters do the three distributions here have?',o:['Each has two parameters, so comparing log-likelihoods is fair','Gamma has 3','Normal has one parameter'],w:'If the number of parameters differed we would need a criterion such as AIC.'},
/* task 2 */
{c:'Task 2',q:'The design required for Dataset 3:',o:['Latin hypercube with 20 points','Inscribed CCD with 15','Full factorial with 27'],w:'The other two designs are for other datasets.'},
{c:'Task 2',q:'Coded level = −1 means…',o:['the lower limit of the input','the mean minus σ','an actual negative value'],w:'−1 = lower limit, +1 = upper.'},
{c:'Task 2',q:'In our design, the largest coded level of an LHS point is…',o:['0.95 (centre of the last slot)','1.00','0.50'],w:'The slot width is 0.1, and the centre of the last one is 1 − 0.05.'},
{c:'Task 2',q:'Full factorial with 3 levels and 3 factors =',o:['27 runs','9','81'],w:'3³ = 27.'},
{c:'Task 2',q:'CCD for 3 factors with one centre point =',o:['15 = 8 + 6 + 1','20','27'],w:'8 factorial + 6 axial + 1 centre.'},
{c:'Task 2',q:'Why do we set rng(2026) before LHS?',o:['So that the design repeats with the same points','So that R² increases','So that the code is faster'],w:'Reproducibility.'},
/* task 3 */
{c:'Task 3',q:'How many coefficients does the full quadratic surface in 3 variables have?',o:['10','7','9'],w:'1 + 3 linear + 3 interaction + 3 quadratic.'},
{c:'Task 3',q:'"Least squares" means we minimise…',o:['the sum of squared differences between model and surface','only the largest difference','Number of coefficients'],w:'SSE.'},
{c:'Task 3',q:'The bilinear surface contains…',o:['linear terms + interactions x_i·x_j without squares','squares without interactions','linear terms only'],w:'7 coefficients.'},
{c:'Task 3',q:'Adjusted R² differs from R² in that it…',o:['penalises extra terms','is always larger','is computed on new points'],w:'It may decrease if the added term is useless.'},
{c:'Task 3',q:'Does R² = 0.998 guarantee that the surface is accurate everywhere?',o:['No, this is on the fitting points only','Yes','Yes if above 0.99'],w:'Outside the box the error reached about 9 kW in the worst case.'},
{c:'Task 3',q:'The largest linear coefficient in the quadratic surface belongs to…',o:['m_hot (x1 ≈ 20.9)','m_cold (x2 ≈ 7.1)','T (x3 ≈ 10.8)'],w:'Over the DOE range, m_hot is the most influential.'},
/* task 4 */
{c:'Task 4',q:'The error of the Monte Carlo mean is proportional to…',o:['1/√N','1/N','√N'],w:'Standard error σ/√N.'},
{c:'Task 4',q:'Why is the mean of Q from the surface slightly lower?',o:['A systematic approximation error between surface and model over the sample range','Because the samples differ','Because rng differs'],w:'The samples are the same, so the difference comes from the surface.'},
{c:'Task 4',q:'Extrapolation means…',o:['predicting outside the range the surface was fitted on','predicting at the mean','repeating samples'],w:'About 1.1% of the samples.'},
{c:'Task 4',q:'The surface saved little time here because…',o:['the original model itself is a cheap formula','the surface is much more complex than the model','MATLAB is slow'],w:'The real benefit comes with expensive models (e.g. CFD).'},
{c:'Task 4',q:'The sample limits we applied:',o:['m ≥ 0.1 kg/s and T ≥ 25°C','DOE limits','No limits at all'],w:'From the “Dataset and parameters” paragraph. We do not truncate at the DOE limits.'},
/* task 5 */
{c:'Task 5',q:'Why do we use dimensionless sensitivity?',o:['To compare inputs with different units','So that it comes out below 1','To eliminate the derivative'],w:'kg/s and °C cannot be compared directly.'},
{c:'Task 5',q:'The central difference is more accurate than the forward one because its error is…',o:['of order Δ² instead of Δ','always zero','of order Δ'],w:'The odd terms of Taylor cancel each other.'},
{c:'Task 5',q:'S(T) = 1.22 > 1 because…',o:['Q ∝ (T − 25), so S = T/(T − 25)','T is the largest number','the step is 1%'],w:'138/113 = 1.221.'},
{c:'Task 5',q:'m_cold has a weak effect at the mean because…',o:['the cold stream is not C_min, so it acts through C_r only','m_cold is constant','it is negative'],w:'S = +0.20.'},
/* task 6 */
{c:'Task 6',q:'The second-order RSA mean adds…',o:['½ Σ g″·σ²','Σ g′·σ','½ Σ g′²'],w:'This correction reflects the curvature of the model.'},
{c:'Task 6',q:'The first-order RSA variance =',o:['Σ (g′·σ)²','Σ g″·σ²','(Σ g′·σ)²'],w:'And it assumes independent inputs.'},
{c:'Task 6',q:'Why not make δ very small for any model?',o:['Numerical round-off errors grow, especially in the second derivative','The code slows down','δ must equal 0.1'],w:'Dividing by Δ² amplifies any small error.'},
{c:'Task 6',q:'The RSA distribution we plotted is…',o:['a Normal with the chosen mean and σ','the histogram of the 20,000 samples','Lognormal'],w:'This is an assumption, because RSA does not give the shape of the distribution.'},
{c:'Task 6',q:'When does RSA usually fail?',o:['Large scatter and a strongly nonlinear model','Small scatter and a linear model','When the inputs are independent'],w:'The Taylor approximation is local.'},
{c:'Task 6',q:'What is the reference for choosing δ?',o:['Monte Carlo on the original model','Monte Carlo on the surface','R²'],w:'This is what the assignment sheet says.'}
];
if (typeof module !== 'undefined') module.exports = { BANK };
