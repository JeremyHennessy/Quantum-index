# Paper I: joint high partial-Casimir suppression for general compact Wilson groups

December 12, 2026 UTC · Track B, Paper I · exact base 9eb7c187a88cc48087c3c3ccd62d097f24191011 · additive internal proof only.

**Result.** The previous same-period joint high-color bound for ordinary SU(2) links extends to **proper partial-color cuts** for any connected compact matrix group with a fixed faithful Wilson representation. Marked stars may be adjacent and share links at opposite ends. The normalized high-tail factor is at most \(C\exp[-cJ\log(1+J/\beta)]\) per cut hit, using the actual compact-group Casimir threshold J. Both endpoints of the original nonnegative reflected word are covered simultaneously; the analogous once-inserted marginal has a product bound without a repetition power. No group-specific Bessel formula, positive kinetic square-root density, volume-dependent pressure, or distributional independence is used. This is a high-window retention theorem, **not** a general compact-group low-window upper bound or a physical energy hypothesis.

## 1. Scope and exact comparison

Take the finite nonaliasing compact Wilson regulator from the [Paper I proof packet](PAPER-I-SHARP-WILSON-SEAMS-2026-12-11.md). G has dimension \(d\ge1\), fixed bi-invariant metric and faithful fixed unitary representation \(\rho\) of dimension m. The normalized real trace on real group arguments is \(w(g)=m^{-1}\operatorname{Re}\operatorname{Tr}\rho(g)\), with entire word continuation via \((\operatorname{Tr}\rho(g)+\operatorname{Tr}\rho(g)^{-1})/(2m)\). Put \(K\) for the original normalized full kinetic convolution. Before Gauss projection it is the product of its positive central one-link convolutions at the actual coupling \(\beta>0\); after projection it remains positive by the faithful character exponential series. We use the actual full Gauss space.

Let \(L_F=K^{1/2}C_F K^{1/2}\) be the genuine r-step marked half-kernel in period \(N=2rk\), with bounded nonnegative gauge-invariant **site** source F unchanged under both bounding temporal twists, and use its actual adjoint on the reflected half. Assume \(Z=\|L_F\|_{2k}^{2k}>0\). Within each endpoint a, choose finitely many distinct vertices, with one nonempty proper partial incident-link set \(S_i\) at each. The ordinary multiplication/rotation actions at opposite ends of the same link commute; do not allow several overlapping arbitrary cuts at the same vertex. Let \(q_i=|S_i|\), \(Q_i=\mathbf1_{\{\sqrt{\mathcal C_i}\ge J_i\}}\), \(J_i>0\), and \(Q_a\) the product of these high projections on endpoint a. Write \(L_\rho=\max_{\|X\|=1}\|\rho_*(X)\|>0\). For
\[
 \tau_{\beta,q}(J)=\inf_{t\ge0}
   \frac{\exp[q\beta(\cosh(2L_\rho t)-1)]}{\cosh(tJ/\sqrt d)}
\]
the explicit claims are
\[
 \frac{\|Q_1 L_F Q_2\|_{2k}^{2k}}{Z}
 \le \Big[\prod_i \tau_{\beta,q_i}(J_i)\Big]^k,\qquad
 \frac{\operatorname{Tr}(Q_1 (L_F L_F^*)^k)}{Z}
 \le\prod_{i\in1}\tau_{\beta,q_i}(J_i).
 \tag{1}
\]
Use \(L_F^*L_F\) at the other boundary. Empty lists cost one. There is also the once-inserted homogeneous unweighted single-seam version at every integer original period \(N\ge1\), with \(X=K^{1/2}M^2K^{1/2}\) and trace \(X^N\); cooling at a fixed finite regulator yields the same midpoint vacuum bound. The marginal in (1) has one insertion and is not charged k times. The first ratio is a reflected hard word, not a joint probability interpretation across arbitrary thermal times.

## 2. A central exponential filter sees every high partial Casimir

