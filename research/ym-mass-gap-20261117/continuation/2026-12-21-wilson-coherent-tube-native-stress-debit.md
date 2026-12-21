# Actual native Wilson stress pays the thin coherent endpoint tubes

December 21 UTC · Track A C/D1 · The [coherent-endpoint obstruction](2026-12-21-wilson-coherent-curvature-projective-debit.md) does not imply that its explicit worst endpoints matter to the thermal stress. Here their thin gauge-orbit tubes, and a larger density-event class, have a volume-exponentially small **original-period signed-source** debit. No comparison is claimed for all broad coherent fields.

## 1. A uniform conditional small-shell bound without conditioning away the exterior

Take the genuine Wilson Gibbs law on the L³ spatial torus and N≥2 original time steps, β≥1, L≥3. This includes the Gauss-projected native transfer trace and its even center winding trace, the latter a positive mixture of original temporally twisted traces. In a twisted trace flat seams may change signs of some staples; they do not change the argument. Use probability Haar. For one spatial link with all other links held fixed, the actual conditional SU(2) law is proportional to exp(κ Re(UV)), with V unit quaternion and κ≤6β: each incident plaquette uses this link once and there are six terms (twists may insert center signs). This is the standard [Wilson heat-bath geometry of Creutz](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.21.2308), used here as a conditional bound, not an update clock.

Its conditional density is ≤C(1+κ)^(3/2) relative to Haar, uniformly in its center V, because a Haar cap of radius (1+κ)^−1/2 about the maximizer has measure ≥c(1+κ)^−3/2 and costs ≤1/2 in the exponent. The same estimate holds for the holonomy of a selected plaquette containing that link when the other three links are frozen: multiplication and inversion preserve Haar. On the unit S³ the chord radius r=|1−U| has Haar density C₀ r² sqrt(1−r²/4) on [0,2]. For any fixed R≥1 and center s∈[0,R], it follows that
```
 P( |sqrt(β)|1−U_p|−s| ≤ ε | all other links ) ≤ C (R+1)² ε < p₀
```
by taking ε≤1 sufficiently small depending on R and p₀. In this statement the absolute value is that of the difference between sqrt(β) times the chord radius and s. The conditional bound holds for arbitrary staples and does not assume the conditional mean minimizes the action. There is no unspecified denominator.

At one time slice take in each 1–2 plane the disjoint squares with both lower coordinates even, staying inside the period. There are m=L floor(L/2)²≥V/9 of them for V=L³; they share no vertices within each plane and no edges across the stack. Select one marked link per square. Conditional on the complement of those marked links, each plaquette constraint then depends only on its own marked link. Even without invoking conditional independence, each joint event for a subfamily costs at most p₀ to its cardinality: integrate one marked link at a time since the remaining constraints do not involve it. This proves that the event E that **at least half** the m plaquettes have radii in their prescribed scaled shells, with arbitrary fixed centers in [0,R], has probability at most 2^m p₀^(m/2)≤2^−m for p₀≤1/16. The same bound holds in each center twist and their mixture. It is an ambient probability bound after all exterior links have been integrated.

For the explicit obstructing pair of endpoint fields in the previous note, use the appropriate constant center s=0 or s=2 sqrt(β) sin²(D β^−1/4)≤2D², including the independent center transforms and local gauge rotations of those configurations. Any field whose spatial link values are all within ε/(4 sqrt(β)) of the corresponding gauge-orbit representative satisfies the shell bound on every selected square: telescope the four products and use conjugation invariance of the radius. Thus each such whole-slice tube lies in its matching density event; their union F has stationary probability ≤2·2^−m. Larger defects of the envelope or arbitrary correlated curvature directions are not covered by this selected finite family. The rarity mechanism uses thin prescribed radii and can also hold in gapless comparators; it is not by itself a mass-generation mechanism.

## 2. Pay the unchanged signed native operator before squaring

