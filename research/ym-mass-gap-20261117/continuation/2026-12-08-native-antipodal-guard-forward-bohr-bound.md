# Antipodal off-cut guards can be removed from the actual native slow-frequency test

December 8 UTC · Track A C/D1. The [off-cut mixed-response bound](2026-12-05-wilson-off-cut-two-marker-tail.md) used perpendicular axes to separate bounded regions and controlled a real-space expectation. Here two different cuts **in the same time direction** allow a remote guard at the same spatial location as the full native source. An exact four-source repacking keeps the needed norm at fixed physical separations even as the guard recedes with the original period. The result bounds the entire selected guard contribution in a forward Bohr window, including all common thermal energies. It is a bound on a genuine exceptional-sector error, not an interacting decay bound for the unmodified source.

## Original period and exact time geometry

Use the actual positive physical Wilson step A=T/||T||, original period N a multiple of four, Z=Tr A^N, and the complete signed real native source B of d steps: literal fixed-token test, original smearing and original running terminal normalization. This is the [same native source convention](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md); no proxy is substituted. Let h>0 be even, choose the B-support within [h/2,h/2+d] strictly inside (0,N/4), and let g=N−2d−h. Take θ(t)=−t and π(t)=N/2−t modulo N. Both are genuine time **site** reflections of this one Wilson lattice, commuting, with θ half (0,N/2) and π half (N/4,3N/4). Place a real guard W entirely inside (N/4,N/2) with clearance. It may be volumetric, read arbitrary Wilson faces and paths inside that region and use precisely the same spatial locations as F. It is not required to be measurable on a time or spatial cut. It is essential that all affected links, not just a guard's center, lie in the declared half.

Let H be the insertion on the complete θ half for F alone, so H=A^(h/2) B A^(g/2), where time order is from θ's first plane toward its antipode. Let H_W be the genuine half-period insertion for FW using the same Wilson integration on all intermediate slabs. Both fit the same half; no new path law or period is defined. The reflected inner product gives
```
||H_W||_HS²/Z = E[(F θF)(W θW)] ≤ sqrt(M4 Q4),
M4 = E[F θF πF πθF],    Q4 = E[W θW πW πθW].
```
The product F θF is in the π-negative half, W θW in the π-positive half. Cauchy–Schwarz in the **separate π reflection form** gives the inequality and nonnegativity of M4,Q4. θ reflection supplies the preceding squared norm and its sign; neither the product of signed marks nor the marked position kernel is assumed pointwise positive. The same argument applies with W a real signed difference, bounding Q4 by a joint positive absolute envelope if needed. This is not a claim about W after conditioning on a nonlocal source cut.

## Repack the previously growing source separations