For the partial diagonal action on one stated vertex, let \(X_\mu\) be an orthonormal Lie-algebra basis and \(D_{X_\mu}\) its selfadjoint infinitesimal generators in the convention \(U(\exp sX)=e^{isD_X}\). Average \(\cosh(t D_{X_\mu})\) over the d basis vectors and independently over conjugation by G. On each partial irreducible \(\sigma\) the result is the positive scalar
\[
 G_{i,t}(\sigma)=\frac{1}{d\,\dim\sigma}\sum_\mu
             \operatorname{Tr}_\sigma\cosh(tD_{X_\mu}^\sigma)
 \ \ge\ \cosh(t\sqrt{c_\sigma/d}) .
\]
Indeed the Casimir identity is \(\sum_\mu (D_{X_\mu}^\sigma)^2=c_\sigma I\). Regarding the squared generator eigenvalues as a finite array, the mean is \(c_\sigma/d\); Jensen applies since \(v\mapsto\cosh(t\sqrt v)=\sum_{n\ge0}t^{2n}v^n/(2n)!\) is convex on \(v\ge0\). This pays the high label without a highest-weight multiplicity or a spurious factor \(\dim\sigma\). It also covers all torus factors and does not use a choice of a dominant Weyl chamber. The compact averaging makes each partial filter central and hence gauge equivariant: the full gauge transformation at a marked vertex conjugates the cut action, while neighboring rotations commute. Distinct-vertex filters and the bi-invariant K commute with each other. The filter itself is unbounded; only its product with the actual K below is used as a bounded operator.

## 3. The actual shared face costs two rotations without a sign simplification

Temporarily use real twist parameters at each marked star to write its literal rotation of the K kernel. For a fixed one-link face, there is at most one insertion from each endpoint. Keep all factors of the compact face word in their original order, including the end variable from the other slice; choose either orientation. For fixed directions the corresponding matrix product continued to imaginary parameters \(t_e,s_e\ge0\) has total exponential norm budget \(L_\rho(t_e+s_e)\). If an end is unmarked its parameter is zero. The continued normalized real-trace function equals its original real value plus Taylor terms. All Taylor coefficients of the real-parameter trace-plus-inverse function are real because it is real on real parameters; taking the real part at an imaginary vector keeps only even total degrees. Submultiplicativity and the fixed initial unitary factors bound the summed absolute coefficient in degree n by \((L_\rho(t_e+s_e))^n/n!\), also for the inverse word in reverse order. Hence
\[
 |\operatorname{Re}w_{\rm complex}-w_{\rm original}|
 \le\cosh(L_\rho(t_e+s_e))-1
 \le\tfrac12\{\cosh(2L_\rho t_e)-1+\cosh(2L_\rho s_e)-1\}.
 \tag{2}
\]
The second inequality is convexity, not commutation of the two rotated matrices. Signs from orientation and independent even averaging do not change the bound. Because each mark touches \(q_i\) ordinary temporal faces, the total cost at this occurrence is no more than \(\sum_i q_i\beta(\cosh(2L_\rho t_i)-1)\). This intentionally allows an extra factor of two in the accounting relative to (2). Ordinary sites and actual F are unchanged. There is no new source admission and no box pressure estimate.

