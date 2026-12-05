# A genuine two-rung connector in one compact Wilson step

December 5, 2026 UTC. Base 2b17ece9ccd4e456f1420bd0434dfbe5e1cf3a81. Research only. Extends the [earlier-slice estimate](2026-12-05-wilson-transported-temporal-skew-soft-cut.md) to joint color marks whose connector uses a genuine later-slice path and both time rungs of the same step. This is not a continuum or spectral-weight bound.

## Exact original kernel

Use early links \(U\), late links \(V\), temporal links \(t_x\), and the pullback \(\widetilde V_{xy}=t_xV_{xy}t_y^{-1}\). Let \(e\) and \(f\) be distinct outward underlying links at \(x\) and \(y\), with \(G_e=U_e\widetilde V_e^{-1}\) and likewise for \(f\). For fixed earlier paths \(L:x\to z\), \(S:w\to y\) and fixed later path \(J:z\to w\), use the literal mark
\[
\beta\operatorname{Im}G_e\cdot
  \operatorname{Ad}\big(L(U)t_z J(V)t_w^{-1}S(U)\big)
  \operatorname{Im}G_f .
\]
Exactly \(t_z J(V)t_w^{-1}=J(\widetilde V)\) by telescoping, including reverse traversals. No averaging or replacement of \(J\) is allowed. This pullback uses the Haar variables of one step, not a gauge fixing all the way around the periodic trace. The step's spatial potentials are gauge invariant and unchanged.

Write \(\mathcal K=C\) for the product kinetic convolution. Expand the three adjoint matrices into entries and sum over all contracted indices. For each pair of mark indices \(a,b\), each summand of the exact marked kernel is
\[
M_F \,\beta^{-1} X_{e,a}X_{f,b} C\, M_H ,
\]
where \(F\) is the product of the indicated entries of \(\operatorname{Ad}L,\operatorname{Ad}S\) and \(H\) the indicated entry of \(\operatorname{Ad}J\). The two left-output derivatives hit the pure kinetic kernel only: \((X_{e,a}k_\beta)/k_\beta=-\beta\operatorname{Im}_aG_e\), and \(e\ne f\). Even if paths traverse \(e\) or \(f\), the multiplication order must be preserved. The result before Gauss averaging is the marked kernel in pullback variables, including its sign. The sum \(B\) of these terms, but not each term separately, is invariant under simultaneous ordinary gauge transformations. Applying the original Gauss Haar average gives \(M B\Pi M\). This extends the [standard marked transfer setup](https://arxiv.org/abs/2105.06019) by quantifying the error for this specific nonreducing deletion, not by claiming a new marked-transfer formalism.

## Weighted midpoint estimate

On algebraic finite local Peter–Weyl blocks set \(D=C^{-1/2}BC^{-1/2}\) and \(R=C^{1/2}\Pi M\). Because the complete contraction commutes with \(\Pi\), the exact normalized insertion is \(R^*D R/\Lambda\). The inverse half powers are not claimed to be globally bounded.

Take \(\ell=|L|+|J|+|S|\) fixed in lattice steps. Let \(W\) be the sum of the usual kinetic strengthening costs \(W_n=n(n+2)/(\beta+n+1)\) on the fixed union of mark and connector edges. The input type \(\mathbf n\) is first shifted by \(H\) to an intermediate type \(\mathbf m\), with total absolute shift at most \(2|J|\). The derivatives preserve \(\mathbf m\). Then \(F\) shifts to \(\mathbf n'\) by at most \(2(|L|+|S|)\). The relative scalar for each intermediate block is exactly \(c_{\mathbf m}/\sqrt{c_{\mathbf n}c_{\mathbf n'}}\), not the single-sided ratio from the earlier-slice proof. The Bessel ratio bound from that proof gives a factor at most \(C_\ell(1+W_{\mathbf m})^{1/2}\) per unit increase against a denominator; decreases cost at most one (the kinetic coefficients decrease in \(n\)). The three \(1+W\) weights are comparable by \(|W_{n+d}-W_n|\le |d|\) at \(\beta\ge1\). The two generators with \(1/\beta\) cost at most \(C(1+W_{\mathbf m})^2\) by the Casimir bound. Each entry multiplier is bounded; for any fixed pair of shift vectors distinct input tuples still have distinct outputs, so there is no rank factor. Summing the finitely many shifts proves \(D=G\mathcal{B}G\), where \(G=(1+W)^{(\ell+2)/2}\) and \(\|\mathcal{B}\|\le C_\gamma\).

Conjugation by a cut's partial group counts occurrences in **both** input and output multipliers, and both generators. A tensor degree \(\Delta=2(\ell+2)\) bounds all shifts of the partial highest weight. The kinetic factors commute with the partial rotations. For an existing compatible product \(Q\) of soft cutoffs let \(Q^+\) enlarge affected cutoffs by \(\Delta\), with the enlargement required to remain admissible. Then \(QD=QDQ^+\) and \(DQ=Q^+DQ\). All these projections commute with the scalar \(W\). Neither \(D\) nor its factors were assumed to commute with \(Q\).

Consequently the original-period bound, with \(z=[\operatorname{Tr}(T/\Lambda)^N]^{1/N}\) and \(v=u_Qu_{Q^+}\) as in the earlier-slice proof, is
\[
 z^{-1}\big\| R^*\{D-(I-Q)D(I-Q)\}R/\Lambda\big\|_N
 \le C_\gamma v[1+\log(1/v)]^{\ell+2}.
\]
Indeed cut both sides at \(W\le K\); the low block uses the exact two-factor defect, at cost \(C_\gamma(1+K)^{\ell+2}v\). Each high remainder has at least one exponentially small weighted half-norm from genuine local kinetic strengthening, as in the earlier-slice proof: the comparison of strengthened and original transfer is **pointwise positive kernel** in the integer-period trace, not an operator-order inference. Hölder uses the original trace and normalization for the signed insertion. Optimize \(K\), with the zero case by \(K\to\infty\).

## Falsification and scope

A check that leaves the late links unpulled changes the mark in 2,927 reproducible exact cases; the late portion cannot be copied to the earlier slice or Gauss-projected on its own. The previous unbounded-dressing control applies to either side and excludes treating the relative conjugation as bounded solely from finite bandwidth. At an intermediate time slice in a genuinely multi-step connector, open color indices transform there; their contraction is not the same as projecting each factor to the ordinary Gauss-invariant space. No multi-step claim is made. The estimate allows the retained neutral contribution to be arbitrarily large relative to the removed contribution; Maxwell and hidden low-energy weight are not excluded. No growing-length connector, full normalized native source, fixed-physical-distance decay, or gain in the stress-trace inverse moment is obtained.

Separate internal referee review checked exact gauge pullback, left/right multiplication ordering, finite-block dressing, bandwidth and original-period weighting. The [fixture](verify-wilson-two-rung-temporal-skew.mjs) checks 16,384 exact pullback and gauge-covariance identities, 54,096 exact weight comparisons and 1,024 numerical mixed derivatives. Not peer review.
