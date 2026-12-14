# Paper I: weighted original-geometry action marks through edited SU(2) faces

December 14, 2026 UTC · Track B1 · exact reviewed base 19971add8e61c71de84daf09f26deac695f603e7. Additive theorem and internal dependency review; no external referee or priority claim.

## Original-period theorem

Use the nonaliasing periodic fundamental SU(2) Wilson path with isotropic coupling \(\beta\ge1\), true full Gauss closure, and the exposed-witness geometry of [Paper I, Theorems I and II](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md). Denote its unedited partition by \(Z\), the actual hit list by \(J\), \(m=|J|\), original fields by \(U\), and actual cut rotations by \(h\). Write \(\ell(g)=\sqrt{1-\frac12\operatorname{tr}(g)}=\|1-g\|_{\rm HS}/2\). Use one separated per-step exposed witness per hit, face-disjoint within the strip, and a spatial face shared by adjacent strips can be counted twice. Set
\[
 A_p^0(U)=\beta\ell(P_p(U;1))^2,\quad A_p^h(U)=\beta\ell(P_p(U;h))^2,\quad
 W(U;h)=\exp(-\textstyle\sum_p A_p^h(U)).
\]
Constant Haar normalizations are the same as in \(Z\). The mark is measured on the original path, **not** on the plaquette geometry edited by \(h\). Choose any distinct marked faces and \(0\le\theta_p\le\theta_*\), with \(\theta_p=0\) on the others. The constant \(\theta_*>0\) depends only on the incidence and witness constants, not \(\beta,N\), volume, or the count of marked faces. Suppose the measurable complex mark obeys
\[
 |F(U)|\le M\exp(\textstyle\sum_p\theta_p A_p^0(U)).
\]
For each hit choose a central finite submask of dimension sum \(D_j=\sum_\pi(\dim\pi)^2\), or a full central tail of Casimir radius \(r_j\). Put \(b_j=\min(1,D_j\beta^{-3/2})\) for a finite mask and \(b_j=\exp[-c\,r_j\log(1+r_j/\beta)]\) for a tail. Let \(k_j\) be its actual central kernel, with tails understood by absolute Fourier summation. Then
\[
 \left|\frac1Z\int F(U)W(U;h)\prod_{j\in J}k_j(h_j)\,dU\,dh\right|
 \le M\,C^{m}\exp(C\textstyle\sum_p\theta_p)\prod_{j\in J}b_j.       \tag{1}
\]
The same bound holds for the absolute sum of the integrated individual tuple contributions in these masks. No marked or altered denominator, clock, source reevaluation, or finite-size pressure factor is used. For \(m=0\) (1) is an unedited action-moment bound.

For a polynomial of degree \(k_p\) in any chosen action with a coefficient bound, use \(x^{k}\le k!\theta^{-k}e^{\theta x}\), taking each distinct face's total multiplicity before applying the inequality. This controls fixed products and signed differences even across a modified face, without paying a \(\beta\)-dependent supremum. It also controls polynomial and exponential moments of arbitrarily supported signed sums of original actions with \(\sum_p|w_p|\le K\): for \(|t|K\le\theta_*\) choose \(\theta_p=|t w_p|\), so the price is \(e^{C|t|K}\), independent of support size. For \(F\) additionally supported on \(\sum_p w_p A_p^0\ge R\) with \(w_p\ge0,\sum w_p\le K\), reserve an extra tilt \(t w_p\) in the same budget and multiply (1) by \(e^{-t R}\). This is an absolute Fourier/path estimate on rare large marks, not a relative probability under a signed kernel.

## Proof: two marks cannot be identified

For each face the bi-invariant chord and product telescoping give
\[
 \ell(P_p(U;1))\le \ell(P_p(U;h))+\sum_{a\in\mathrm{occ}(p)}\ell(h_{j(a)}).
\]
This holds for inverse and noncommuting factors in their given order. With at most \(L\) occurrences per face and at most \(D\) per hit across all faces (count occurrences, not only distinct faces), Cauchy yields
\[
 \sum_p\theta_p A_p^0
 \le 2\sum_p\theta_p A_p^h+2LD\,\theta_*\beta\sum_j\ell(h_j)^2 .       \tag{2}
\]
It is false without the second term: take an original holonomy \(-1\) and one central edit \(-1\). The edited action vanishes while the original action is \(2\beta\). This is why the [edited-action derivative theorem](PAPER-I-THERMAL-MARKED-ORIGINAL-PERIOD-2026-12-13.md) cannot simply be cited in place of (2).

