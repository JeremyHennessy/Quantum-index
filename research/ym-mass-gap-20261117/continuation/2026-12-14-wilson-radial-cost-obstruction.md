# Actual magnetic radial specification: no uniform single-power transport contraction

December 14, 2026 UTC · Track A C/D1 · base e64ff435214054b2c2f80d8402fb26d03a6fcbc9. Actual same-torus limit of the ordered periodic SU(2) Wilson Gauss law, fixed filled cubic torus \(L\ge 8\), original \(B\) and \(z=Bg\ge0\) fixed. The counterexample holds for every finite \(z\), including nonzero magnetism. No claim of a continuum or actual stress gap.

**Result.** The radial one-site kernel cannot be made a uniform contracting Dobrushin specification by choosing any one fixed power-like scalar cost on the radius, including linear, quadratic, logarithmic or bounded inverse-power costs. The two obstructions are different. With equal large surrounding fields, concave and linear costs (and even the bounded plaquette radial predictor) amplify the response relative to the local input slope. Power costs above one can improve that one coherent case, but *amplify at leading order* under unequal neighbor radii, even when all remain comparable and arbitrarily close in ratio. The magnetic angular integral does not change these coefficients at the tested large-field orders. This replaces tuning another scalar cost with a precise requirement: average with actual source/field weights or use an interacting block, link, or stress mechanism.

## 1. Genuine magnetic conditional kernel, not a free radial surrogate

In the [actual limiting joint measure](2026-12-14-wilson-periodic-center-neutral.md) gauge-rotate all nonzero axes to \(e_3\). Haar invariance and the gauge-invariance of the full Wilson weight make the integrated result depend only on radii. For a link \(e\), given radii under the reference at \(z=0\), write
\[
 U_e=\begin{pmatrix}
  \sqrt{1-u_e}e^{i\phi_e}&\sqrt{u_e}e^{i\psi_e}\\
 -\sqrt{u_e}e^{-i\psi_e}&\sqrt{1-u_e}e^{-i\phi_e}
 \end{pmatrix}.
\]
The Haar phases are independent uniform; \(u_e=|U_{12}|^2\) is uniform before the angular tilt, and the longitudinal adjoint entry is \(1-2u_e\). Thus under the reference \(u_e\) is independent between links with truncated exponential density of mean parameter \(\tau_e=1/(r_xr_y)\) before truncation. For fixed \(\mathbf u\), integrate the *full* magnetic weight \(e^{-zW(U)}\) over all the phases; call its value \(F_z(\mathbf u)\). It is bounded above and below by positive constants at a fixed torus. It is smooth near \(\mathbf0\): expand the exponential of the polynomial plaquette action in the complex variables and their conjugates, along with the convergent factors \(\sqrt{1-u_e}\). The \(\psi_e\) integrals pick terms with equal powers of the two conjugate off-diagonal entries on each link. The remaining power of each \(u_e\) is an integer. The real analytic series obtained on a neighborhood of zero converges on a smaller common polydisc by absolute convergence of the original finite-dimensional analytic series. The \(\phi_e\) integration preserves it. This uses the interacting, all-plaquette magnetic weight at fixed \(z\); no positivity of signed terms and no expansion in \(z\).

Let \(M_z(\mathbf r)=E_{\boldsymbol\tau}F_z(\mathbf u)\). When all radii being tested are comparable to \(R\), with \(R\to\infty\), the first and second derivatives of \(M_z\) in the \(\tau_e\) are bounded. To check it, smoothly extend \(F_z\) from a small cube about zero, change variables \(u_e=\tau_e X_e\) where \(X_e\) has unit mean exponential law, and differentiate the extended integral. End effects of truncating at one, and the difference from the smooth extension outside a smaller cube, are bounded by a polynomial in \(R\) times \(e^{-cR^2}\), also after the stated derivatives. Differentiate the bounded original integrand through its exponential density for that tail estimate; no derivative of \(\sqrt{1-u}\) at one is needed. The lower bound on \(M_z\) gives the same first/second derivative budgets for \(\log M_z\). Constants are allowed to depend on the fixed torus and \(z\); no thermodynamic inference uses them.

