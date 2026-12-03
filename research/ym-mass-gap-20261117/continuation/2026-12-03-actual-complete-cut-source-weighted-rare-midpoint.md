# The full native cut norm pays rare midpoint fields without a raw source envelope

December 3, 2026. Work in the actual periodic isotropic compact SU(2) Wilson law. Two ingredients give an upper bound on a specific part of the **retained complete-cut covariance**: an exact same-period rare-event Schatten estimate at a positive kinetic midpoint, and a four-source reflected norm that stays bounded on compatible ordered pages without coincident source moments. Neither controls the typical neutral contribution.

## 1. Rare midpoint events cost their full exponent at the original period

Use the unnormalized site transfer T=R*R of the [marked midpoint construction](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), Z_N=Tr T^N. At one positive kinetic midpoint let D be the multiplication indicator of βΣ_(m faces)h_p>Km for m edge-disjoint spatial faces there. The actual marked original step is L_D=R*DR. It is PSD and has nonnegative position kernel. The proven endpoint-relative half-root estimate, using the same original normalization constants on affected kinetic links, gives the **pointwise** kernel bound
```
0 ≤ L_D(x,y) ≤ exp[−(tK−C)m] K_marked(x,y).
```
Here K_marked is one Wilson step with small positive tilts on the m spatial faces in the left site and four temporal faces per mark; it is the true original step with those local Boltzmann factors altered, not an independently normalized kernel. Use 1_event≤e^(t(βΣh_p−Km)) inside R*,R. This bound does not order K_marked in the PSD sense.

Now repeat exactly this marked kernel N times around the **original** period. Each left-site insertion visits its own spatial slice, and each temporal insertion its own step. Applied directly to these distinct marks, the actual joint Wilson spacetime moment proved in the cited midpoint module gives Tr K_marked^N ≤ Z_N exp(C_B m N) on compatible pages with log(2+β)/N bounded. The cutoff-independent constant C_B also pays the endpoint bridge factor. All kernels are bounded on a finite Haar space and N≥2; the positive cyclic integrals justify the trace comparison even if K_marked is not self-adjoint. Consequently
```
||L_D||_(S_N) / Z_N^(1/N) ≤ e^(−c m),    c=tK−C−C_B>0.
```
Choose K once for any required fixed c. This is stronger than inserting an arbitrary ambient event D next to a length-d power and paying only its probability to the exponent d/N. It exploits the actual Wilson bridge and the joint marked law, not an independence assumption for rare events or ordinary kernel norm times a volume factor.

## 2. A long signed window with a compact four-source budget

Take a *short*, physically fixed source block of d whole lattice steps (the physical width da is fixed and can be chosen lattice-exact); let B be its real signed kernel, containing the complete normalized native packet with positive clearance at both ends. Allocate N/4 steps to the source in the Hölder budget. Extend B on one side by L=N/4−d≥0 steps of the adjacent unmarked transfer, giving W_F=T^L B or B T^L. If L is nonintegral, distribute it by spectral calculus inside the **existing** blank gap, splitting T^k into T^L T^(k−L) for k≥L. This is an operator allocation, not a fractional physical time-slice law; no positivity of its position kernel is used. Both placements have the same comparison, with C=BB* or B*B respectively. In the eigenbasis of T,
```
||W_F||_(S_4)^4
 = Tr(C T^(2L) C T^(2L))
 = Σ_ij |C_ij|² (λ_i λ_j)^(2L)
 ≤ Tr(C² T^(4L)).
```
The inequality is scalar AM–GM and uses no sign of B in position coordinates. When L=0 it is equality. The denominator stays Z_N. After expanding C², the upper is the actual original-period, signed separated **four-point** expectation from four consecutive short copy/reflection blocks, followed by one blank period remainder. Their total physical footprint 4da is fixed, not growing with the period. Substituting the exact S4 cycle of the padded window directly instead would generally give separating distances growing with N. The AM–GM step makes a uniform ordered-volume result possible.

