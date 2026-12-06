# Actual Wilson magnetic response across a rank cut: a coupling-averaged inverse detuning

December 6, 2026 UTC · Track A C/D1 · base 9851efa45873023c9ae1639061d00312fef7adc6.

The [native signed slab comparison](2026-12-06-native-incommensurate-original-period-bohr-comparison.md) allows one to measure resolved positive weights without a shorter heat trace, but does not bound them. Here a different mechanism gives one inverse detuning for one genuinely magnetic Wilson score: integrate a rank-cut positive weight over the coefficient of a fixed local spatial plaquette combination. The inequality retains the original period and all states on the low-transfer side of that cut. It is not pointwise at the native coupling, not the full signed stress trace, and not the missing inverse fifth.

## Actual transfer and rank-cut curvature

Fix the finite cubic spatial Wilson page, continuous Haar spatial links, positivity on the physical Gauss-invariant space, and lattice time a>0. Take a bounded real gauge-invariant spatial multiplication score V, for example the signed sum of a fixed finite set of ordinary spatial face characters. V commutes with the existing magnetic multiplier. Vary the coefficients of exactly these plaquettes in every time slice in the same real direction t, leaving all kinetic terms unchanged:
\[
T(t)=e^{tV/2}T(0)e^{tV/2},\qquad D(t)=\partial_t T(t)=\tfrac12(VT(t)+T(t)V).
\]
Thus D is the literal differentiated transfer, with two spatial half weights. The finite regulator has compact strictly positive physical spectrum; even if working on the full raw space, the Gauss null sector is invariant and decoupled by V. Work on the physical space.

Write the descending positive eigenvalues λ_i(t); indifference within a degenerate cluster does not depend on its basis. For fixed r with a strict cut λ_r>λ_{r+1}, denote the top projection P_r and the sum of top r logarithms G_r. At every such t,
\[
G_r'=\operatorname{Tr}(P_r V),\qquad
G_r''=\sum_{i\le r<j}\frac{\lambda_i+\lambda_j}{\lambda_i-\lambda_j}|V_{ij}|^2 .
\]
Derive the first identity by differentiating the determinant of the isolated top cluster, or by contour calculus: the inside trace of T^{-1}D is the inside trace of V, with no full inverse used on the compact space. Differentiate the Riesz projection, not a chosen eigenbasis. Its only derivative blocks are across the cut and have entries D_{ji}/(λ_i−λ_j). The two orientations in Tr P_r' V cancel the half in D. This proves the second identity also when either side has exact internal degeneracies. A strictly positive gap at that cut ensures convergence of the displayed sum, since V is bounded and the top space finite.

Globally G_r=2 log ||∧^r(e^{t V/2}T(0)^{1/2})|| is convex. In the exterior power the imaginary factor of e^{zV/2} acts unitarily, so three-lines on scalar matrix elements gives log-convexity in real t of its operator norm. The same factorization on changing t bounds the slopes between r inf V and r sup V by taking operator norm upper and reverse lower bounds. The distributional second derivative of this convex function is positive. Its mass on any finite open interval I is at most r osc(V), with osc(V)=sup V−inf V. On the open set where the cut is strict its density is the preceding formula. There is no assertion that every cut can be separated throughout I or that a possible crossing atom counts as an unequal transition.

## Physical frequencies in the original thermal period

At each t let A=T(t)/||T(t)||, Z_N=Tr A^N, and use a genuine g-step blank on both sides of D/||T(t)||, with block h=1+2g and original period N>2h. For i≤r<j in a strict cut, put u=λ_j/λ_i and ω=−log(u)/a>0. Count the unordered lower-endpoint Gibbs convention once, i.e. one forward positive frequency. The exact squared response per pair is
\[
w_{ij} = \frac{(\lambda_i/\|T(t)\|)^N}{Z_N}\;
         u^{2g}\frac{(1+u)^2}{4}|V_{ij}|^2.
\]
Indeed the unequal-pair coefficient of the padded block is (λ_i/||T||)^h u^g(1+u)V_ij/2, and its lower-endpoint weight multiplies its squared modulus by (λ_i/||T||)^{N-2h}/Z_N. The diagonal of D and the possible derivative of the vacuum scale would add no unequal-frequency contribution. This is the earlier original-period convention for the native section; no global Gibbs energy truncation or alternate shorter period is inserted. A two-orientation convention doubles the formula when both marks agree.

