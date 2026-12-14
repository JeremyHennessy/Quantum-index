# Paper I: a quantitative bandwidth gate for marks that follow the edited Wilson path

December 14, 2026 UTC · Track B1 · exact base 06826f4ec0b6186bdc6c48c9f29caeda9df6b2ad. Internal additive proof and adversarial boundary, not a full-paper referee or priority statement. The original-period signed path theorem and distinct site/midpoint results are unchanged.

**Result.** Paper I's original-path saturation also holds for a distinct class of marks that really **depend on the cut rotations**: finite matrix-coefficient bandwidth of order the native \(\sqrt{\beta}\) per hit suffices, without a factor counting source support. The exact resolved envelope has a bandwidth-shifted Gaussian-to-factorial tail. On the other hand, holomorphy and a uniform real-axis bound alone are not enough: explicitly bounded trigonometric-polynomial lifts produce a logarithmically growing failure in an actual finite Wilson circle path at fixed coupling. The proof isolates the classical Bernstein and contour steps from the genuinely necessary original-period witness normalization.

## 1. Exact class and prospective theorem

Let \(G\), \(d\), \(U\), the list of edited rotation variables \(h=(h_j)\), the original partition \(Z\), the actual bounded-incidence density \(W(U;h)\), and the genuine singly exposed witness geometry be those of [Paper I, theorem II](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md). Do not change the period, Haar, or original action. For the conditional estimate allow heterogeneous nonnegative couplings in the face words and use \(b_j=\max(1,\sum_{p\ni j}\beta_p)\). The existing path normalization is separate from the conditional estimate.

A measurable mark \(F(U;h)\) is admitted here if, at each fixed original \(U\), its Peter–Weyl expansion in the rotation variables is finite and uses only \(\sqrt{c_{\pi_j}}\le L_j\) in coordinate \(j\), where \(L_j\ge0\) are deterministic. The Fourier matrix may be arbitrary, nonfactorized and noncentral. Assume \(\sup_{h\in G^J}|F(U;h)|\le M(U)\) with \(M\) a nonnegative envelope of the **original** field only. At \(L_j=0\) that coordinate is actually independent, since the compact group is connected. Arbitrary lifted marks are not admitted.

