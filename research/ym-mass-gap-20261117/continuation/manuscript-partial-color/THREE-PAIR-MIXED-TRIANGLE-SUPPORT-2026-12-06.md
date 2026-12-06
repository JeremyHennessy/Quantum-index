# A mixed pair–triple relation localizes on a triangle, not two edges

December 6, 2026 UTC · Additive Track B certificate. Equal SU(2) highest weight n on all six carriers, inclusive cutoff K=floor(n/4) for both cut types. This is about dimensions of intertwiner subspaces, not physical transfer energies.

Let P_F be the sum of the actual orthogonal soft ranges associated with a set F of unordered pair cuts; let W be the sum of all ten soft complementary-triple ranges. The question is the least support of a nonzero image in P_F ∩ W, not whether cut-slot vectors admit trivial repeated representations.

**Result.** At n=8, K=2, a triangle of three pair cuts is the unique three-edge support type (up to carrier permutation) admitting a mixed image. The intersection has dimension two and carries sign ⊗ standard under S₃ on the triangle and S₃ on its complement. Every support of at most two pairs has zero intersection. At n=5,6,10,12 no three-edge support admits a mixed image. Thus the small-grade global defects have different localization properties; the sign-only exclusion at n=24 does not extend to vector-valued support by merely preserving orthogonality to a compatible triple.

## Characteristic-zero bounds

Write q=floor(K/2), k for the largest integer ≤K of parity n. Each pair range has dimension R₂=(n+1)(q+1)²−q(q+1)(q+2)/2; each triple range has dimension R₃=binom(k+3,3). Disjoint pair intersections have dimension J₂=(q+1)(2q²+4q+3)/3; a perfect matching's three-fold intersection has dimension J₃=(q+1)³−q(q+1)(q+2)/2. These are the finite Clebsch–Gordan counts used [previously](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md); they can also be obtained by summing over allowed intermediary highest weights. Overlapping pairs have zero intersection: the common bracket polynomial would have both relatively prime determinant factors to exponent n−q, exceeding carrier degree n at their shared leg. This does not assert higher independence.

For a support F with ≤3 edges and d disjoint edge pairs, the rank of P_F+W is bounded above by
\[
 |F| R_2 + 10 R_3 - d J_2 + {\bf 1}_{F\text{ a perfect matching}} J_3.
\]
Each disjoint pair of slots contributes a kernel subspace by placement of +u and −u. With two such relations on three slots their graph is a path: the leaf slots force independence. With three such relations the graph is a triangle on three slots; the only dependence among these kernel subspaces is an oriented cycle with one common vector in the three ranges. This gives the J₃ correction. The same bound without 10 R₃ applies to P_F. The five three-edge simple graphs are a perfect matching, wedge plus isolated edge, triangle, three-edge star, and length-three path. The two two-edge types are disjoint and overlapping.

## Exact finite certificates

| n | Triple only | Two disjoint | Two overlapping | Three matching | Wedge + edge | Triangle | Star | Path |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 | 40 | 51 | 52 | 56 | 56 | 58 | 58 | 57 |
| 6 | 10 | 23 | 24 | 29 | 29 | 31 | 31 | 30 |
| 8 | 100 | 160 | 166 | 186 | 187 | **197** | 199 | 193 |
| 10 | 100 | 176 | 182 | 210 | 211 | 223 | 223 | 217 |
| 12 | 100 | 192 | 198 | 234 | 235 | 247 | 247 | 241 |

Each column after “Triple only” includes all ten triple cuts. Apart from the bold entry, ranks meet the independent upper bound at both primes 1009 and 1013. Saturation and triple-only rank imply P_F∩W=0 there. For the bold entry, exact characteristic-zero computation gives rank(P_F)=99, rank(W)=100, rank(P_F+W)=197, hence dim(P_F∩W)=2. The apparent deficit is genuinely mixed; none of the three pair slots alone nor their selected pair sum is responsible for it.

The executable [fixture](verify-three-pair-mixed-support.mjs) generates the bracket basis separately for each cut. Carrier order starts with that cut's designated side; noncrossing bracket diagrams with no more than K crossing strands at the cut lie in its admitted range because each crossing contributes at most one defining highest-weight unit. The full noncrossing diagram basis is independent, and the selected count agrees with the exact multiplicity formula, so the selected diagrams are a basis of the cut range. Restoring carrier order can change the global sign of a column but not its span. Exact integer coefficients are computed in the dense chart fixing carriers 5 and 6 (one-based) at (1,0),(0,1), keeping the others (1,tᵢ). Generic projective pairs can be moved to those points by an SL₂ lift; rescaling each carrier changes a fixed-multidegree invariant by a nonzero factor, hence restriction is injective in characteristic zero. With one factor [ij] = tⱼ−tᵢ on the affine chart and exact known orientation on fixed carriers, every column is homogeneous of total chart degree 2n. Thus the first three exponents encode the fourth uniquely, with base 64 sufficient for all executed grades. Nonzero modular minors give characteristic-zero lower bounds; they do not decide the shortfall. For the shortfall and symmetry ranks, fraction-free BigInt column elimination uses nonzero scaling and rationally invertible column operations, removing only common content or zero entries.

## Symmetry of the localized mixed directions

Both spans are invariant under the separate S₃ actions on the two triples. For each central Reynolds idempotent E, E(P_F∩W)=E(P_F)∩E(W): its images are contained in the corresponding spaces and its image is its fixed space. The projector for a one-dimensional character is computed by an integer six-term signed or unsigned sum; the omitted factor 1/6 does not affect rank. Permuting bracket endpoints also contributes the actual bracket-orientation sign, independently of the averaging character.

| Projector | rank E(P_F) | rank E(W) | rank E(P_F+W) | intersection |
|---|---:|---:|---:|---:|
| None | 99 | 100 | 197 | 2 |
| Triangle S₃ trivial | 9 | 13 | 22 | 0 |
| Triangle S₃ sign | 24 | 21 | 43 | 2 |
| Complement S₃ trivial | 18 | 13 | 31 | 0 |
| Complement S₃ sign | 15 | 21 | 36 | 0 |

The triangle side therefore acts by the sign scalar on the complete intersection. On the other side both one-dimensional types are absent, so the 2D representation is its standard representation. The compatible triple is still orthogonal to P_F by the triangle inequality; the two mixed directions use the other triple cuts. This is a direct negative control on extending the scalar-permutation exclusion to subspaces invariant only under the support stabilizer.

## Verification, attribution and limitation

80 two-prime rank cases and 15 characteristic-zero ordinary/Reynolds rank cases were run. A separate internal mathematical review checked the kernel correction, affine-chart certificate, exact-versus-modular distinction, and symmetry inference. An optional n=24 three-edge scan was stopped without a result and is not used. Earlier n=24 two-edge ranks are unchanged. The noncrossing basis and equal-label Segre cubic are classical, as in [Howard–Millson–Snowden–Vakil, noncrossing basis theorem and invariant-ring presentation](https://arxiv.org/abs/0909.3230); a presentation of the invariant ring does not supply these selected mixed-image ranks or the stabilizer types at a moving cutoff. This comparison does not complete a novelty audit. No conclusion at growing degree, on full-family asymptotic rank, original priority, or on physical energies follows. Manuscript readiness remains B and the frozen manuscript is unchanged.