Write T for the original symmetric native Wilson transfer with the same physical projection and `Z=Tr T^N`. For a real combined anisotropy mark D at one slot, use precisely the [native fine-path score](2026-12-20-wilson-anisotropic-native-scalar-shell.md#1-bounded-one-step-density-scores-and-fine-paths), including both temporally electric and spatial halves. Its path integrand has magnitude ≤L_s=C V (|u|+|v|) for directional derivative coefficients u,v, in particular ≤C βV for the unrescaled common scalar. No small bound is imposed on the matrix element of the full Hermitian midpoint operator. Any additional physical calibration G_h is carried explicitly. A legal stationary centering subtracts a multiple of T, not a modified spectrum; the estimate below uses the original uncentered bounded path derivative D on positive differences, where centering it does not affect the matrix elements.

Let P denote multiplication by 1_(F^c) on physical slice fields (gauge and center invariant). Set R_D=D−PDP, without projecting T or changing the partition. It is a Hermitian marked operator whose original path insertions are supported where either endpoint slice is in F. Pointwise after gauge and twist integration,
```
 |R_D(x,y)| ≤ L_s T(x,y) · 1_{x∈F or y∈F}.
```
The path-integral absolute value bound on the trace of two **distinct** adjacent marks gives
```
 0 ≤ Z^−1 Tr(T^(N−2) R_D²) ≤ 2 L_s² P_N(F).
```
Use the indicator from the first marked slot and simply bound the second by L_s; periodicity gives the factor two for the union of endpoint events. There is no division by an endpoint overlap or a lower bound on a pointwise kernel. For N=2 the trace is the two distinct marks directly. Nonnegativity follows from the same exact physical eigenbasis and cyclic kernels; no sign assumption on a matrix element is needed.

For λ_a>λ_b, w_a=λ_a^N/Z, r=λ_b/λ_a=e^(−hω), the original midpoint convention for R_D is (1+r)(R_D)_ab/(2r λ_a sqrt(V)). For 0<ω≤η its forward squared weight is bounded by e^(2hη) λ_a^(N−2)|(R_D)_ab|²/(V Z). Summing it only discards terms from the trace above, with **all common energies** and the original actual periods unchanged. Optional dissipative factor lies in [0,1] and can only improve the estimate. By the weighted ℓ² triangle inequality, the difference of square-root positive-band weights for D versus PDP therefore obeys
```
 |sqrt(ν_D((0,η]))−sqrt(ν_PDP((0,η]))|
   ≤ |G_h| e^(hη) (L_s/sqrt(V)) sqrt(2 P_N(F))
   ≤ C |G_h| e^(hη) β sqrt(V) · 2^(-V/18)
```
for the common scalar. Here both weights use the same G_h, original eigenbasis and partition. The right side is a source-amplitude estimate and pays its mixed effect through the triangle inequality; it is not merely a total variation bound. It is uniform in N≥2. Such a cost vanishes at each fixed physical band under logarithmic β and polynomial G_h in spatial refinement at fixed physical volume (assuming bounded hη), even though those same endpoint pairs obstruct a uniform pointwise projective bound.

## 3. Exact scope

This eliminates the thin explicit obstruction from the **fixed-band** stress debit under the stated normalization. It does not bound the broad retained response, its exterior-conditioned means, or arbitrarily small windows at fixed regulator. In particular the η-independent upper bound cannot on its own pay a dyadic inverse-fifth sum; no exchange of the refinement and η↓0 limits is asserted. Large coherent collections not forced into thin radial shells might be typical, and their signed contributions remain open. Next action: bound the actual surviving source-weighted quotient, not further narrow these already negligible tubes.

The [exact fixture](verify-wilson-coherent-tube-native-stress-debit-2026-12-21.mjs) checks 459,508 finite integer path-trace, mask and square-packing identities and inequalities. It does not evaluate the Wilson integral, prove typicality outside the stated events, or constitute external review.
