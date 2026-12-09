# The raw predictor budget saturates on gauge redundancy; orbit alignment removes it exactly

December 9 UTC · Track A C/B/D1. The preceding [native predictor budget](2026-12-09-native-predictor-affinity.md) uses all quaternion chords in a fixed output frame. On an actual one-step Wilson pair with one freely rotatable interior site anchoring a nonloop output link, that budget is asymptotically the **entire** source variance even if the physical orbit signal is unchanged. The loss is not an interacting obstruction. We prove a stronger bound on the exact physical retained read, using the original compact map and a boundary-pinned forest of output links. No approximation of the native source or the terminal law is made.

## 1. The exact read is an orbit read

Write \(\Gamma_j=SU(2)^{V_j}\), with action \((gU)_{uv}=g_uU_{uv}g_v^{-1}\). Let \(F\) be a real, gauge-invariant normalized insertion as in the prior note. Let \(H\) comprise any fixed set of fine links, with its induced gauge action; the trivial \(H\) is allowed. Since the terminal Wilson law and \(F\) are invariant, \(E(F\mid H)\) has an invariant version: each gauge translate is again a version, so average over the compact gauge group. The centered \(F^\circ=F-E(F\mid H)\) is invariant.

The actual StepData kernel is equivariant under each fine gauge and its restriction to the embedded coarse vertices. This is checked directly from the [pinned frame and branch formula](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L102-L184) as follows. Travel gains two endpoint rotations. An axial cost, face chord or closed via chord becomes conjugated at its original base, so eligibility and the branch tests are invariant. Root-normalized frames transform by the center gauge on the left and the chosen point gauge inverse on the right. The minimizing branch transforms by its admitted uniqueness: the normalization is preserved and the score is unchanged by that bijection. In the [actual connector](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L29-L72) the inside endpoint factors cancel; each connector value gains the same two coarse rotations. The predictor cost is invariant if both predictor and connector are rotated accordingly. The unique-minimum branch and the fallback point rule are thus equivariant at each fixed tag; both site and bond tag masses are invariant. Finally the central noise transforms by conjugation at the left vertex and has invariant law. Iterating gives joint equivariance; fine-to-coarse restriction is onto by the injective embedded vertices. Thus \(E(F^\circ\mid Y)\) is a function of \(Q(Y)=[Y]\), the compact output orbit, up to null sets. We use the same gauge-invariant native source; nothing is discarded by passing to the orbit. Earlier exogenous noises need only the equivariance **in law**; do not assume pathwise unchanged kicks under a rotation at all depths.

## 2. A physical upper bound with no cost for pure gauge shifts