Vary the central radius \(r\) and the six incident neighbor radii \(s_i\) while fixing all other radii. At coherent or comparable exterior \(O(R)\), on the central range \(r\in[Rc,RC]\) for fixed valid \(c,C>0\), chain differentiation gives
\[
 |\partial_r\log M_z|+|\partial_{s_i}\log M_z|\le K R^{-3},
 \qquad|\partial_r\partial_{s_i}\log M_z|\le K R^{-4}.
\]
Indeed each relevant \(\tau=1/(r_x r_y)\) has derivative \(O(R^{-3})\) and mixed second derivative \(O(R^{-4})\). The exact one-site radial density is therefore
\[
 q_{\mathbf s}(r)\propto r^{-4}\exp[-(r-\bar s)^2/(2v)]\,
       \prod_{i=1}^6 (1-e^{-r s_i})\,M_z(r,\mathbf s),\qquad
 \bar s=\tfrac16\sum_i s_i,\quad v=\tfrac13 .
\]
This is the exact \(r^2\prod J(r,s_i)\) radial factor from the periodic limit times the fully integrated magnetic multiplier; constants involving only neighbors are absorbed. At the apparent zero singularity, the product vanishes as \(r^6\). If \(\bar s\asymp R\), the below-central and above-central regions have Gaussian small cost after a polynomial bound, even when differentiated in \(s_i\). For the magnetic derivative on this exceptional region, differentiate the original bounded tilt rather than the expansion: the unnormalized linear angular score grows at most linearly in the involved radii; \(M_z\) is bounded below at the fixed torus. Thus relative leading polynomial expansions for the local means do not discard a diverging rare contribution.

## 2. Coherent amplification and unequal-neighbor amplification

