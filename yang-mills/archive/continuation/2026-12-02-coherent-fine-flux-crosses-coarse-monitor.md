# Coherent subthreshold fine curvature crosses the actual coarse monitor

2026-12-02 UTC. A deterministic fixture for the exact pinned SU(2) predictor, with a conditional two-block noise control. It is not evidence for how often this coherent input occurs under the Wilson measure.

## Exact coherent transport on an embedded box

In a fine coordinate box containing the four relevant [patches and connectors](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L51), set \(U_2(x)=\exp(\alpha x_1 T)\), \(U_i=1\) for \(i\ne2\), with T a unit imaginary quaternion. Only local inputs are fixed; fill the torus exterior arbitrarily. Fine (1,2) squares have holonomy \(\exp(\alpha T)\); all other orientations are flat. In box coordinates \(|\log U|\le |\alpha|H\), ordered routes have length O(H), and if \(|\alpha|H^2\) is sufficiently small the two fixed positive minimizing cuts are admitted by the [actual frame estimate](2026-12-02-actual-block-predictor-fine-witness.md). Branch uniqueness then applies to the actual choices; tags do not alter the prediction.

Conjugating all fields by \(\exp(tT)\) leaves the input unchanged. By compact minimizer uniqueness and gauge covariance, all fitted frames and bond predictions lie in this same circle subgroup. In the tail-left gauge convention \(U^k_i(x)=k(x)U_i(x)k(x+e_i)^{-1}\), translating the input by y is the gauge change \(k_y(x)=\exp(-\alpha y_1x_2T)\) throughout the needed patches. The normalized frames transform by the gauge at the center on the left and the inverse local gauge on the right; both are prescribed by the anchored score, and both endpoint actions pass through connector and bond minimization. Applying this to \(y=LX\) gives \(Q_i(X)=Q_i(0)\exp(\alpha L^2 X_1\mathbf1_{i=2}T)\). The constant commuting factors cancel around the coarse (1,2) plaquette. Its predicted holonomy is **exactly** \(\exp(\alpha L^2T)\). The four patches and their translated inputs suffice; no global flux quantization or periodic homogeneous law is used.

## Crossing the actual thresholds

Use the selected clock [length and coupling bounds](2026-12-02-actual-clock-flat-predictor-control.md). Take \(\alpha=2\theta_m/L_m^2\). Here \(J^2=O(\log L)\), \(H\asymp JL\), and \(\widehat\beta_m\ge e^{L_m}\), so \(|\alpha|H^2=O(J^2\theta_m)\to0\). The native hatted calendar actually satisfies
\(\widehat\beta_{m+1}=\widehat\beta_m+\mathrm{slope}\log L_m\)
by [its definition](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L79-L85) and [the mesh scale identity](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Lattice/Scale.lean#L115-L127). Thus \(\theta_{m+1}/\theta_m\to1\) by the explicit monitor formula. Fine chord is asymptotic to \(2\theta_m/L^2=o(\theta_{m+1})\); the coarse predicted chord is asymptotic to \(2\theta_m\), above the monitor. This disproves replacing a coarse-curvature upper by a local rule using only fine flags at their own threshold.

## Conditional inherited noise does not erase this example

For the earlier flat prediction benchmark, independent local centered log noises \(\eta_e\) have sub-Gaussian projections with proxy \(C/\lambda\), from their even moments and the exact Gaussian tail in the actual-clock note. For \(c=w*I_L\), put \(Y=\sum c_e\eta_e\). The three-coordinate tail and the deterministic nonlinear bound on \(M=\max|\eta_e|\le c_0\sqrt u/H\), for \(0<u\le1\), give
\[
 \Pr(\mathrm{chord}(Q_p)>u\mid\mathrm{earlier\ flat})
 \le C e^{-c\lambda u^2/\|c\|_2^2}
       + C(H+1)^4e^{-c\lambda u/H^2}.
\]
The max event ensures both branches and nonlinear error at most \(u/2\). Disjoint padded fine footprints have independent noises and local tag randomness conditional on the earlier predictors, so the conditional flat bound multiplies there.

In the coherent fixture the specified earlier fine prediction log \(B_e\) obeys \(\max |B_e|\le C H|\alpha|\). Inserting the actual earlier noise gives \(\log(\exp\eta_e\exp B_e)=\eta_e+B_e+O(MH|\alpha|)\) on the same small neighborhood. The weighted linear circulation of B is exactly \(2\theta_m T\). With \(M\le c_0\sqrt{\theta_m}/H\) and small fixed \(c_0\), the pointwise quadratic predictor remainder \(CH^2(M+CH|\alpha|)^2\) is less than a small fixed fraction of \(\theta_m\) at large m because \(H^4\alpha^2=O(J^4\theta_m^2)=o(\theta_m)\). The additional product-log error in the circulation is \(O(LMH|\alpha|)=o(\theta_m)\) using \(\|c\|_1\le4L\). The same conditional noise tails then show the predicted chord exceeds \(1.5\theta_m\) with probability tending to one. A four-edge union bound with the next noise law shows this chord stays above \(\theta_m\) except with probability \(C\exp[-c b\,\mathrm{monitor}(m)^2]\), as each of four noises below \(\theta_m/8\) preserves the margin. These statements are conditional on the two specified earlier predictions, one flat and one coherent; there is no claim that the true blocked law selects either with substantial probability.

A 48-case phase/weighted-circulation arithmetic check corroborated the exact translation and area factors, not numerical optimization of the frames. The next genuinely needed upper is joint oriented and transported circulation under the actual prior, not just fine flag counts. The separated trace and signed cover ratio remain open.
