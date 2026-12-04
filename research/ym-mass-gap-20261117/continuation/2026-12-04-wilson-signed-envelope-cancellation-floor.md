# Optimal local signed-envelope tradeoff for a compact Wilson plaquette

December 4, 2026 UTC. Track A C/D1. After [positive swap connectivity](2026-12-04-wilson-raw-hyperbond-crossing-obstruction.md) and [temporal alignment](2026-12-04-wilson-temporal-gauge-swap-locality-tradeoff.md), test whether allowing *signed* occupied weights while increasing the swap-invariant empty weight creates a useful local expansion. The result below is for the actual one-plaquette SU(2) Wilson law with unrestricted gauge coordinates and for its independent copies on disjoint plaquettes. It bounds the cost of using absolute weights, not the signed physical covariance.

## Exact signed normalization

Let w=e^(-βD), D=h(P_U)+h(P_V), h(g)=1-Re g, under product probability Haar reference on the eight links of two copies of an elementary face. A partial exchange selects which of the four link pairs to swap. There are eight masks up to global complement, since the two-copy weight is symmetric under simultaneously swapping the whole face. Write u_i for the eight weights on this orbit, M for their maximum, S for the sum of all remaining weights (ties counted with multiplicity). Every orientation has the same Haar integral. For an arbitrary nonnegative measurable swap-invariant empty weight c, write w=c+(w−c) exactly. Set
```
Z=∫w=(∫M+∫S)/8,   E=∫c,   A=∫[c+|w−c|].
```
A is the total variation mass of the two signed sectors, not the signed partition. Assume E finite. If this expansion is made on any finite lattice, before taking absolute values the signed component switch of [the positive case](2026-12-04-wilson-raw-hyperbond-crossing-obstruction.md) still applies with any swap-invariant c_p. After summing signed configurations it represents the same independent-copy centered pairing of the complete source, with no triangle inequality or source truncation in the switching identity. For this bare local mechanism no guarantee of convergence after regrouping is implied. The underlying two-copy connectivity device is classical; cf. [Gandolfi](https://arxiv.org/abs/1804.04247).

## The amount that can be saved before signs must cancel

Pointwise on a face orbit,
```
Σ_i |u_i−c| ≥ M+6c−S,
A ≥ Z+(7/4)E−(1/4)∫S,   A ≥ 2E−Z.
```
The maximum contributes at least M−c and each other orientation at least c−u_i. The first bound is an equality when the second-largest weight is ≤c≤M. The second bound follows directly from |w−c|≥c−w; it is an equality when c≥M. These are sharp on the actual orbits. For example c equal to the second-largest has A−Z and E both of order at most ∫S, while c=M takes exact values E=8Z−∫S, A=2E−Z. Each interpolant between the second-largest weight and M realizes equality in the first bound.

For each proper nonempty mask choose a plaquette vertex incident to exactly one swapped edge; such a transition exists around the cycle. Perform a Haar gauge transformation at the vertex on V alone. Original w is invariant. In one hybrid plaquette the gauge appears in exactly one factor, so the hybrid is Haar even after fixing the original pair as reference. This does not presume independence of the two hybrid costs. Their other cost is nonnegative, hence
```
∫min(w,u_i)/Z ≤ E_W ∫ min(1,e^(−β[h(g)−D])) dg
                ≤ C E_W (D+β^(-1))^(3/2) ≤ C β^(-3/2).
```
The Haar radial density for h is (2/π)√(h(2−h)) on [0,2]. Splitting its integral at D gives the middle bound; for the last use the exact original law: one independent Haar link can be integrated to make the loop Haar, the Boltzmann factor is exp(−βh), and the paired normalized thermal moments are O(β^(-p)) for each fixed p by this density. Haar orientation changes reduce each pair to one of these nontrivial masks. S is bounded by the sum of pairwise minima because comparing the maximum alone already sums S.

Consequently ε_β=∫S/(4Z)=O(β^(-3/2)) independently of c. Let q=E/A be the empty probability in the absolute-weight law and s=Z/A its mean sign. Then
```
s ≤ 1−(7/4)q+ε_β,   q ≤ 8/15+O(ε_β).
```
For the second bound, if E≤8Z then A≥(15/8)E−ε_β Z; otherwise A≥2E−Z≥(15/8)E. Divide by A≥Z. Both are asymptotically sharp: interpolating c between the runner-up and M gives the entire limiting line s=1−7q/4 on 0≤q≤8/15. If the empty probability stays bounded away from zero on each of k independent faces, the full mean sign is at most (1−δ)^k for some fixed δ>0 at large β. This controls the local strategy even when the empty envelope is chosen optimally and needs no assumptions about positivity of the occupied term.

## What must be preserved after this falsification

On disjoint spectator faces not meeting the insertion, the **signed** integral factor Z cancels from the numerator and denominator of every normalized source expectation, regardless of c. This cancellation holds for any signed source on the remaining system with its original physical normalization. It explains why the exact sum can work despite a poor global absolute sign diagnostic. The test rules out neither local/block resummation nor source-dependent signed estimates on a connected isotropic lattice. The disjoint benchmark does not contain the collective neutral dynamics; the estimate cannot be ported to overlapping plaquettes by multiplying the errors. No suppression of the original normalized stress trace, physical inverse moment, or gap follows.

Retire the local signed-envelope plus absolute-weight route rather than retrying the same exchange partition in another chart. Next, use a genuinely connected **magnetic transfer** mechanism: test source-local cancellation after physical compression at near-equal energies without replacing the signed source by an absolute envelope or using a global thermal purity premise. Keep the massless Maxwell and logarithmically gapless controls; no inference about either follows from an isolated plaquette.

Independent internal referee verified the orbit inequalities and sharpness, gauge averaging, and exact thermal moment dependency. [Fixture](verify-wilson-signed-envelope-cancellation-floor.mjs) makes 196,608 exact orbit checks, including a direct equality test and the pair-overlap inequality. The thermal estimate itself is analytic.
