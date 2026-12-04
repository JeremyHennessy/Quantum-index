# Relative handedness has a quadratic cost in the exact Wilson checkerboard marginal

December 4, 2026 UTC. Track A, C/D1. The previous [checkerboard integration](2026-12-04-wilson-checkerboard-coherent-source.md) left collective compatible gradients. Here three genuine short connector loops show a different obstruction: recording separate trace and Gram data on the two slices is not sufficient even to determine the leading reduced angular cost. This is not an infrared bound.

## Geometry and reduced cost

Use the same SU(2) Wilson measure, with even perpendicular periodic dimensions at least four, and integrate the black links in a single orientation μ exactly. Fix one white root in the three-dimensional array perpendicular to μ. Take the three elementary positive square loops in pairs of perpendicular directions (1,2),(1,3),(2,3), all based at that same root. Parallel transport acts on the μ-link quaternion by x↦A_j x B_j⁻¹ along loop j; A_j, B_j are the actual based connector holonomies at the two endpoints of that root μ link. Fix one common convention for ordering both ends. Define the nonnegative connector-only quantity
```
Q = min_{|x|=1} Σ_j |A_j x − x B_j|².
```
This is invariant under the independent changes of endpoint gauge frame, but shares a single relative frame across all three loops. Independently optimizing the relative frame for each loop would give a different quantity.

Each four-step loop has two white-to-white turns through black vertices. Transporting the two white quaternions into that black frame gives exactly the two targets Y_bu,Y_bv in the integrated star. Isometric transport and the triangle inequality give a square loop defect at the actual white root bounded by twice the sum of its two squared turn chords. The six (black vertex, unordered white pair) entries for the three loops are distinct; only the three black vertices repeat. Thus, with R_b=|Σ_w Y_bw|,
```
Q ≤ 2 Σ_{three b} Σ_{u<v} |Y_bu − Y_bv|²
  = 2 Σ_{three b} (36−R_b²) ≤ 24 Σ_{three b} (6−R_b).
```
Taking the nonnegative exact reduced **mixed** action loss relative to aligned stars, F_b=log Z(6β)−log Z(βR_b), yields
```
Σ_{three b} F_b ≥ [L(3)/48] β Q,   β≥1.
```
Indeed the upper half of [βR_b,6β] lies above 3 and L is increasing, so F_b≥(L(3)/2)β(6−R_b). All unchanged transverse-plaquette terms remain in the action; no monotonicity comparison for that separate part is asserted.

There is also an original-observable statement. The excess over the flat reference in the conditional sum of the six original mixed plaquette deficits at b is G_b=6L(6β)−R_b L(βR_b), with L=(log Z)′. The derivative of R L(βR) is L(βR)+βR L′(βR)≥L(βR). Therefore ΣG_b≥L(3)Q/48. It is also at most C Σ(6−R_b): L≤1 and tL′(t) is bounded by the axial moment bound at large t and continuity at small t. These are exact unsigned original conditional marks, not the physically normalized signed trace.

## Equal Gram data are insufficient at leading order

With c=cos θ, s=sin θ, prescribe connector holonomies
```
A=(c+s i,c+s j,c+s k),   B=(c+s i,c+s j,c−s k).
```
This is realized on genuine periodic links, by setting the root edges to identity, using one unique non-root edge per square and choosing its orientation accordingly, separately in the two perpendicular slices. All other connectors may be identity. Both triple scalar data and their imaginary-vector Gram matrices agree with those of the control B=A. The latter can be fully aligned by choosing every white quaternion equal to one when the two connector sets coincide. But in the opposed case the real parts cancel and a common unit quaternion x=(w,x₁,x₂,x₃) gives the exact sum s²(4+8x₃²), hence Q=4s². Equivalently the fit is to an improper rotation and has positive residual under the proper rotation constraint. This part of the algebra is the classical [orientation-preserving Procrustes comparison](https://doi.org/10.6028/jres.124.028); the Wilson-specific point is its deterministic angular cost after the exact local integration.

In the opposed example take white variables still equal to one. Only one connector link differs between slices, inducing one mismatched μ-link-array bond, whose deficit against identity is 2s². Maximizing over the black variable can only decrease that deficit, so Σ(6−R_b)≤2s². Thus even after optimizing over retained white quaternions, the three-star excess above the aligned reference is of order β sin²θ in the reduced action and sin²θ in the unsigned original conditional source. At θ=a²b with b fixed and nonzero this persists after multiplying the latter by a⁻⁴. This is an exact leading-order **relative** handedness failure of separate endpoint Gram data. It differs from the [one-cube subleading ordered chiral term](2026-12-02-cube-chirality-first-gram-residual.md). These deterministic exteriors are not asserted typical.

## What the actual ensemble pays, and what remains open

Evaluate Q at the true root μ-link before integrating. Full four-bond telescoping and Cauchy give Q≤8 Σ h_p, counting the mixed faces with loop multiplicity. In a packet there are nine distinct bonds, with maximum multiplicity two. For any fixed deterministic packet family of bounded face incidence M, let w_p be the number of occurrences of p divided by M (so ≤1). Then Σ Q≤8M Σ w_p h_p. The previous [full marked Wilson moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) gives
```
E_W exp(tβ Σ Q) ≤ exp(C t (number of packets) [1+log(2+β)/N]),
       0≤t≤δ0/(8M)
```
on its compatible tori. The left side depends only on genuine connectors and is consequently also the exact checkerboard marginal expectation. This pays an upper tail on the thermal cost, not suppression of the source-weighted correlations of compatible or incompatible packets. It cannot justify dropping handedness at fixed physical normalization, and it cannot rule out Maxwell, compatible low-momentum excitations, or hidden neutral states. The D1 inverse moment is unchanged.

Independent internal review verified the six distinct turns, cost inequality, Procrustes constraint and full-law telescope. [Exact fixture](verify-wilson-connector-chirality-cost.mjs) checks 2,197 rational quaternion cases and 896 periodic root routings. Next: separate relative rotation coherence from scalar curvature magnitude in the actual coupled connector law; a usable estimate must retain the original signed source, not just bound these positive local costs.
