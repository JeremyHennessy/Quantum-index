# Exact Wilson checkerboard integration leaves the coherent mixed source visible

December 4, 2026 UTC. Track A, C/D1. Base `014b8269b878b9a64ee67ab25e613fdddc45146b`. This checks an actual integration step, not just whether a deterministic family is admitted by [hard parity](2026-12-04-wilson-hard-parity-quotient.md). The one-link integration itself is the classical multihit method, e.g. [hep-lat/9303008 p. 5](https://arxiv.org/pdf/hep-lat/9303008#page=5) and the preceding [uniform multihit calculation](2026-12-03-uniform-wilson-polynomial-multihit-block.md). The result below is its coherent exterior action and source response for this geometry, not a novelty claim.

## Exact integration of one orientation

Use the original finite periodic isotropic SU(2) Wilson measure, choosing one link orientation mu. Assume all three perpendicular lattice sizes are even and at least four. In each perpendicular three-dimensional array of mu links, color the base locations black and white by their perpendicular coordinate sum modulo two. Every plaquette depending on a mu-link uses exactly two such parallel links at adjacent perpendicular coordinates. Thus no face contains two black members; all other link orientations and white members are retained.

With the other links fixed, each incident original plaquette contributes beta x_b·Y_bw where Y_bw is the unit white quaternion transported into the black frame by that face's two retained connector links (choose compatible orientations). Put S_b=sum_(w~b) Y_bw, R_b=|S_b|. Under exact probability-Haar integration, the black conditional factors are independent, with axial partition Z(k)=∫_(S³) exp(k x_0) dHaar and k=beta R_b. The exact new exterior weight is its unchanged non-incident face weight times product_b Z(beta R_b), up to constant original action factors. Thus the transformed cost of one original incident plaquette h_bw=1−x_b·Y_bw is
```
E[h_bw | exterior] = 1 − L(beta R_b) (S_b/R_b) · Y_bw,
L(k)=(log Z)'(k).
```
At R_b=0 the subtracted term is zero by symmetry; no singular evaluation is needed. Here L(k)=I_2(k)/I_1(k), L(k)>0 for k>0, and L'(k)=Var_k(x_0)>0. These identities describe the actual conditional law for arbitrary Wilson exterior, not an assumed Gaussian bulk.

## Exact quadratic order at a coherent aligned exterior

Fix the connectors to the identity for the following calculation, so Y_bw is the genuine neighboring white quaternion. Work near an exterior with all six targets equal at each black site. In any such common pole frame use tangent coordinates Y_bw=(sqrt(1−|u_w|²),u_w); denote their site mean by ubar. With the size of the six tangent values tending to zero, expansion (at fixed beta) gives
```
R_b = 6 − (1/2) sum_(v~b)|u_v−ubar|² + O(max|u|⁴),
(S_b/R_b)·Y_bw = 1 − (1/2)|u_w−ubar|² + O(max|u|⁴).
```
For example, R_b²=36−sum_(v<w)|Y_bv−Y_bw|², and the complete graph variance identity reduces the quadratic term. The displayed corrections are even under simultaneous tangent reversal. Subtract the constant values at the aligned exterior. Then the quadratic reduced action is exactly
```
(beta L(6 beta)/2) sum_b sum_(w~b) |u_w−ubar_b|² .
```
This is beta L(6 beta) times the quadratic energy obtained by minimizing the ordinary harmonic nearest-neighbor energy over black values. If T denotes the black-to-white adjacency matrix as a map from white data to black sums, the white Hessian after removing this scalar is 6 I−T* T/6. Its Fourier symbol is
```
6 − (2 sum_(j=1..3) cos(k_j))²/6 = 2|k|² + O(|k|⁴).
```
Use the white-sublattice characters, identifying k with the simultaneous pi shift; the squared symbol agrees on the identified labels. This is a Hessian of a conditional action with fixed connectors, not the complete physical transfer or a bound for a thermal field. It has no positive constant term.

The quadratic response of the original incident action source under this exact integration is
```
E[h_bw | exterior] − (1−L(6 beta))
 = (L(6 beta)/2)|u_w−ubar|²
   + (beta L'(6 beta)/2) sum_(v~b)|u_v−ubar|²
   + O_beta(max|u|⁴).
```
The second term is a positive radial change for each mark; it is not a cancellation of the first. For arbitrary linear signed sums of incident plaquettes on the same black star it pays the sum of the source coefficients, and therefore cancels exactly at quadratic order when that sum is zero. Even there, the first, directional piece must be examined. Nothing in the identity identifies coefficients of the chosen complete native trace.

## Fixed physical normalization on the smooth mixed Cartan test

Take mu to be one transverse direction, set all other orientations to identity, and let the white mu-link phase be theta(x)=a phi(x) for smooth bounded phi of the two physical base coordinates alone. This is the coherent exterior from the [untwisted mixed-curvature result](2026-12-04-untwisted-mixed-curvature-zero-mode.md). At a black location use its smooth reference phase as pole even though its integrated variable is not fixed. The six transported white phases relative to the pole are ±a² partial_j phi+O(a³) in the two base directions and zero in the other transverse direction. Their mean is O(a³). Thus for a face pointing in either base direction i, on these exact original conditional laws,
```
2 a^(-4) [E h_b,w − (1−L(6 beta))]
 = L(6 beta) |partial_i phi|²
   + 2 beta L'(6 beta) sum_(j in base)|partial_j phi|² + O(a).
```
The error is uniform for beta≥1 on bounded smooth test families. For this last claim, use the axial radial density proportional to exp(−k y) sqrt(y(2−y)) on y=1−x_0 in [0,2]. Its denominator is ≥c k^(−3/2) for k≥1 and its jth moment is ≤C_j k^(−j), by direct integration. Consequently 1−L(k)=O(k^(−1)), L'(k)=O(k^(−2)), and |L''(k)|=O(k^(−3)) by the third centered moment. Inserting these uniform bounds on the interval between beta R_b and 6 beta controls the Taylor errors without a beta-growth loss; R_b is near 6. In particular at logarithmic running the radial term is O(beta^(−1)), while the genuine gradient-square coefficient tends to 1. The subtracted constant here is the conditional flat reference, not an asserted mean under the full measure.

All mixed plaquettes remain invariant under the common base edge-block signs. The eliminated links are transverse, and the event selecting preferred pure-base signs depends only on retained base links. Thus this calculation also survives exact conditioning on that event **where the retained configuration belongs to it**, as it does here. It does not replace the original Wilson exterior distribution by this coherent choice. No assumption of typical identity connectors, no ordinary thermal tail, and no lower bound on ambient covariance is supplied.

## Decision

One exact microscopic integration retains, rather than washes out, the allowed neutral Cartan curvature response at physical source normalization on the test exterior. It is compatible with the untwisted Maxwell comparator and does not imply actual Wilson masslessness. The obstruction to upgrading it is control of the true-law relative rotations and of their correlated conditional source means. Repeating coherent flat integrations alone cannot pay either. Next investigate a true-law angular or magnetic estimate, or a source-specific signed cancellation on those fields.

Independent internal referee verified the star Hessian, bipartite symbol, axial derivative and exact conditional scope. [Fixture](verify-wilson-checkerboard-coherent-source.mjs) passed 400 exact star identities, 32,000 checkerboard site checks, and 70 numerical Haar coefficient checks. The analytic calculation, not these checks, gives the limits.