For the pinned native scalar section with its original running normalization, a short B built of fixed smooth native packets with such clearance and exactly sampled physical translations fits this four-point test. Use short blocks with grid-exact end displacements and each native source at fixed physical relative position; a lattice translate of the whole block is allowed by the actual finite periodic law. Real geometric reflection gives B* with the fixed conjugated token. All four supports, including the bounded raw stencil on sufficiently fine meshes, are disjoint with positive clearance. The degree-four label and locality are those in the [source qualification](2026-12-02-pinned-trace-buffered-coarse-norm-qualification.md). The pinned [PublicWilson.Converges, lines 73–90](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/PublicWilson.lean#L73-L90) quantifies arbitrary arity and separated test; [HierarchyBridge.wilsonLimit, lines 44–56](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/HierarchyBridge.lean#L44-L56) identifies its original mixed ordered limit. Apply these to the fixed compact four-source pattern (expanded into finitely many separated tensor tests for signed differences). The actual fourth budget
```
S_F = [Tr(C² T^(N−4d))/Z_N]^(1/4)
```
therefore stays bounded in the ordered tail of qualifying pages. This is not a bound on a raw coincident fourth moment, arbitrary moving source geometries, or uniform cutoff convergence in all pages. Although L may be fractional for the allocation, 4L=N−4d is always an integer, so the compact four-copy majorant is an exact Wilson trace. No divisibility by four needs to be added to the compatibility of the original Wilson geometry. A normalized midpoint reflection shifts the relevant site reflection by an exact lattice link translation; when reflected blocks are fitted by these exact grid translations the compact four-source comparison is unchanged.

## 3. An actual part of the complete retained covariance

Place F and its native reflection in complementary equal two-cut halves, both supported with full clearance. Choose one marked midpoint event on a blank step and embed both short source windows into disjoint one-sided padded quarter-period operator windows without touching the marked step. For two fixed physical short windows with a true intervening blank gap, one can extend outward on the other sides on a sufficiently large compatible page and leave their source stencils unchanged. For an antipodal cut event between the packets, the other antipodal midpoint (if introduced) is integrated back without modification. Two source windows take Schatten exponent 4, the marked original step takes N, and any remaining blank exponent k>0 takes N/k via spectral calculus. Exact balance is Σ1/p=1. The resulting same-period normalized absolute marked trace is at most S_F² e^(−c m) (the reflected source has the same fourth envelope by parity/translation; otherwise use the product of its own two envelopes). By the exact reflected midpoint factorization this is
```
E_original[ 1_event |E[F|complete antipodal midpoint cuts]|² ] ≤ S_F² e^(−c m).
```
Where the complete two-cut marginals and the packet placements allow both F and another original G, Cauchy–Schwarz bounds the signed product of their conditional means on the same event by S_F S_G e^(−c m). Centered signed packets are allowed and unchanged. This controls a true subcomponent of the ambient retained covariance before any thermal-to-vacuum reduction. It also allows the same-period buffered compression comparison to use true fourth budgets instead of raw suprema for this two-window geometry.

The statement gives an unnormalized source-weighted error with uniform **ordered** envelope for each fixed compact packet geometry. Converting it to a small fraction of the full cut norm still needs a nonzero lower norm or a stronger relative comparison as separation grows. No decay of the typical retained conditional means, arbitrary mesh/volume schedule, unbalanced cut, or spectral gap follows. Local rare costs and finite off-contact four-point functions can hold in massless controls and do not constitute an infrared mechanism. The decisive remaining problem is the correlated **low-action** cut response, not finer rare thresholds.

[4,949 finite checks](2026-12-03-verify-four-source-midpoint-rare.mjs) verify the signed fourth-norm estimate and the weights in the positive rare-step trace comparison. They do not simulate Wilson or certify the low-action sector. Independent internal review checked the same-period trace cost and the compact four-source majorant; the fractional blank allocation keeps exactly the same proof.
