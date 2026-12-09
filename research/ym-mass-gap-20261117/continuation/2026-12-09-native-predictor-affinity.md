# A source-weighted predictor bound for the exact terminal Wilson read

December 9 UTC · Track A B/C/D1. The [exact one-mark push](2026-12-09-wilson-block-penalty-noise-injective.md) gives the conditional mean of the complete normalized native source, not the full two-source response. The [finite dependence cones](2026-12-09-wilson-shared-tag-finite-condensation-cones.md) constrain actual predictor influence but give no bound on the harmonic exterior. Here an exact posterior-replica estimate gives a **sufficient, source-weighted upper bound on the part of the retained read produced by changes inside a chosen fine region**. It uses the terminal law and the actual nonlinear predictors at all depths. It neither assumes small ancestral noise nor uses an absolute clipping error to infer relative source control.

## 1. Keep the true conditional read and nonlinear prediction

For an admitted `N`→`m` history let \(X=U_N\), \(Y=U_m\), and let \(F(X)\) be a complete real native normalized insertion, including its actual coefficients, or a finite combination of such smeared insertions. At fixed finite cutoff it is square integrable. Exact encoding, successive inserted-density push, cancellation of the mesh normalization and the vacuum push give \(h_m(Y)=\mathbb E[F(X)\mid Y]\); use the [pinned unnormalized push and terminal read](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L87-L114) as in the preceding proof. No piece of the forced or regular terms is removed.

Fix \(H\), for example all fine links outside one predetermined fine region, measurable in \(X\). Realize the exact tag law and all earlier link noises by exogenous independent seeds \(S\), stopping before the **last** independent link noise at output m. Then the genuine (generally nonflat and correlated) latent prediction is \(P(X,S)\). To make a pair, condition on \(H,S\) and take \(X,X'\) independently with their actual law given \(H\), using the **same** \(S\). This does not assume that the sampled tags agree: they are functions of each input and the same seeds. In each copy all nonlinear maps and the actual rare branches are kept. The exact dependence-cone proof implies that any final bond outside the forward influence of the resampled region has identical predictions for both copies. There is therefore no artificial full-volume penalty from such bonds. No new independence of the fine fields or stochastic backwards evolution is asserted.

## 2. Exact source-weighted budget

For \(\lambda=\beta_{m+1}\kappa>0\), let \(Z_1(\lambda)=\int_{S^3}e^{\lambda v_0}\,d\mathrm{Haar}(v)\) and \(M(\lambda)=\partial_\lambda\log Z_1(\lambda)\). The actual independent last noise is from [the pinned Block density](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L53-L79), with the [fundamental SU(2) price](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/MatrixGroup.lean#L110-L115). Write \(d_e=|P_e(X,S)-P_e(X',S)|_{\mathbb R^4}\) and \(c_e=\sqrt{1-d_e^2/4}\). The **exact** affinity of the two output densities is
\[
 \mathcal A(X,X';S)=\prod_e \frac{Z_1(\lambda c_e)}{Z_1(\lambda)}.
\]
Indeed the geometric-mean one-link density has linear parameter \(\lambda(P_e+P'_e)/2\), whose length is \(\lambda c_e\). Only the final independent noises factor; the latent law does not. This is the usual exponential-family affinity identity (compare [Nielsen, §3](https://doi.org/10.3390/e26030193)), evaluated on this actual channel.

Define the source-relative cost
\[
 B_F=\tfrac12\,\mathbb E_{H,S,X,X'}\big[ (F(X)-F(X'))^2 (1-\mathcal A^2)\big].
\]
Then, in the exact Wilson history,
\[
 \big\|\mathbb E[F-\mathbb E(F\mid H)\mid Y]\big\|_2^2\le B_F,
 \qquad
 |\langle \mathbb E[F^\circ\mid Y],\mathbb E[G^\circ\mid Y]\rangle|
 \le \sqrt{B_F B_G}.
\]
Here \(F^\circ,F\) differ only by the **displayed** exterior mean, and each source may use its own choice of \(H\) in the cross estimate. No claim is made that this subtracts a contact term or leaves the full physical source weight unchanged.

To prove it, fix \(H,S\), write \(\pi\) for the fine conditional law, \(q_x\) for the true product-noise density of \(Y\) and \(p(y)=\int q_x(y)\pi(dx)\). The posterior-replica variance identity via the original Y law gives
\[
 \mathbb E[\mathrm{Var}(F\mid Y,H,S)\mid H,S]=
 \tfrac12\int (F(x)-F(x'))^2\left[\int\frac{q_x(y)q_{x'}(y)}{p(y)}\,dy\right]\pi(dx)\pi(dx').
\]
The bracket is at least \((\int\sqrt{q_x q_{x'}}\,dy)^2\) by Cauchy–Schwarz and \(\int p=1\). Subtract this lower bound from the input variance, whose independent-pair factor is one. This bounds \(\|\mathbb E[F\mid Y,H,S]-\mathbb E[F\mid H]\|_2^2\) by \(B_F\), since \(S\) is independent of the fine law. Project back to \(Y\) by the tower law; Cauchy gives the mixed estimate. Positivity and compact finite products permit the integrals; the reciprocal marginal \(p\) is **not** simply dropped.

## 3. A usable geometry bound and its exact limitation

Since \((\log Z_1)''=\mathrm{Var}_\lambda(v_0)\ge0\), and \(0\le M(\lambda)\le\min(1,\lambda/4)\) by the [positive Bessel series](https://dlmf.nist.gov/10.25.E2),
\[
 1-\mathcal A^2 \le 1-\exp\{-2\lambda M(\lambda)\sum_e(1-c_e)\}
 \le \min\{1,(\lambda M(\lambda)/2)\sum_e d_e^2\}.
\]
The chord lengths use the actual predictions, and are unchanged by simultaneous gauge rotations of both predicted fields. Consequently if the actual source-weighted typical pair satisfies \(\sum_e d_e^2\le\rho^2\), then its contribution to \(B_F\) is at most \((\lambda M/2)\rho^2\,\mathbb E[\mathrm{Var}(F\mid H)]\), plus at most \(\tfrac12\mathbb E[(F(X)-F(X'))^2 1_{\rm exceptional}]\) from exceptional pairs. This is relative to the exact normalized conditional fluctuation of the given source, not to an arbitrary small unweighted field error. The latter split applies at a fixed physical output with arbitrarily fine terminal input because it uses only the true final predictors and their actual influence cones. No estimate of that weighted discrepancy on typical nonflat Wilson inputs, or of the exterior mean \(\mathbb E[\mathbb E(F\mid H)\mid Y]\), is claimed here.

The bound correctly gives zero for the interior contribution if the coupled predictions are identical, even when \(F\) varies strongly there. It can give zero when \(F\) is already an exterior observable but its retained mean still has order-one weight; this is the unpaid term, not a cancellation. Rare pairs can carry the entire normalized variance when \(F\) is scaled by the inverse square root of their small probability. The bound is compatible with Maxwell, logarithmically soft and gapped-extensive comparators, and a growing physical network may accumulate many nonzero terms despite individually small chords. No absolute normalization, perimeter, coherent-curvature or hidden-state control is bypassed. This is a concrete two-copy estimate to attack on the **actual** selected source, not an inverse moment, a time decay estimate or a proof of a gap.

[Fixture](verify-native-predictor-affinity.mjs): 11,788 direct posterior pair Cauchy checks, 622 variance decompositions, 126 independently quadrature-checked SU(2) normalizers and 126 envelopes, 630 product cases and 13 rare-source controls. The proof does not rely on numerical approximations; the fixture is not a separate referee or a simulation of the interacting continuum.
