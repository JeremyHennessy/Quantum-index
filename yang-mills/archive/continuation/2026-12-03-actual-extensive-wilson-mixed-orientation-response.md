# A nonzero compact Wilson orientation preference across growing seams

December 3, 2026. The [single-pair compact mixed susceptibility](2026-12-03-actual-growing-seam-mixed-circulation-susceptibility.md) can be turned into an extensive exact response without summing distant covariance errors. Pair the signs of left/right circulation probes. A sign average isolates the positive matched responses; controlling the *average of actual partitions* also gives a deterministic sign pattern with a nonzero preference at a specified nonzero weak angle. Neither the all-positive pattern nor thermal-size angles on a physical seam are controlled.

## Actual marked patterns and a local positive diagonal

Use bounded-aspect growing even transverse tori in the true conditioned Wilson normal-step problem. Pack M disjoint matched pairs of congruent oriented xy circuits, one left and one right circuit in each patch, vertically offset by a fixed short distance. Use the same coordinate pattern as the previous circulation construction; ensure the full active edge sets of all individual circuits are disjoint. Choose each pair to have matching axes i or j, alternating patches if desired so both endpoint fields twist along both axes. Ignore a growing but sublinear box around the anchor: all retained patches are at root distance tending to infinity but M remains proportional to transverse volume. Rotate the anchor H away at zero angle as before so the exactly compact reference law at no marks is homogeneous O(4) rooted at identity.

Let A_i be β times the left loop's exact skew-circulation score and B_i(H) the analogous right score with axis rotated by Ad_H. These are bounded finite-regulator observables, not Gaussian substitutes. At H=I, the [proved local susceptibility limit](2026-12-03-actual-growing-seam-mixed-circulation-susceptibility.md) gives
```
E_0[A_i B_i(I)] >= c_0 > 0
```
uniformly over retained patches for all sufficiently large tori and beta along the stated limit. Uniformity over their positions follows by contradiction: a violating sequence translated to the marked loops would still have root distance tending to infinity and satisfies exactly the hypotheses of that local theorem. Both scores have mean zero by rotation symmetry. At the fixed H_π rotating about k by pi, every right axis used here flips, so B_i(H_π)=-B_i(I) exactly. There is no assumption on the signs of cross-pair covariances.

Give the two circuits in pair i a common Rademacher sign ε_i and angles ε_i θ_L and ε_i θ_R. At zero angles the exact mixed log-derivative of the compact anchored partition equals Σ_(i,j) ε_i ε_j E_0[A_i B_j(H)]. Averaging over the auxiliary signs kills all i≠j terms, so some deterministic pattern has mixed susceptibility at least c_0 M at H=I (and the negative of its value at H_π). This is already an extensive **actual zero-tilt** statement without decay or an area-summed spin-wave approximation.

## Uniform marked gradient moment at zero tilt

A finite-angle statement follows by averaging partitions, not by assuming averaged log free energies commute. Write X_i=β Σ_(edges in the two circuits of i)(1−q_s·q_t) and X=Σ_i X_i. The skew circulation telescopes against a constant quaternion on each loop, exactly as in the [constant-minima construction](2026-12-03-actual-wilson-two-sided-floor-rotor-null.md). Hence |A_i|+|B_i(H)|<=C X_i pointwise, uniformly H.