Write k=N/2−2d−h. In the four-source norm, the two reflected clusters sit around 0 and N/2. The chronological order within each cluster is B* followed after h blank steps by B. Thus with C=B* A^h B,
```
M4 = Tr(A^k C A^k C)/Z.
```
This holds also for nonsymmetric B; each cluster is self-adjoint. At any admissible integer 0<k0≤k, the exact same-period repacking is
```
Tr(A^k C A^k C) ≤ Tr(A^k0 C A^(2k−k0) C).
```
In the eigenbasis of A group (i,j) and (j,i): their λ_i^k λ_j^k weight is multiplied by cosh((k−k0) log(λ_i/λ_j))≥1 on the right. Zero modes with both blank factors positive contribute zero, and positive termwise sums justify the operator statement. The right side places four genuine source copies on a **single** bounded physical time arc, separated by h,k0,h; only the remaining blank gap grows. This symmetry/positivity argument is needed because mere fixed-test convergence does not bound the original antipodally spaced four-source norm. For exactly compatible fixed positive physical h a, k0 a and fixed d a padded profiles, the assessed [fixed separated native tests](2026-12-04-native-magnetic-stress-bridge-ordered-commutator.md#4-the-native-physical-delay-input-is-actually-qualified-in-the-ordered-mesh-limit) bound the repacked expression first in the mesh limit at each suitable period, then on the selected growing-period tail. No equal-time variance or source supremum enters, and no uniform bound for arbitrary moving packet shapes is inferred.

## A forward window bound for the exact signed insertion

For eigenvalues λ_i<λ_j write ω=a⁻¹ log(λ_j/λ_i)>0. On a bounded nonnegative test f supported in 0<ω≤Ω, put
```
W_f(K)= Z⁻¹ Σ_(λ_i<λ_j) f(ω) exp(ah ω) |K_ij|²
```
for an operator K on the entire half. If K=H, this is precisely the initial lower-energy orientation with weight f(ω) λ_j^(N−2d)|B_ij|²/Z. The factor exp(ahω), not exp(agω), is the price of the short blank pad on the **higher-energy endpoint**. For guarded K this defines the corresponding short-pad-calibrated comparison, not an assertion that the guarded half is a new local d-step insertion. Reversal is handled by reflecting the packet and interchanging indices; for the plain balanced half-norm test on both orientations no short-pad conversion is needed.

For an event E in place of W write H_keep=H−H_W with W=1_E; more generally use any signed guard correction. The reverse triangle inequality in the fixed weighted Hilbert–Schmidt norm gives
```
|sqrt(W_f(H_keep))−sqrt(W_f(H))|
 ≤ sqrt(W_f(H_W))
 ≤ ||f||∞^(1/2) exp(ah Ω/2) M4^(1/4) Q4^(1/4).
```
The bound includes near-degenerate pairs at arbitrarily high common energy without a kinetic bandwidth, occupancy assumption, altered partition function, or shorter thermal circle. Cross-source windows follow by the same weighted inner product and its Cauchy–Schwarz inequality. Different signs within the original source are combined **before** squaring. This controls the error in a positive or signed window, not its relative size when the physical signal itself vanishes.

## Actual nonlinear exceptional paths with the full exponent

For W=1_E assume E forces β Σ_(p∈S) (1−Re U_p) ≥ H_* on k_* original distinct charged faces inside the open guard quadrant. The four reflected sets are disjoint, and the [original-law slab moment](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) on compatible pages, with the log(2+β)/N factor bounded, pays all four in one joint estimate. With its fixed small δ>0 and constant C_*, not independence,
```
Q4 ≤ exp[−4 δ(H_*−C_* k_*)].
```
After the fourth root the full ordinary rare exponent is retained. Similarly let E witness a connected component of at least ℓ bad cubes inside the guard, meeting one of R_* given roots. Use the original bad-cube definition with one β-scaled face price ≥K_*, and the deterministic connected witness selection. Each marked face belongs to at most four cubes; a witness needs at least ℓ/4 distinct faces. Across four disjoint reflected quadrants jointly pay the four witness charges and count at most R_*^4 times the four walk and face-choice factors. For K_* sufficiently large this gives Q4^(1/4)≤R_* exp(−cℓ). A component spanning fixed positive physical clearance has ℓ at least const/a; polynomial root counts and polynomially growing upper norms of bounded cutoff tests are then harmless where the repacked source norm is bounded. A positive guard factor with charged exponential envelope may be treated the same way with its charges included in the moment budget.

## Scope

This establishes removal of specified **off-cut exceptional guards** from the actual physically normalized selected forward test, at physical time order and without losing the rare exponent. It does not follow from small unweighted probabilities, and it is not a probability claim about E under a squared conditional-source tilt. Guards overlapping the source region or crossing the required mirror planes, slowly varying **typical** retained neutral modes, and near-degenerate weight in the part with no guard remain uncontrolled. For a singular inverse-frequency filter its cutoff supplies the stated norm factor; nothing here permits removing the cutoff at one fixed period. The Maxwell, logarithmically soft, hidden-state, and normalization controls are consistent with this rare-sector estimate. The missing inverse-5/2 invariant moment and physical gap remain open.

[Exact fixtures](verify-native-antipodal-guard-forward-bohr-bound.mjs): original four-by-four signed transfer/path checks, purely temporal quarter-circle reflection enumerations, 180 positive repacking checks, and 360 signed window comparisons with asymmetric pads and no common-energy cut. Separate mathematical review pending. No empirical Wilson sample or alteration of the source data was used.
