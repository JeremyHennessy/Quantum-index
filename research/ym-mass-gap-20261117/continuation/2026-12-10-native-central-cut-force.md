# The intact Wilson cut force is controlled directly in front of the stress source

December 10, 2026 UTC · Track A C/D1 · base `aa075ca030d40ca69ed539e712c38d996bd901f3`. A normal-direction four-window allocation removes the tangential-separation restriction in an explicit native geometry. It keeps both exterior means and the literal signed physically normalized packet. It does not give an independently small covariance or a mass gap.

## 1. The original-period geometry

Use the same compact isotropic SU(2) Wilson law, complete antipodal spatial site cuts B with normal coordinate 0 and N/2, and original spatial circumference of N steps, as the [previous cut-score estimate](2026-12-10-native-remote-cut-score.md). Assume N is divisible by four on the qualified bare pages. Treat this spatial direction as transfer time by isotropy; let A be the true positive gauge-projected transfer (scale by its own top if desired) and Z=Tr A^N. No switch, new source, changed clock, Gauss-sector deletion or changed action is used. Take F real with its complete native stencil strictly inside the negative normal half; θ reflects through the two cuts. For definiteness put the support of θF in a compact physical interval with positive clearance inside (a,Na/4), where a is the mesh. The reflected support is correspondingly in the negative quarter. This assumption holds on sufficiently long native periods for a fixed packet at a fixed positive distance from the first plane; the case near the other plane follows by exchanging the planes. No arbitrary quarter-straddling source is asserted.

As before, for a tangential boundary link b write A_b for the entering Lie force from the source half (not the transfer A), U_b=E[F A_b|B], V_b=E[A_b|B] and h=E[F|B]. Conditional independence and gauge-covariant contraction in the common cut frame give
```
||U_b||²_(L²ν) = E[F θF W_b],       W_b = A_b · θA_b.
∇_b h = β(U_b − h V_b).
```
W_b is a signed gauge-invariant two-step insertion; its two entering plaquettes straddle the retained plane. Write h_p=1−w_p for a bare Wilson plaquette price. Since |A_b|²≤2h_p for one of the faces and the reflected identity holds for the other,
```
|W_b| ≤ h_{p_-}+h_{p_+}.
```
Independence of these faces is neither assumed nor true in general.

## 2. Two allocations that cover the complete cut

Center a force window at the selected plane. Its length w and the two equal source windows of length N/4 are as follows (dimensionless normal coordinates, modulo N):
```
                        force window      source windows                    residual blank
plane 0                [−1,1]            [1,1+N/4], [−1−N/4,−1]          N/2−2
plane N/2              [N/4,3N/4]        [0,N/4], [3N/4,N]                0
```
The near-plane source windows have the chosen fixed clearance by assumption. The far-plane allocation uses the full half containing that force and still leaves the sources untouched. In both cases the source blocks are adjoints by the true site reflection. The force window can use its two endpoints at plane 0: the graph insertion is gauge invariant and its both entering plaquettes lie in the closed site-to-site block, with no extra spatial-cap weight on the mouth. Nothing is conditioned out of its exact kernel.

Let K_F be the signed N/4-step source kernel of the corresponding allocation, K_b the signed w-step force kernel, and b₀=N/2−w. The cyclic trace with the correct orientations is the original marked expectation. It obeys the Schatten Hölder bound
```
|E[F θF W_b]| ≤ (||K_F||_4 / Z^(1/4))² (||K_b||_p / Z^(1/p)),
p=N/w,    1/4+1/4+1/p+b₀/N=1 .
```
The optional untouched A^b₀ contributes exactly Z^(b₀/N); if b₀=0 omit it. Here p=N/2 (even) in the near case and p=2 in the far case. No pointwise-to-Schatten assertion for non-even p is made.

## 3. The force budget stays uniform even when the replica count grows

Expand ||K_b||_p^p as Tr[(K_b K_b*)^(p/2)]. This is exactly the original-period path integral with p alternating force marks after division by Z. Bounding the absolute value retains that actual law. The two entering faces from each replica occupy different normal bonds from all the other pairs. The statement includes the two-step tiling: adjacent replicas can share a boundary slice, but no entering face is repeated. Let Y_i=β(h_{p_i^-}+h_{p_i^+}). For a fixed 0<t<1/8,
```
||K_b||_p^p/Z
 ≤ β^(-p) E[∏_i Y_i]
 ≤ (β e t)^(-p) E exp(t Σ_i Y_i)
 ≤ (C/β)^p .
```
The last inequality is the [actual distinct-face Wilson exponential bound](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). The pointwise inequality X exp(−tX)≤1/(et) avoids a factorial-in-p error. This is the main gain over applying a single-face L^p norm to successive copies. Source and force are never assumed independent.

Because the source exponent stays four, define S=max over the two allocations of Tr[(K_F K_F*)²]/Z. It is a separated, fixed-order signed four-source test in the *unchanged* law. For pages with a qualified compact d-step native source block C with positive clearance, one can also upper bound S by the genuine left/right compact four-copy tests of the [higher signed arcs result](2026-12-03-native-higher-schatten-arcs.md). Specifically, writing K_F=A^x C A^(N/4−d−x), bounded x∈[0,N/4−d], that estimate bounds its fourth power by the larger of Tr[(C*C)^2 A^(N−4d)] and Tr[(CC*)^2 A^(N−4d)]. The **marked** geometry of these endpoint tests has fixed physical footprint, independent of the remaining blank period; the adjacent copies remain separated by the selected clearances. This is an upper budget, not an assertion of their connected decay or their boundedness on an unqualified limit path.

Consequently, for any collection Λ of M distinct tangential cut links on either or both cuts,
```
Σ_(b in Λ) Eν |U_b|² ≤ (C M/β) sqrt(S).
```
This applies even **directly under the source's tangential footprint**. It neither uses nor claims a local orthogonal plane separating the two sources from the force.

## 4. Keep the shared conditional mean and identify what is left

Distinct marked cut links have distinct entering faces in the source half. Exactly as before let Y=β Σ h_(p_b). Jensen gives Σ_b |V_b(B)|²≤(2/β)E[Y|B]. A single joint bare tail for Y and the literal polynomial envelope on F give
```
(1/(β M)) Σ_(b in Λ) Eν |∇_b h|²
 ≤ C [sqrt(S) + Eν h² + ||F||∞² exp(−c M)].
```
Here the exceptional term is negligible at refinement on a fixed nonempty physical patch, and no cancellation of the shared exterior mean is asserted. Unlike the previous remote-only result, *both* full cuts can be priced in terms of fixed-arity physical source tests in the stated original-period geometry. The estimate holds for gauge-invariant sign changes of the source as long as the declared source stencil fits. It remains true in the corresponding positive-transfer commuting comparisons, so it does not distinguish mass generation. It yields no independent inverse cut metric, no decay of the centered conditional mean, and no large-distance gain: the compact four-copy budget can remain order one while the cut moves far away. The source-facing derivative bound at fixed geometry is established; the normalized inverse-5/2 moment and dense-family mass gap are not.

Verification: [exact normal-window and positive-transfer trace controls](verify-native-central-cut-force.mjs) checked 2,268 identities/inequalities across the geometry and 118 signed matrix fixtures, including 59 nonzero thin-window traces. These verify allocations and signs and cross-check the fourth-power estimate; the Wilson statement uses the analytic trace and distinct-face arguments, not a finite matrix model of the gauge field. No external referee.