For the original pure O(4) reference, [FSS Gaussian domination, Theorem 2.1](https://math.caltech.edu/SimonPapers/65.pdf#page=3) gives Gaussian linear exponential bounds for sqrt(beta) times the bond differences, uniformly in volume. Integrate those bounds against independent real Gaussian test vectors on the bonds: for nonnegative t_e below a fixed small ceiling this proves
```
E_0 exp(Σ_e t_e beta||q_t−q_s||²) <= exp(C Σ_e t_e).
```
Indeed the Gaussian integration converts each squared norm to a linear random probe; the Dirichlet-form Gaussian domination yields a bounded scalar variance for each probe and then a product determinant bounded by exp(C Σ t_e). The integrand on the left is invariant under one common O(4) rotation, so its law is unchanged by conditioning the root to identity. We do not assert the unconditioned linear inequality on a root-fixed non-invariant spin probe. It follows that exponential moments marking bounded numbers of edges cost their mark count, with the small weighted sum when the tilts themselves are small. This is used only for the exactly homogeneous zero-tilt reference.

## Exact nonzero weak angle on growing tori

Now set θ_L=θ_R=θ. Extract from each partition the same constant-angle scalar and the zero-tilt anchored partition. If u=1−cos θ and v=sin θ, the mean of these positive compact partition ratios over the pair signs is exactly
```
Zbar_H(θ) = E_0[exp(u X) Π_i cosh(v (A_i+B_i(H)))] .
```
This identity only averages auxiliary *choices of endpoint fields*, not Wilson configurations under a falsely presumed independent-sign Gibbs law. It uses disjoint supports and the constancy of the cosine part under flipping a circuit sign. In particular e^(uX) is the common weakened neighbour factor relative to the constant configuration, and is independent of H.

Uniformly for sufficiently small |θ| and M θ²<=c, expansion of this expression gives
```
Zbar_H(θ) = E_0 exp(u X)
          + (θ²/2) Σ_i E_0[(A_i+B_i(H))²] + O(M² θ⁴).
```
To justify this without using a spatial decorrelation estimate, put Y_i=A_i+B_i(H). Each nonconstant cosh factor is bounded by C θ² X_i² exp(C|θ|X_i). For a subset of j such factors use X_i²<=C_δ exp(δ X_i) and the weighted exponential moment above on the disjoint circuits, including the background uX. Its expectation is at most (C θ²)^j exp(C u M). Summing subsets with j>=2 gives O((M θ²)^2 exp(C M θ²)). The one-factor Taylor defect from (θ²/2)Y_i² is O(θ⁴) in expectation by the same marked moment with fixed 4th powers. For the cross with e^(uX)−1 use 0<=e^(uX)−1<=u X exp(uX) and X=Σ_j X_j. Each of the M² product terms is bounded by the moment with at most two additionally marked circuit pairs. Its cost is O(M² θ⁴ exp(CuM)). No covariance is dropped by pretending the Gibbs loop currents are independent.

Subtract the two orientations. The common scalar term cancels, and the quadratic term gives 2 θ² Σ_i E_0 A_i B_i(I)≥2 c_0 θ² M. Choose θ=s/sqrt(M) for a sufficiently small fixed s>0. The error is O(s⁴) while the positive difference is at least c s² for all sufficiently large allowed tori and beta. The denominator Zbar_(H_π) is bounded by a fixed constant by the same positive expansion. Therefore
```
Zbar_I / Zbar_(H_π) >= 1+c' s² .
```
Since these are arithmetic means of the **actual positive** endpoint-pattern partition weights, some deterministic common sign assignment satisfies Z_(ε,I)/Z_(ε,H_π)>=1+c's². This existential conclusion compares two orientations of the same exact pattern. It does not say a generic sign choice or the all-positive prescribed pattern has that preference. Root density normalizations cancel in the orientation ratio. Classical marked Gaussian domination and random-sign orthogonality are not novelty claims.

## Exact scope

This is an actual compact nonzero-angle result on growing seams and demonstrates a nonvanishing orientation preference with θ sqrt(M) fixed. It is weaker in strength than the harmonic θ~beta^(-1/2) regime when M≫beta, and it uses a prescribed pattern chosen from paired signs, not typical retained endpoints. No closed nonlinear control at the homogeneous original Wilson boundary, native scalar stress-trace overlap, inverse moment, or physical mass gap follows. It does avoid the earlier act of asserting extensivity from local covariance convergence without controlling cross terms. Independent internal review checked the exact sign averaging, invariant marked moment, uniform remainder and deterministic extraction. [300 finite algebra checks](verify-extensive-wilson-mixed-orientation-response.mjs) verify sign algebra and partition-ratio extraction, not the infinite-volume response.