For each endpoint form the raw modified kernel \(K'_a=(\prod_{i\in a}G_{i,t_i})K\). Construct it concretely as the finite-basis, Haar-conjugacy, two-sign average of the complex shifted **whole** original kernels. The correspondence with its spectral filter follows first on each finite Peter–Weyl space: for real shifts the matrix entries are transformed by the actual unitary cut actions, and entrywise analytic continuation holds since fixed word exponentials are entire functions with compact real integration. Then the continuous bounded kernel extends the positive spectral form on the dense finite-representation subspace. Gauge averaging commutes with the real and continued *central averaged* operator, and projection preserves positivity; the absolute kernel bound also survives the positive gauge average. We never assign a positive position-space kernel to any particular \(K^{1/2}\), \(G^{1/2}\), or a pointwise complex shift.

On the high space from (1), the simultaneous filter is bounded below by \(\prod_i\cosh(t_iJ_i/\sqrt d)\). Therefore the bounded spectral ratios give \(Q_a K^{1/2}=D_a(K'_a)^{1/2}\) with \(\|D_a\|^2\le\prod_{i\in a}\cosh(t_iJ_i/\sqrt d)^{-1}\). Use the ideal property for \(L'_F=(K'_1)^{1/2}C_F(K'_2)^{1/2}\). The modified full kernels are Hilbert–Schmidt on compact configuration space, so \(L'_F\in S_2\) (use \(S_4\), bounded \(C_F\), \(S_4\)); all the even traces used here exist. On unfolding \(\|L'_F\|_{2k}^{2k}\), the square roots join into k full factors of each endpoint type. Bound the modulus by (2) pointwise, then integrate the original **unchanged nonnegative** marked path. Combining the auxiliary norm bound, contraction and independent infima over t proves the first part of (1), including r=1. For the once-inserted marginal use the positive environment \(Y=D^{1/2}(D^{1/2}K D^{1/2})^{k-1} D^{1/2}\) for \(X=K^{1/2}D K^{1/2}\). The trace is \(\operatorname{Tr}(K^{1/2}Q_1K^{1/2}Y)\); its comparison hardens **one** full K and uses \(Y\ge0\). This is precisely the independent marginal mechanism, not an inference from raising a one-cut probability to the kth power.

## 4. Price, retention and closest prior comparison

At \(u=2L_\rho t\) put \(J'=J/(2L_\rho\sqrt d)\), \(b=q\beta\). Using \(\cosh x\ge e^x/2\) and choosing \(u=\operatorname{asinh}(J'/b)\) shows \(\tau\le2\exp[-b I(J'/b)]\) where \(I(r)=r\operatorname{asinh}r-\sqrt{1+r^2}+1=\int_0^r\operatorname{asinh}s\,ds\). The last integral is at least \((r/2)\log(1+r/2)\ge(r/4)\log(1+r)\). Thus for bounded valence \(\tau\le\min(1,2 e^{-cJ\log(1+J/\beta)})\) with constants depending only on the fixed group, metric, representation and valence. This is a uniform crossover bound, not the sharp finite-\(\beta\) optimized SU(2) factor of [the earlier joint ordinary-link theorem](PAPER-I-JOINT-HIGH-COLOR-2026-12-12.md). In a single positive marginal, a union across the complementary large-window failures and the [existing two-sided Schatten loss algebra](PAPER-I-REFLECTED-WILSON-HIGH-CUTOFF-2026-12-12.md#3-joint-endpoint-contraction-without-a-high-power-loss) give a direct whole-word retention estimate; there is no need to reduce the high partial color to high individual link labels first.

Analytic imaginary shifts and cosh prices are standard, e.g. [a McBryan–Spencer style proof, Eqs. (13)–(14)](https://arxiv.org/pdf/cond-mat/9708126#page=5), which bounds an angular two-point function, not a central partial Casimir filter in the actual reflected gauge period. [Draper–Gupta §3.2 (45)–(48)](https://arxiv.org/html/2610.23681v1#S3.SS2) gives genuine Wilson projector measurements on a doubled **spatial-site** seam, not these kinetic Casimir upper bounds. [Tong et al., Theorems 5 and 12](https://preskill.caltech.edu/pubs/preskill-2022-provably-accurate.pdf#page=24) give real-time leakage or isolated Hamiltonian eigenstate tails under different assumptions, not this unchanged marked quotient. The checked product bound extends the internal theorem; closest external priority remains unresolved and readiness B. Exactly as before, a signed F invalidates the unchanged nonnegative comparison; arbitrary nonreflected words or overlapping noncommuting subsets at one vertex were not promoted. High-color exclusion alone does not remove the neutral low-spectrum sector, imply any connected decay, or solve the mass gap.

[Checks](verify-paper-i-compact-joint-high-casimir-2026-12-12.mjs) independently exercise 960 two-rotation noncommuting compact words in dimensions 2–4 and their shared-face price, 237 Jensen tests in SU(2) and symmetric SU(3) modules, and 133 Legendre-rate cases. These are finite algebra checks, not an external referee decision.