Since w_ij≤|V_ij|² and coth(aω/2)≥2/(aω), integration over the strict subset I_reg of I gives
\[
 \int_{I_{\rm reg}}\sum_{i\le r<j}\frac{w_{ij}(t)}{\omega_{ij}(t)}\,dt
    \le \frac a2\,r\,{\rm osc}(V).
\]
In particular the original-period positive mass in 0<ω≤η obeys
\[
 \int_{I_{\rm reg}}\sum_{i\le r<j,\,\omega\le\eta} w_{ij}(t)\,dt
    \le \frac{a\eta}{2}\,r\,{\rm osc}(V).
\]
For fixed r and a fixed local V the right side has no thermal-volume or shorter trace factor, and no restriction on j. There is also a rank-uniform **corridor** version. The ordered Gibbs weights satisfy p_i=(λ_i/||T||)^N/Z_N≤1/i, since the first i weights are at least p_i. If the same quantity is restricted to j₀≤i≤r<j for fixed 1≤j₀≤r, the right sides improve to (a/2)(r/j₀)osc(V) and (aη/2)(r/j₀)osc(V) respectively. In particular j₀=ceil(θr), 0<θ≤1, removes r from this restricted averaged budget, without assuming thermal purity or a gap above the spectator spectrum. This does not sum all overlapping corridors or count transitions within one rank side. It is a usable bound on a coupling-integrated actual marked transition bin across a finite retained band. If the mark is multiplied by a prescribed t-dependent physical prefactor, these inequalities pay its squared supremum on I (or keep it inside the positive integral). Nothing here bounds that prefactor for the normalized native stress. Period and true smearing cannot be changed to get an apparent bound.

## Falsification of a fixed-coupling inference

For ε>0 small take a strictly positive 3×3 transfer comparator with rows (2,ε²,ε²), (ε²,1,ε), (ε²,ε,1) at t=0, and V=diag(0,1,−1). Use the very same magnetic sandwich algebra, put r=2 and vary t on a small fixed interval around zero. This comparator is positive definite for ε small and remains so by congruence. The antisymmetric excited state has eigenvalue 1−ε. The symmetric excited state, after mixing with the eigenvalue near 2, has eigenvalue 1+ε+O(ε⁴) and overlap 1−O(ε⁴) in squared modulus under V with the antisymmetric state. The vacuum-to-excitation log gap stays bounded below at fixed a. At t=0 the excited detuning is 2ε/a+O(ε³/a), and the actual finite-period w_ij has a strictly positive limit for fixed N and g. Therefore w_ij/ω diverges at that point, while the coupling-integrated response still satisfies the uniform bound. The example concerns the new averaging mechanism, not an actual Wilson counterexample; the [genuine tuned near-doublets](2026-12-06-wilson-periodic-seam-inverse-moment-obstruction.md) already warn against pointwise adverse limits.

The method has not paid both-excited pairs lying on the same side of a cut, arbitrarily growing r, the unaveraged original isotropic coupling, the complete signed scalar stress (which also contains temporal and multistep pieces), or its normalization. Bounded single inverse weight, even if promoted, is not the stronger fifth inverse gap weight, and kinematic suppression alone would not be a common gap. Continue only if a Wilson-specific argument controls the native point or otherwise changes the actual physical estimate; do not infer it from the coupling average.

**Verification.** Separate internal referee checked the rank-projection derivative, curvature, exterior power, original-period powers and the scope of crossings. [The 145241 finite diagnostics](verify-wilson-magnetic-rank-cut-coupling-average.mjs) verify exact special-case derivative and thermal factors and a gapped spike comparator. It is neither Wilson ensemble simulation nor external review.