In every singly exposed compact cube the summed action of its two unedited spatial and four actual temporal faces is at least \(c_w\beta\ell(h_j)^2\). For a direct check, gauge the four time-like links of a single cube to identity. Compare the two four-link boundary products by telescoping pairwise differences, with the exposed rotation included on exactly one temporal comparison but absent from the original spatial products. Six terms bound the chord of that rotation; ordinary Cauchy gives \(c_w=1/6\) in the present chord convention. Summing with witness multiplicities \(\nu_p\le2\) gives the simultaneous witness inequality, with no independence of the cubes. Choose a fixed \(\delta>0\) with \(2\delta<1/12\) and \(\theta_*\) sufficiently small that \(2LD\theta_*\le\delta c_w/2\) and \(2\delta+2\theta_*<1/6\). If there are no hits the second term of (2) is absent. The original weighted joint mass is bounded pointwise by
\[
 e^{\sum_p\theta_p A_p^0} W(U;h)
 \le e^{-\delta c_w\beta\sum_j\ell(h_j)^2/2}\,
     \exp[-\textstyle\sum_p(1-\delta\nu_p-2\theta_p)A_p^h(U)] .         \tag{3}
\]
The total face weakening in (3) is \(O(m+\sum\theta_p)\). The rotation cost still survives. In particular a source face can be one of the witness faces; it is charged twice for the two distinct purposes but not counted twice in its original observable.

## Fixed-period normalization with genuinely unequal end factors

The source action weakening may be different on the two end slices of one step. It may not be inserted using the earlier symmetric factorization verbatim. Divide the weakening of each spatial face equally between the half-actions of its two adjacent steps. Temporal faces belong to their original step. With \(K_t'\) the positive tensor product of temporal convolutions and \(M'_{t,L/R}\) its respective weakened spatial half-action multipliers, put \(R_{t,X}=K_t'^{1/2}M'_{t,X}\). Exact physical integration of the unmarked weakened twisted path gives the trace of the \(N\) operators
\[
 R_{t,L}^{*}\,\Pi U_t(h)\Pi\,R_{t,R}
\]
on the same physical space, where \(\Pi\) is full Gauss projection and \(U_t(h)\) a product of endpoint rotations. This is a factorization of the auxiliary **positive envelope** in (3) at fixed \(h\), not a factorization of the signed source or a claim of a pointwise-positive square-root kernel. Central link convolution commutes with both endpoint actions; the compressed middle has operator norm at most one.