For any irrep tuple with \(r_j=\sqrt{c_{\pi_j}}\), its \(F W\) Fourier matrix \(A_{\boldsymbol\pi}(U)\) satisfies
\[
 \|A_{\boldsymbol\pi}(U)\|_{\rm op}
 \le C^{|J|} M(U)\int W(U;h)\,dh\;
  \exp\!\left[-c\sum_j\phi_{b_j}\big((r_j-\sqrt d L_j)_+\big)\right],
 \quad \phi_b(x)=x\log(1+x/b).                                    \tag{1}
\]
There is no multiplicity of the Fourier support of \(F\) on the right. Summing actual central finite masks of weight \(D_j=\sum_{\pi\in\text{mask}}(\dim\pi)^2\), at homogeneous coupling \(b_j\lesssim\beta\), charges at most
\[
  C^{|J|}\frac{\int M(U) W(U;h)\,dh\,dU}{Z}
       \prod_j \min\{D_j,(\sqrt\beta+L_j+1)^d\}.                  \tag{2}
\]
For an independently declared tail \(r_j>R_j\) use instead the per-hit factor
\((\sqrt\beta+L_j+1)^d \exp[-c'\phi_\beta((R_j-\sqrt d L_j)_+)]\).
These are absolute bounds for the original-path central coefficient sum, not for the pointwise absolute integral of each signed character kernel. The literal cutoff may use conjugate or real central kernels with the same dimension cost.

For constant \(M\), the existing **original** partition witness debit pays \(C^m(H/\beta)^{dm/2}M\) for the fraction in (2), and in fundamental SU(2) the [affected-face positive normalization](PAPER-I-SU2-TRANSFER-NORMALIZATION-2026-12-13.md#2-an-arbitrary-batch-of-weakened-plaquettes-with-the-full-original-gauss-trace) removes \(H\). Hence when each \(L_j\le A\sqrt\beta\) at fixed \(A\), saturation and the \(D_j\beta^{-d/2}\) small-mask factor both survive, with a controlled \(C_A^m\) change in constants. In fundamental SU(2) one can instead take \(M(U)=M_0\exp(\sum_p\theta_p A_p^0(U))\) with the [weighted original-action witness budget](PAPER-I-ORIGINAL-ACTION-MARKS-2026-12-14.md), obtaining the same result times \(M_0 e^{C\sum\theta_p}\). No weighted Fourier manipulation reevaluates those original envelope actions on the edited geometry.

## 2. Why bounded bandwidth is enough

Fix actual real \(U\) and all rotation coordinates but one. On a line \(h_j e^{zX_j}\) for \(\|X_j\|=1\), a matrix coefficient of highest Casimir radius \(r\) has the form of a finite exponential sum with real frequencies in \([-r,r]\): \(\|i\,d\pi(X_j)\|\le r\) by the Casimir sum of squares. The same frequency bound \(L_j\) holds by addition for the mark even when the other coordinates were already complex translated. If a finite exponential sum \(f(x)\) of type \(L\) is bounded by \(M_1\) on the real line, \(e^{iLz} f(z)\) is bounded in the closed upper half-plane (finite sum of non-growing exponentials). Its boundary modulus is at most \(M_1\); applying the bounded half-plane maximum principle gives \(|f(x+it)|\le M_1e^{Lt}\) for \(t\ge0\). For example apply the subharmonic estimate in upper half-discs and use that the harmonic measure of the remote arc tends to zero. The analogous lower bound in the lower half-plane follows with the opposite sign. Iterate this estimate one actual coordinate at a time, holding the others at their specified real or translated values. This gives the joint, multiplicity-free growth bound
\[
 |F(U;h_je^{it_jX_j})|\le M(U)\exp(\sum_j L_j t_j).
\]
This is the classical Bernstein exponential-type bound in a group representation restriction, not a new complex-analysis principle.

For \(W\) independently use the [local Wilson analytic shift](PAPER-I-ANALYTIC-SHIFT-AND-ATTRIBUTION-2026-12-13.md#1-pointwise-relative-growth-on-the-actual-fibers). Continue the sum of the trace of each actual matrix word and its inverse, not the operation \(\operatorname{Re}\). Each real Wilson face is real along a real shift; only even Taylor terms contribute to a possible imaginary-displacement growth of its real part. Expand all factors, including their actual inverse order, and sum the bounded incidence before Jensen. Thus \(|W(U;h(i))|\le W(U;h)\exp(C\sum_j b_j(\cosh(c_0t_j)-1))\), including all shared faces, with no conditional independence assumption. At fixed original \(U\), Haar invariance for real shifts and entire continuation of the integrated product give the usual conjugated left factor \(\otimes_j e^{t_j i d\pi_j(X_j)}\) for the inverse matrix of a **right** shift. Average independent unit directions. Its Schur scalar has normalized trace at least \(\cosh(t_j r_j/\sqrt d)\) using the symmetric direction law and the Casimir's spherical second moment. Optimize each shift to pay \((r_j/\sqrt d-L_j)_+\); equivalently the conjugate \(\int_0^x \operatorname{arsinh} y\,dy\asymp x\log(1+x)\) gives (1). When \(r_j/\sqrt d\le L_j\), no shift is needed. Nothing here bounds a ratio with a cancelling signed denominator.

For summation, split the compact Weyl count at \(2\sqrt d L_j+2\sqrt{b_j}\). Above it the shifted radius controls an ordinary positive multiple of the radius; below it the rank sum is at most \(C(1+L_j+\sqrt{b_j})^d\). The upper part obeys the usual Gaussian-to-factorial summation; reserving half the exponent proves the stated tail. Alternatively real-axis boundedness alone charges \(D_j\) for a finite mask. This gives (2) and shows why positivity and the **physical** original partition calculation remain a separate dependency. In particular the exact positive repeated-transfer upper is not an order on arbitrary heterogeneous signed words.

A bounded polynomial of actual edited plaquette traces is a concrete lift: each original occurrence of \(h_j\) or its inverse supplies a bounded number of copies of the Wilson representation or dual under tensor products. A coefficient degree \(n_p\) in a face supplies at most \(C_\rho n_p\) times the actual multiplicity of that hit in that face to \(L_j\), by the norm triangle for tensor generators. Consequently bounded fixed-stencil edited probes with controlled maximum per-hit multiplicity satisfy the saturation condition, even if many distinct faces are measured. This is not permission to insert arbitrary unbounded PDE stress normalizations, to ignore source envelope costs, or to identify an edited site operator with the old unedited path.

## 3. An actual smooth lifted countertest at increasing bandwidth

For one allowed \(U(1)\) hit at fixed finite Wilson geometry and coupling, let \(w(\theta)=Z^{-1}\int W(U;e^{i\theta})\,dU\) be its actual smooth positive marginal in the rotation variable. It satisfies \(w(0)=1\). Let \(D_r(\theta)=\sum_{|j|\le r}e^{ij\theta}\), the actual central circle kernel, and use the smooth, real lifted mark
\[
 F_r(\theta)=\sin(r\theta)\sum_{j=1}^{r}\frac{\sin(j\theta)}{j}.
\]
It has Fourier bandwidth \(2r\) and bounded real-axis sup independently of \(r\): on \(0<|\theta|\le\pi\), sum trivially up to \(1/|\theta|\) using \(|\sin j\theta|\le j|\theta|\), then use partial sine-sum bounds and summation by parts for the remaining decreasing \(1/j\) terms. Periodicity handles other \(\theta\).

By the cosine product identity, the normalized marked integral is
\[
 \int F_r D_r w\,\frac{d\theta}{2\pi}
    =\tfrac12 \sum_{j=1}^r
      \frac{G_r(r-j)-G_r(r+j)}j,\qquad G_r(k)=\int D_r \cos(k\theta) w\,\frac{d\theta}{2\pi}.
\]
The two translated Fourier windows for \(G_r(r-j)\) both contain all modes \(|n|\le j\), so this differs from \(w(0)\) by at most the absolute Fourier tail past \(j\). The windows for \(G_r(r+j)\) use only \(|n|\ge j\); its absolute value is at most that Fourier tail. Since \(w\) is smooth, \(\sum_{j\ge1}j^{-1}\sum_{|n|\ge j}|\widehat w(n)|<\infty\). Therefore the actual integral equals \(\frac12 w(0)\sum_{j\le r}j^{-1}+O_w(1)\). In the flat reference it is \(\frac12\sum j^{-1}\) exactly. No discontinuous sign mark is needed: even holomorphic real-bounded lifts fail saturation without a quantitative growth or bandwidth guard. This does not make the \(\sqrt\beta\) sufficient threshold necessary in every regime, nor calculate the optimal lifted bound for SU(2).

## 4. Referee and attribution decision

[Lassalle, Propositions 2 and 4 and proof of Theorem 1](https://www.numdam.org/article/AIF_1978__28_1_115_0.pdf#page=13) already contains the group translate/averaged character mechanism. The half-plane Bernstein step is classical; neither is proposed as original. The specific refinement is to keep the actual Wilson shared-face and unmarked witness costs while allowing genuine finite-band lifted source dependence, then locate a precise smooth counterexample outside the gate. It is an optional Schrödinger/transfer path section, not a substitute for the already separate full-paper marked \(PJP\) and site-midpoint referee. [Independent arithmetic](verify-paper-i-twist-bandwidth-2026-12-14.mjs) checked nine exact harmonic fixtures, 45 normalized smooth circle lifts across five couplings, and 60 shared-face convolution-shift controls. Proofs, not samples, establish the group and witness statements. Readiness B; no external priority, spectral gap, publication or physical renormalized source claim.
