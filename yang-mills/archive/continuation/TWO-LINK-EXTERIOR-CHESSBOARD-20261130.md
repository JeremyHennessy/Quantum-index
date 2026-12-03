# Plan A: an exterior obstruction with a six-face Wilson probability bound

2026-11-30. Genuine four-dimensional isotropic SU(2) Wilson measure on an even dyadic torus of side L≥4, density proportional to exp(−β S), S=Σ_p (1−ReTr U_p/2). Work in spherical SU(2) distance d∈[0,π]. This analyzes one explicit sufficient witness for angle-incompatible two-link exteriors. It does not bound the entire failure event, the sample-dependent action gate, or its renormalized influence.

## Frozen test and gauge-invariant witness

Take the parallel links x and y along direction μ at two neighboring ν positions on the same side of an elementary three-dimensional cube in μ,ν,σ coordinates. The two share the μν face at σ=0. Fix the target angular ceiling r=0.30 radians and the comparison ordinary rough threshold r0=0.45 radians. From the endpoints of each link take the detour to the opposite parallel link in the positive σ direction and back. These are the private target holonomies α and β_target in the [two-link formulation](EXACT-TWO-LINK-ANGULAR-FEASIBILITY-20261130.md). Transport the second target to the endpoint frames of the first using the two ν-links of the shared square. In this common frame the shared face angle is d(x,y). The distance D between the two detours is gauge invariant, and is measurable in the exterior of the two moved links. It is also the angle of the closed loop comparing the two transported detours.

Let E={D>3r}. For every filling of x,y, the triangle inequality gives
```
D ≤ d(α,x)+d(x,y)+d(y,β_target).
```
These are the curvature angles of the two μσ side faces and the bottom μν face. Therefore no replacement of the two links can simultaneously bring all incident angles to ≤r. This statement uses no sample-specific action constraint. Conversely absence of E is not a certificate of feasibility: the tetrahedral private-staple obstruction in the one-link note can be put on one side with all opposite private targets I, and this chosen cross-pair distance is then only 0.33 radians, below 3r.

## The same boundary loop forces energy on both disks

The three faces above form a topological disk on the elementary three-cube. Its complement in the cube boundary is the top μν face and the two νσ end faces, another disk with the same boundary. These three complementary faces use neither x nor y. For each disk a spanning-tree surface telescoping expresses the oriented boundary loop as a product of its three face holonomies in transported frames. In this three-face geometry, attach the two side squares successively to the central square along its two opposite edges; multiplying the appropriately transported boundary words cancels the shared edge at each attachment. Orientation reversal or conjugation leaves distance from I unchanged. The sum of angles on the complementary disk is consequently also at least D.

On E, each set of three angles has sum exceeding 3r. If any of the angles in a disk is ≥π/2 its action contribution is ≥1, larger than 3(1−cos r). Otherwise 1−cos θ is convex on [0,π/2], and Jensen gives the same lower bound 3(1−cos r). Thus E forces
```
S on the six faces of this cube ≥ 6(1−cos r) = 0.2679810652...
```
and forces at least 3(1−cos r) already on the three fixed exterior faces. This is a deterministic energy floor, not a conditional probability upper bound uniform in the exterior: conditional on a violating exterior, E is certain.

## Unconditional Wilson bound

Apply site reflection and chessboard dissemination as in [v6 Theorem 140](https://hexagonmath.org/pdf/2610.00341v6), now to this fixed cube event, reflected (not simply copied by translations) into the closed unit 4-cubes. Embed the three-cube on the fourth-coordinate lower face of the original 4-cube. Each lattice plaquette appears in at most four unit 4-cubes; consequently on the fully disseminated event S≥L^4·6(1−cos r)/4. The geometry replay additionally verifies that every included face is counted exactly four times for L=4,8,16; the upper bound of four is all the proof needs.

With Z(β/2)/Z(β) bounded by exp(L^4[C+O(log β/L)]) from [the partition-ratio note](2026-11-30-partition-ratio-and-mask-saturation.md), keep half the Boltzmann weight and apply chessboard roots. For a specified stencil at any location (translation invariance),
```
P_β(E) ≤ min(1, exp[C+O(log β/L)−β·6(1−cos r)/8]).
```
The analogous half-weight bound using only one rough face at angle r0 has exponent coefficient (1−cos r0)/8, about 0.0124441, versus 0.0334976 here. This comparison is between upper-bound rates obtained by the same method, not a lower bound or conditional fraction of actual defects. The bound is nonvacuous at sufficiently large β when log β/L is bounded. It does not imply the absence of these witnesses torus-wide at physical volume.

**Decision.** PASS for an actual Wilson upper bound on a specified two-link obstruction; no result yet for all incompatible exteriors or weighted influence. Next test whether the exact convex feasibility condition forces a small family of comparable exterior loop witnesses. If infeasibility can occur with all such loops subcritical, retain an explicit counterexample or quantitative loss; do not substitute this stricter witness for the whole event.