Take a smooth strictly increasing scale \(h\) with \(h'(r)=c r^{p-1}\) outside a compact interval, \(c>0,\ p\in\mathbf R\); near zero it may be modified in any bounded smooth increasing manner. \(p=0\) corresponds to a logarithm and \(p<0\) to a bounded scale. Let \(m_h(\mathbf s)=E_{\mathbf s}h(r)\) under the actual magnetic radial kernel above. Write the signed response sum, with all other exterior fixed,
\[
 \Gamma_h(\mathbf s)=\sum_{i=1}^6\frac{\partial_{s_i}m_h(\mathbf s)}{h'(s_i)} .
\]
The Wasserstein one-site influence coefficient for cost \(d_h(a,b)=|h(a)-h(b)|\) is bounded below by the absolute normalized derivative of this test: \(|E h-E'h|\le E|h(r)-h(r')|\) for every coupling. No monotonicity of the full magnetic distribution is needed. The usual state-independent sum of single-site influence suprema is therefore at least \(\Gamma_h\) at any admissible exterior. Compare [Külske–Opoku, mathematical locality framework](https://arxiv.org/abs/0711.3764) and [Dorlas–Savoie, Wasserstein uniqueness criterion](https://arxiv.org/abs/2305.19371) for the separate general objectives; this is a counterexample for the specific radial kernel, not an assertion about all contraction methods.

**Equal exterior.** Evaluate at \(s_i=R\) and all other exterior radii \(R\). Differentiate along all six neighbors together, leaving the other exterior fixed and \(h\) fixed. In the central variable \(u=r-R\) the weight relative to \(N(0,v)\) is \((1+u/R)^{-4}\) times a magnetic multiplier whose change from its value at \(u=0\) costs \(O(R^{-3}|u|)\) on the central range. Corrections from \(1-e^{-rR}\) are exponentially small there. Using normalized Gaussian moments gives
\[
 \operatorname{Var}u=v+4v^2/R^2+O(R^{-3}),\quad
 \operatorname{Cov}(u^2,u)=-8v^2/R+O(R^{-2}),\quad
 \operatorname{Cov}(u^3,u)=3v^2+O(R^{-1}).
\]
The score from the moving Gaussian center is \(u/v\); the magnetic score has oscillation \(O(R^{-4}|u|)\), and the true weighted exponential errors above contribute \(o(h'(R)/R^2)\). Taylor-expand the fixed test \(h(R+u)\) through order three; its fourth-order expectation remainder in this covariance is \(O(h'(R)/R^3)\) using the power law with Gaussian moments. Therefore
\[
 \Gamma_h(R,\ldots,R)
 =1+\frac{v}{R^2}\left[
 4-4\frac{R h''(R)}{h'(R)}+\frac{R^2h'''(R)}{2h'(R)}
 \right]+o(R^{-2})
 =1+\frac{(p-2)(p-9)}{6R^2}+o(R^{-2}).
\]
In particular it is greater than one for every \(p\le1\), including every bounded metric in this class. This is an actual one-step Jacobian obstruction, not just failure to infer mixing from an upper estimate.

**Unequal comparable exterior.** Now \(s_i=a_iR\) with any fixed positive, not all equal \(a_i\), and other radii \(R\). All images remain in the same strong angular expansion. The Gaussian score at one neighbor is \((r-\bar s)/(6v)\); the same central argument shows \(\partial_{s_i}m_h=\frac16 h'(\bar s)(1+O(R^{-2}))\). Consequently
\[
 \Gamma_h(a_1R,\ldots,a_6R)
 =\tfrac16\sum_i(\bar a/a_i)^{p-1}+O(R^{-2}).
\]
For \(p>1\), strict Jensen for the convex function \(a\mapsto a^{1-p}\) makes the limit greater than one. The ratios may be made arbitrarily close to equal before taking \(R\to\infty\); no singular boundary at zero is involved. Thus in particular the coherent improvement of power costs \(2<p<9\) is not a uniform fix. For \(0<p<1\), the unequal leading response instead contracts by concavity, distinguishing a genuine possible averaged route from a uniform assertion. The ordinary/moderate-radius averaged response and the weights relevant to the complete stress have not been paid.

**Relevant bounded mark.** The bounded radial part \(R_p\) of the [genuine magnetic plaquette response](2026-12-14-wilson-periodic-center-neutral.md) has single-variable section proportional to \(F_{R_0}(r)=\mathcal L(R_0r/2)^2\), with \(\mathcal L(t)=\coth t-1/t\) and the other three plaquette radii fixed at \(R_0\). Freeze this test while differentiating the kernel's six inputs at \(R=R_0\). It has \(R F''_R(R)/F'_R(R)=-2+O(R^{-2})\) and \(R^2F'''_R(R)/F'_R(R)=6+O(R^{-2})\), from the exact large-\(t\) Langevin expansion. Therefore its response relative to its own slope is \(1+5/R^2+o(R^{-2})\). This is not the derivative of the whole plaquette observable when its other evaluation coordinates are changed too. It proves that the actual one-variable source section does not defeat coherent amplification merely by being bounded.

## 3. Scope, independent controls, and pivot

The [previous determinant-link odds theorem](2026-12-14-wilson-retained-link-odds.md) treated arbitrary *distant* exterior replacements across one actual retained collar. The current work falsifies a direct uniform nearest-neighbor extension in a broad fixed scalar metric family for the actual magnetic **radial** specification. It does not exclude conditional metrics depending on local neighbors, bad-field charges followed by an annealed path argument, block transport, or genuine signed source cancellation. It is fixed torus/coherent test-field asymptotics, not an averaged lower bound at physical separation. High-field configurations really are rare; their worst-case Jacobian must not be identified with their true contribution to the stress trace. The source section calculation preserves the physical warning: its absolute increment is tiny but the ratio is above one.

A harmonic Gaussian with quadratic action has the leading coherent coefficient one and lacks the radial \(R^{-4}\) and compact two-angle correction; the effect here is non-Gaussian, not yet mass generation. Massless transverse Maxwell, logarithmically soft spectra, hidden states, neutral ordered mixtures, coherent curvature and rare relative amplification remain negative controls; neither this counterexample nor the old finite-range link odds can establish the inverse-5/2 moment. Compare the previously verified fixed-volume covariance and retained-link conditional estimates; do not turn this failure into a claim of a gapless interacting theory.

The [internal fixture](verify-wilson-radial-cost-obstruction-2026-12-14.mjs) checks 36 homogeneous Gaussian-times-exact-radius integrals, 16 unequal-neighbor row sums, three actual bounded-mark sections and six independently integrated, nonzero-\(z\) single-plaquette SU(2) phase corrections. These corroborate the coefficient and phase mechanism; they do not numerically certify the full magnetic torus. The analytic two-phase balance and actual \(M_z\) derivative bounds are the full fixed-torus step.

**Decisive next investigation:** abandon deterministic single-power metrics. Use a source-weighted multiblock or annealed argument that charges actual coherent-path probability while proving contraction at retained moderate radii, or change to an actual calibrated stress cancellation. Keep the original period, positive physical weight and unknown covariance visible. No change to manuscript readiness.
