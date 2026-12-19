# Local recovery of the retained Wilson center-averaged stress readout

December 19 UTC · Track A C/D1 · actual original finite-period isotropic Wilson law, sides multiples of eight, in the large-coupling range of the [ambient sign-screening theorem](2026-12-19-wilson-ambient-sign-screening.md).

The previous result paid the first covariance term after conditioning on all projected SO(3) links. It did not say whether the retained conditional mean was itself a genuinely local observable. This cycle gives a quantitative recovery from a bounded patch of the **actual projected Wilson field**, preserving signs and original normalization. It still does not imply that the patch observables decorrelate.

## 1. Two distinct ambient backgrounds sharing just a patch

Let \(p\) be a plaquette and \(B_R(p)\) its radius-R ball in the dual face adjacency graph. Let \(Q_R\) be the projection of all primal links in the boundaries of faces in \(B_R(p)\). Set
\[
 Y_p=\frac{\beta}{2}\operatorname{tr} U_p,\qquad
 g_p(Q)=\mathbb E_{\rm W}[Y_p\mid Q],\qquad
 g_{p,R}(Q_R)=\mathbb E_{\rm W}[Y_p\mid Q_R].
\]
Here \(Q\) is the product of *all* projected link variables under the true Wilson marginal, not independent SO(3) Haar. The local expectation uses its actual Wilson conditional, not a finite box with artificially chosen boundary conditions.