For each \(X=L,R\), \(\|R_{t,X}\|_{2N}^{2N}\) is the positive unrotated partition formed by repeating the \(t,X\) half-factor at both ends, with \(K_t'\), through exactly \(N\) steps. No temperature changes. If \(a_{t,X}\) is the sum of relative spatial weakening of that copied slice plus the temporal weakening in step \(t\), the [affected-face SU(2) inequality](PAPER-I-SU2-TRANSFER-NORMALIZATION-2026-12-13.md#2-an-arbitrary-batch-of-weakened-plaquettes-with-the-full-original-gauss-trace) gives
\[
 \|R_{t,X}\|_{2N}^{2N}\le Z\exp(C N a_{t,X})
\]
because every individual relative weakening is below \(1/6\). The one-link step in this input is positive convolution order with coefficient \(\lambda_0(b')/\lambda_0(b)\), whose \((b/b')^{3/2}\) estimate follows directly from the monotone probability-Haar integral. The arbitrary-face extension uses stationary coordinate transfer choices and scalar Hölder under the **same** periodic reference. It compares *separate positive sandwiches*, not products by termwise order.

The original heterogeneous trace is bounded by the product of all \(2N\) Schatten norms, with the middle factors contracted, and \(\sum_{t,X}a_{t,X}\le2\sum_p(\delta\nu_p+2\theta_p)\). This controls the second factor of (3), integrated over \(U\) at any fixed \(h\), by \(Z\,C^m e^{C\sum\theta_p}\). One can instead put the full witness charge on the corresponding end of each witness step and split only the extra action-charge half coefficients; the same incidence accounting and stricter small constants suffice. Integrate the first factor of (3) against Haar. Near identity the squared chord is quadratic and smooth Haar gives \(C\beta^{-3/2}\); outside a fixed neighborhood the integral is exponentially small. Hence
\[
 Z^{-1}\int e^{\sum_p\theta_p A_p^0}W(U;h)\,dU\,dh
 \le C^m e^{C\sum_p\theta_p}\beta^{-3m/2}.                             \tag{4}
\]
The untwisted input covers the empty hit list too.

## Fourier debit and scientific boundary

For each fixed \(U\), the [shared-face conditional analytic estimate](PAPER-I-ANALYTIC-SHIFT-AND-ATTRIBUTION-2026-12-13.md#2-shift-the-inverse-matrix-in-the-right-order) applies to the *unweakened* \(W\), not the positive envelope. Its actual Wilson words permit the same bounded-incidence relative complex growth; right translation moves the inverse irrep matrix's exponential on the left. Averaging over metric Lie-algebra spheres gives the normalized-character gain \(\cosh(t\sqrt{c_\pi/3})\) by Schur and Casimir Jensen. Thus its conditional matrices cost \(\prod_j C\exp[-c\sqrt{c_\pi}\log(1+\sqrt{c_\pi}/\beta)]\) times \(\int W\,dh\), simultaneously even for shared faces. Sum characters with their two dimension factors via the compact elliptic count; each finite mask contributes at most \(C\min(D_j,\beta^{3/2})\), and each tail at most \(C\beta^{3/2}b_j\). The \(\beta^{3/2}\) cancels the corresponding witness cost at each hit in (4). The weight \(F(U)\) never enters a group derivative or complex shift. Taking absolute values before the exterior integral verifies (1), and this domination justifies the tail limit and identity inversion.

**Theorem-level attribution.** [Faria da Veiga–O’Carroll, §V (82)–(83), Theorem 4](https://arxiv.org/pdf/2205.07376#page=30) bounds the periodic generating function of locally scaled plaquette fields and corresponding moments by multireflection; that is a genuine prior result on local source bounds with no edit kernels. Here the measured action is \(\beta(1-\tfrac12\mathrm{tr}P_p(U;1))\) and the estimate simultaneously retains the finite-spacing original clock, original partition, shared-face edits and heterogeneous Casimir windows. The upper bound neither implies their generating-function theorem nor requires the same source. [Lassalle, Propositions 2 and 4 and Theorem 1's proof](https://www.numdam.org/article/AIF_1978__28_1_115_0.pdf#page=13) supplies the character/contour device; we do not claim it is new. [Draper–Gupta, (53c)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS3) gives the prior split-site projector measurement at the original period, not the present unchanged-geometry action mark at the edited kinetic cut. The [actual slot distinction](PAPER-I-ACTUAL-WILSON-SLOT-SIGN-2026-12-14.md) still holds and the present bound does not compute a split-site or midpoint occupation. The precise extension is the combined weighted witness and asymmetric-end normalization with genuine unchanged geometry, not a broad originality claim. Readiness B.

**Adverse controls.** A zero edited action with a large original action is retained by (2). The restriction to unchanged \(F(U)\) rules out the bounded but twist-dependent Dirichlet-sign counterexample. The geometric debit and local-moment method do not exploit a positive interacting infrared threshold; corresponding Abelian local budgets and Maxwell controls can coexist with massless propagation. A global covariance of exterior means, logarithmically improved gapless spectral weight, hidden light states and physically growing trace multipliers are not bounded by (1). No contact-subtracted physically normalized stress correlation, inverse-\(5/2\) moment, mass gap, per-period error relative to the marked expectation or scientific priority follows.

[Internal deterministic checks](verify-paper-i-original-action-marks-2026-12-14.mjs) independently exercise 2,048 genuine cube configurations, 4,096 one-/two-edit reverse chord inequalities, 2,048 simultaneous weighted debits, 540 asymmetric transfer-factor bounds and 120 complete heterogeneous matrix words. They support the algebra, not full-lattice constants or external review.
