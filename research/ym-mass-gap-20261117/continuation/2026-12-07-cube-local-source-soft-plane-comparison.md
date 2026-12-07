# Local Wilson source across a softened temporal plane: covariance comparison before taking absolute boundary costs

December 7 UTC · Track A C/D1. The [compact seam lemma](2026-12-07-local-reflected-wilson-kinetic-relative-loss.md) gives separate sufficient charges for the empty and centered marked amplitudes. Here the filled open Wilson cube supplies an explicit case where one can compare the normalized local source by charging only correlations with the changed plaquettes. No claim is made that the separate electric form charges in the compact lemma are small.

## Benchmark and statement

Use the same open spatial h-cube and free temporal ends with the spatial half-weights as in the [free-end result](2026-12-07-cube-free-wilson-endpoint-moments.md). Keep the two disjoint local signed action scores at distance between f h and A h apart. Choose one temporal step between them, at least f' h from each mark, and at least c h from the two open ends. Let J be any subset of its temporal plaquettes. Keep the original Wilson action everywhere else, modifying only the coupling on those plaquettes to κ_e β with 0<κ_*≤κ_e≤1. Keep the original mark and its normalization exactly. Denote by C_strong and C_soft the connected self-pair correlations in the two laws (same type of mark at both positions).

In the ordered compact-then-large-box limit, for fixed κ_* the bound is

    |C_soft−C_strong| ≤ C κ_*^(-1) (1−κ_*) |J| h⁻¹²
                         + C [κ_*^(-1)(1−κ_*) |J| h⁻⁸]^2.

In particular a full softened plane costs only O(h⁻⁹) in absolute covariance for fixed κ_*>0. Compared to the h⁻⁸ local vacuum scale, the cost is O(h⁻¹), and only O(h⁻⁴) for a bounded number of changed plaquettes. The strong open correlation itself is comparable to h⁻⁸ when the end buffers are large enough, by the earlier selected local vacuum line and open comparison. A full plane can saturate the h⁻¹ relative order for a single squared central curl, as below. These are not statements for complete removal κ_*=0 or the native physical stress.

## Keep the actual correlations with the changed plane

At each fixed geometry with positive κ_* the compact weak limit follows by the same entire-chart action comparison; the minimal plaquette weight is now bounded below by min(κ_*,1/2). The quadratic Gaussian is on a finite cotree chart. Let Q be its original precision, C=Q⁻¹, and B select the curl rows for the varied temporal plaquettes, including the three color components. Let D be diagonal with weights 1−κ_e repeated by color. Then the new precision is Q−B^T D B. Since the plaquette rows in B originally have unit weight, B C B^T≤I: any selected block of the full weighted curl covariance is a compression of a projection. This step keeps all interactions among changed plaquettes in the Gaussian limit, not a product approximation.

Resolvent inversion gives

    C_soft^lin = C + C B^T D^(1/2) (I−D^(1/2) B C B^T D^(1/2))⁻¹ D^(1/2) B C.

The middle dressed correction, between C B^T and B C, is positive and has norm at most (1−κ_*)/κ_*. This holds for literal inhomogeneous choices and zero entries of D; no conditioning or pinning is imposed. Thus any two linear mark legs U,V change covariance by at most that norm times ||Cov(U,Bx)||₂ ||Cov(V,Bx)||₂.

For a leg at either mark and any single changed temporal face, the original covariance is O(h⁻⁴) uniformly in its position on the plane. In transverse normal modes, two bounded local evaluations cost O(h⁻³); each curl leg or temporal difference contributes O(ε_k), and a distinct-time Green function has the remaining O(ε_k⁻¹ exp(−c f'h ε_k)). The four free-end reflection terms are also at distance ≥c h and obey the same factor under two differences; this follows from the explicit free Green formula. Temporal longitudinal increments do not mix with the spatial curl, and are independent on distinct time steps, so do not add a long-range term. Sum using ε_k comparable to |k|/h. It follows that each entry of the change of the cross block is O(κ_*^(-1)(1−κ_*) |J| h⁻⁸), rather than an absolute sum of individual link form losses independent of the mark. Wick on the actual two signed quadratics, using the original O(h⁻⁴) cross block, gives the stated connected comparison. Neither mark variance at contact is used as a surrogate for its distant covariance.

## Nonzero response in a reflected single-curl control

Choose the full plane with common fixed κ∈(0,1) and one central spatial 12 curl at each of two reflected slices, on odd-width cubes. Orient both local curls in the same spatial sense. Reflection reverses every seam time increment, while exchanging the two marks. Hence the right mark's cross vector with the changed plaquettes is exactly the negative of the left one's, so the correction to the linear cross covariance is negative, with magnitude at least (1−κ)||Cov(U,Bx)||₂² by positivity and (I−(1−κ) B C B^T)⁻¹≥I. With the full plane, Parseval on transverse edge coordinates bounds that squared norm below by the term of the k=(1,1,0) central mode: the squared central curl coefficient is Θ(h⁻⁵), and the temporal derivative of the free Green factor on the separated central seam is bounded above and below in magnitude by positive constants for this mode, directly from the product of cosh factors. This yields Θ(h⁻⁵) linear cross change. The unmodified linear cross is Θ(h⁻⁴) by the same mode and positivity of the scalar mode Green factors. Since the change is smaller by one power, Wick gives Θ(h⁻⁹) absolute and Θ(h⁻¹) relative change for the **pure squared curl**. This last lower bound is not claimed for the full signed mark; its upper bound already includes every mixed term.

## Compact joint statement and exact remaining dependency

The [joint compact chart result](2026-12-07-cube-joint-compact-local-source-bound.md) applies to each of these positive-weight actions with constants depending on the fixed κ_*: the same exact tree strip and Gaussian projection estimates use the new positive weight floor, while the local mark lies off the changed seam. Consequently the two compact laws satisfy the displayed comparison with the extra absolute error O_(κ_*)(R^(23/2)(log β)^(3/2)/√β+β⁻³) along β≥R⁴⁰. This proves relative convergence but does not automatically resolve the sharper h⁻¹ or h⁻⁴ rate after adding this chart error. At physical logarithmic coupling none of that compact chart remainder is paid.

This establishes a locality mechanism for this normalized benchmark that does not first pay total changes of empty and marked norms; the expensive normalization is handled by the exact Gaussian covariance resolvent and Wick. In the native compact interacting law the analogous source-to-seam bounds would be on properly centered connected multi-point response, with other source-dependent nonlinear terms paid, not on Gaussian linear legs. The current proof survives the Maxwell control and extracts no physical gap or inverse moment. A next decisive step is to determine whether one can obtain a connected local seam derivative via actual compact normalized response without assuming the conclusion; no more shrinking weak-coupling exponents alone.

**Verification:** direct precision inversion and independent resolvent formula, 9,600 exact rational identities with inhomogeneous diagonal softenings; analytical mode-sum, sign and Parseval estimates. No numerical thresholds used as proof.