Draw \(Q,Q'\) independently given the one common \(Q_R\), and then draw their lifts from the two complete affine sign laws. Each full replica still has the original Wilson marginal. Choose the same measurable SU(2) reference lift on every common link; therefore for every face in \(B_R(p)\), the reference sign bits, magnitudes and conditional Boltzmann parameters are identical. Outside the ball, even the sign-affine data and defect patterns may differ.

Fix \(Q,Q'\). The conditional integrand for \(g_p(Q)-g_p(Q')\) is the original trace difference \(Y_p-Y_p'=-2\beta r_p(d_p-d_p')\). Here and below comparisons of a pair of backgrounds use equality of projected links, not merely equality of plaquette magnitudes. Let C be the disagreement component containing p when \(d_p\ne d_p'\). If C does not meet the distance-R boundary, all faces adjacent to any of its edges belong to \(B_R(p)\). On each such edge, the disagreement is locally a link coboundary because the two reference sign fields agree on the entire star. Hence C is closed. This statement would generally be false for a component touching the collar boundary with incomplete star, even if it does not happen to extend beyond the ball.

If C is null-homologous, it is the dual of a global primal link coboundary. Toggle C in both lift replicas. They remain in their own (possibly different) affine classes. The product weight is unchanged because the two Wilson magnitudes agree throughout C and exactly one replica occupies each changed face. The toggle preserves the disagreement set and negates \(Y_p-Y_p'\). This exactly cancels interior contributions with null homology. This is a disagreement influence comparison in the sense of connecting a local change to a boundary; compare [van den Berg–Maes, §1](https://ir.cwi.nl/pub/1472/1472D.pdf#page=1). Here the cancellation is on two different projected fields with periodic affine sign constraints, rather than a uniqueness inference for the projected law.

Thus only a component reaching distance R or a nontrivial closed winding component contributes. In either case the union of actual negative plaquettes contains a connected set through p of size at least \(m=\min(R+1,L_*^2)\), \(L_*=\min_i L_i\).

## 2. Cost after annealing and a local approximation theorem

Use the exact bound from the previous theorem for the occupation of any specified m-face set in the union of **any coupled pair with original individual Wilson marginals**. Its proof never requires independence between full replicas: assign each face to a replica, and use the largest single replica/residue/orientation bin, with the Wilson one-replica chessboard estimate. Counting rooted connected sets of precisely m faces gives
\[
 \mathbb P(\text{uncanceled pair at }p)\le b_R
 :=\Delta^{-2} u_\beta^{1/2}\rho^{\min(R+1,L_*^2)}.
\]
There is no tail sum here: a larger connected component always contains a connected subset of the required size through p. Here \(\Delta=20,\ u_\beta=\min(1,C\beta^{1536}e^{-\beta})\), and \(\rho=2\Delta^2 u_\beta^{1/6144}<1\).

The fixed-pair switch gives \(|g_p(Q)-g_p(Q')|\le 2\beta\,\mathbb P(\text{uncanceled pair at }p\mid Q,Q')\). Because \(Q,Q'\) are conditionally independent given \(Q_R\), Jensen and the exact conditional variance identity give
\[
 \|g_p-g_{p,R}\|_1\le 2\beta b_R,\qquad
 \|g_p-g_{p,R}\|_2^2
    =\tfrac12\mathbb E|g_p(Q)-g_p(Q')|^2
    \le 2\beta^2 b_R .
\]
The L² conclusion uses the uniform difference bound \(2\beta\); it does not assume a two-replica square gives an extra survival factor.

For signed complete Wilson packets \(F=\sum_pa_p(\beta-Y_p)\), \(G=\sum_q b_q(\beta-Y_q)\), use one local formula per plaquette, with all actual time, orientation and spatial weights. Define \(F_R=\sum_pa_p(\beta-g_{p,R})\) and \(G_R\) likewise. Let D be the minimum graph separation between the two unexpanded source supports, and set \(w(D)=\Delta^{-2}u_\beta^{1/2}(\rho^{D+1}+\rho^{L_*^2})/(1-\rho)\). Then
\[
 |\operatorname{Cov}_{\rm W}(F,G)-
   \operatorname{Cov}_{Q}(F_R,G_R)|
 \le \beta^2\|a\|_1\|b\|_1\, [2w(D)+8b_R] .
\]
Indeed the averaged conditional covariance costs \(2\beta^2\|a\|_1\|b\|_1w(D)\) by the previous theorem. For each mean-replacement cross term, multiply the \(2\beta b_R\) L¹ per-plaquette error by the bound \(2\beta\) for a centered retained or local plaquette mean. This keeps the cross terms and avoids a square-root loss. The target is the full connected signed packet, not a sum of local variances. Both reconstructed packets are exactly centered by their original means; tower conditioning preserves those means and constants do not affect the comparison.

## 3. Physical-scale use and remaining obstruction

Take spacing \(a\to0\), bounded nondegenerate physical torus, and strictly separated packet supports, with coefficient \(\ell^1\) norms bounded by a polynomial in \(a^{-1}\), including any explicitly verified normalization. Whenever \(\beta\asymp\log(1/a)\), \(\rho\le e^{-\beta/(8K)}\) for large \(\beta\), \(K=3072\). In particular for \(\beta\ge c\log(1/a)\), \(\rho\le a^{c/(8K)}\) eventually. A fixed microscopic collar chosen large enough for the required polynomial precision makes \(b_R\) smaller than that precision, while w(D) is already smaller than any polynomial at \(D\gtrsim a^{-1}\). The radius may depend on the desired error power and lower logarithmic slope, **not** on the terminal refinement depth. At arbitrary large coupling with \(\rho\le1/2\), a logarithmically growing collar instead gives polynomial tolerance as long as the displayed prefactor is paid. No actual running coupling or physical source normalization is proved by this statement.

The reduction controls the nonlocal part coming from integrating compact center lifts: the remaining full signed stress covariance can be studied via fixed-radius functions of the actual projected field in the stated logarithmic window. It does **not** replace that marginal by the adjoint Wilson action, nor identify a limiting source through the patch approximation without controlling its own correlation. In Maxwell the analogous projection can be trivial while the whole scalar tail survives. The patch law can likewise carry a log-soft spectrum, hidden neutral weight, coherence and common-energy transitions. The remaining mechanism must be an actual interacting correlation estimate between the projected local functions, with the full signed structure, or a spectral comparison that controls the original source. No inverse-5/2 or mass-gap inference follows from this Euclidean comparison alone.

## 4. Verification

[Exact glue-and-toggle fixture](verify-wilson-local-projected-marker-2026-12-19.mjs): 1,557,566 assertions, 63,645 distinct-background cases, 470,208 switched configurations, 117,552 boundary/winding payments. The fixture varies exterior affine data and weights while enforcing a common collar; it checks exact signed-partition cancellation and the bound by uncanceled events without dividing by toy probabilities. The switch proof and the previous Wilson chessboard argument, not the surrogate graph, supply the full lattice claim. No external review or novelty claim.