Use the same conditional replica and shared exogenous seeds \(S\) as before, for arbitrary terminal depth. For a pair \(P,P'\) of actual predictions and any fixed \(g\in\Gamma_m\), equivariance of the last noise makes the orbit output distributions from \(gP'\) and \(P'\) identical. Affinity increases under the projection \(Q\): apply conditional Cauchy–Schwarz to the two raw densities relative to Haar and integrate. Hence the actual orbit affinity is at least
\[
 \mathcal A_{\rm align}(P,P')=\sup_{g\in\Gamma_m}
 \prod_{e}\frac{Z_1\big(\lambda\sqrt{1-|P_e-(gP')_e|^2/4}\big)}{Z_1(\lambda)}.
\]
The supremum equals that over a fixed countable dense set by continuity; there is no measurable-selection assumption. Conditioning on \(H,S\), repeat the previous posterior pair argument on the orbit channel, dominated by projected Haar, and then project back to \(Q(Y)\). This gives
\[
 \|E[F^\circ\mid Y]\|_2^2
 \le \tfrac12 E[(F-F')^2(1-\mathcal A_{\rm align}^2)]
 \le \tfrac12 E\!\left[(F-F')^2
       \min\!\left\{1,\frac{\lambda M(\lambda)}2\,D_{\rm orb}^2\right\}\right],
 \qquad D_{\rm orb}^2=\inf_g\sum_e|P_e-(gP')_e|^2.
\]
The first bound is never weaker than the previous unaligned affinity bound; it is exactly zero on a pair of identical orbits. For covariance of two centered reads apply Cauchy–Schwarz to their respective improved budgets. This is not a comparison of bare link readouts.

An explicit **localized** cost works without a global gauge fit. Mark every vertex adjacent to an output edge that is unchanged by the conditional fine resampling cone. Use these vertices as separate roots of a spanning forest, adding one root in any component without one. Such a forest is obtained by growing trees without joining two root components. For \(P\), let \(W_u\) be its exact path product from the root of \(u\) to \(u\); define \(W'_u\) for \(P'\). Then
\[
 D_{\rm orb}^2\le \sum_{e=(u,v)\notin T}
  |W_uP_eW_v^{-1}-W'_uP'_e(W'_v)^{-1}|^2 .
\]
Indeed \(W\) and \(W'\) gauge-transform the respective fields to identity on all forest edges, and by bi-invariance this is the cost of one relative alignment. Every unchanged edge has two marked endpoints and still has zero cost even if excluded from the forest. Other terms are exact closed holonomies or transports between fixed roots. This formulation inherits the original refinement-uniform output cone; it retains cross-root, global winding and noncommuting relative information, and does not assume the terms are small. Classical maximal-tree coordinates are not new (see, for example, [the independent-holonomy construction in Phys. Rev. D 109, 094501](https://doi.org/10.1103/PhysRevD.109.094501)); the application here is the source-weighted exact Wilson-channel comparison and the saturation below.

## 3. Strict falsification of the unaligned mechanism on the actual law

Consider a single admitted blocking step. Choose a fine embedded coarse vertex \(u\) that is incident to no link conditioned in \(H\), and an output edge \(uv\) with \(u\ne v\). At this one step the shared pre-final seeds sample only the tags. At any fixed tag seed the predictor is pathwise equivariant under a fine gauge supported at \(u\), by the exact branch argument above. The conditional law of \(X'\) given \(H\) is invariant under that gauge even after normalizing by any nonnegative gauge-invariant source weight. In particular in the weighted replica integral with fixed \(H,S,X\), the weight \((F(X)-F(X'))^2\) is unchanged. Average only the second copy over a Haar rotation at \(u\): the quaternion on \(uv\) becomes Haar, regardless of the other links. This is a symmetry of the actual conditioned Wilson law, not a replacement Haar model for the joint predictions.

In the unaligned affinity squared, ignore all edge factors except \(uv\) (all are at most one). In that gauge average the surviving factor is at most \(L(\lambda)\le C\lambda^{-3/2}\) for \(\lambda\ge1\), where \(L\) is the one-link Haar mean of this factor. To see the rate, with \(c=\sqrt{1-d^2/4}\), monotonicity and positivity of \(M\) on \([1/2,\infty)\) give
\[
 \log Z_1(\lambda)-\log Z_1(\lambda c)
 \ge M(1/2)\lambda\min(1-c,1/2)\ge M(1/2)\lambda d^2/16.
\]
Use \(d=2\sin(\theta/2)\ge 2\theta/\pi\) and the Haar radial density \((2/\pi)\sin^2\theta\), and bound the resulting Gaussian radial integral. Therefore the earlier raw upper bound \(B_F\) itself obeys
\[
 (1-C\lambda^{-3/2}) E[\operatorname{Var}(F\mid H)]\le B_F\le E[\operatorname{Var}(F\mid H)].
\]
The constant is independent of fine volume, coupling in the conditional prior and source scale. This is a lower bound on the **error budget**, not on retained correlation or the physical spectral measure. It applies even where the physical orbit difference vanishes; nearby gauge orbits can pay arbitrarily small aligned cost while the raw bound charges unrelated frames. Do not extend this saturation proof to multi-step fixed seeds; only the orbit upper bound above holds at arbitrary depth.

## 4. What this leaves

The new bound removes a concrete false obstruction in testing typical nonflat pairs. It also leaves the physical obstruction untouched: even equal individual plaquette traces can coexist with opposing relative holonomies. For SU(2), the two-loop packets \((i,i)\) and \((i,j)\) both have zero individual normalized trace, but their commutator traces are \(1\) and \(-1\). Local scalar curvature moments therefore cannot replace simultaneous transported loop information. Coherent curvature and winding are retained, rare pair weight remains the original squared source difference, and no tiny raw perimeter amplitude is divided away. Maxwell and logarithmically soft comparators can still transmit gauge-invariant slow modes; extensive gapped systems, hidden states and magnetic signs are not excluded. Neither this estimate nor the previous one controls the surviving exterior contribution or the complete signed two-source spectral measure. No inverse-5/2 moment or common gap is established. Next: control the source-weighted relative holonomy differences in the original compact Wilson conditional law, not their separate traces, and pay the exterior mean separately.

[Fixture](verify-native-orbit-predictor.mjs): 480 noncommuting rooted-forest/near-orbit examples and 1,920 exact-orientation-to-tolerance edge checks; 14,400 finite quotient-affinity comparisons and 600 posterior checks; 69 group controls; 11 independent angular quadratures for the one-link rate up to \(\lambda=1024\). Numerical checks support the proof, not a separate referee or a continuum simulation.
