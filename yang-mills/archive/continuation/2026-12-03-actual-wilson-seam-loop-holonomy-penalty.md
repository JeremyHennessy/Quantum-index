# A full Wilson seam pays actual loop-holonomy penalties

December 3, 2026. The exact conditional crossing partition admits a nonlinear comparison to its flat-endpoint value. For a set of well-separated short plaquette loops with nontrivial orthogonal holonomy, the **unnormalized conditional kernel** loses an exponential factor in the number of witnesses, uniformly in transverse volume at large beta. This is stronger than a deterministic small-angle or harmonic estimate. It is **not** a normalized signed covariance estimate: the seam partition and vacuum normalization must still be paid in the actual endpoint distribution.

## Actual twisted rotor kernel and exact strand expansion

Fix both endpoints U,V of a genuine normal transfer step of the full homogeneous Wilson action. The crossing unit quaternions q_s form a nearest-neighbour O(4) rotor with general orthogonal edge transports R_e=L_(U_e) R_(V_e^*) (using consistent edge orientations). With the endpoint spatial factors left unchanged and the scalar Boltzmann constants factored out, its crossing partition is
```
Z_R = ∫ exp[β Σ_e q_s · R_e q_t] Π_s dHaar(q_s).
```
Let Z_0 be the same integral with all transports identity. The [standard O(N) random-wire expansion](https://arxiv.org/pdf/1807.06564#page=15), Benassi–Ueltschi §6 Proposition 6.1, is obtained by expanding each edge exponential, labelling its n_e strands, and pairing the 2k_v incident half-edges at every site. Sphere moments assign each pairing the common factor [d(d+2)...(d+2k_v−2)]^(-1), d=4, and odd incidences vanish. The ordered transported contraction along a closed strand loop l yields Tr Hol_R(l) in place of the untwisted dimension d. Thus the exact ratio is
```
Z_R/Z_0 = E_0 Π_l [Tr Hol_R(l)/d].
```
Here E_0 is the positive **untwisted** graph-wire measure with loop fugacity d. Reversing strand orientation changes orthogonal holonomy to its inverse, hence leaves its trace invariant. The expansion is absolutely summable by the bounded edge action (or untwisted strand weights); the factors here may be negative, so no entrywise positivity of the twisted wire measure is inferred. In particular 0<Z_R/Z_0<=1. For a simple transverse cycle γ, the left/right quaternion representation gives Tr Hol_R(γ)/4=Re H_U(γ) Re H_V(γ). This follows by taking the trace of the real linear action q→A q B^*, for which Tr_R=4 Re A Re B.

## Uniform density of wire trials on packed short cycles

Use a finite family of simple short cycles (for example elementary plaquettes) of bounded length, mutually separated enough that their vertex sets and incident edge sets are disjoint. Call a cycle good in the wire occupation record if all its own edges have n_e>=c_0 beta and all its vertices have k_v<=C_0 beta. On the untwisted compatible even 3D torus, a positive fraction of these cycles are good except with probability exp(-c beta m) for m specified cycles, uniformly in volume at sufficiently large beta. The proof uses both tails, not a high-temperature expansion around beta=0.

For any set A of wire edges, the exact occupation generating function is the ratio of spin partition functions with beta multiplied by exp(±t) on those edges. The positive tilt is at most exp[beta(exp(t)−1)|A|] using q_s·q_t<=1. For the negative tilt put δ=1−exp(−t) and write
```
E_0 exp[−t Σ_(e∈A)n_e]
 = exp(−δ beta |A|) E_spin exp[(δ/2) beta Σ_(e∈A)||q_s−q_t||²]
 <= exp[−δ beta |A|+C δ |A|] .
```
The last inequality for small fixed t follows from FSS vector-gradient Gaussian domination plus auxiliary Gaussian integration, as in the [marked compact rotor estimate](2026-12-03-actual-extensive-wilson-mixed-orientation-response.md). The sites are not assumed independent. Chernoff gives exp(-c beta |A|) for any specified all-low set or all-high set, with suitable thresholds. A bad cycle has an own low edge or an incident high edge (choose the high threshold small enough relative to the chosen C_0 and bounded degree); separated cycles give distinct witnesses. If at least m/2 cycles are bad, one can specify at least m/4 all-low or all-high witnesses, after the harmless integer adjustments for small m. Union over the cycles and the bounded number of candidate edges per cycle costs only exp(C m). This proves the claimed exponential exceptional bound after beta large.

Given the full occupation record, further condition on every pairing outside a fixed good cycle's vertices. At a cycle vertex, conditional on any previously forced disjoint pairs there, the probabilities for one unpaired half-edge to have any specified free partner are between 1/(d Q) and d/Q, where Q is the number of available partner choices. To see this, compare two possible partners by the canonical two-pair switch, preserving every imposed disjoint pair. This bijection changes the number of closed strands by at most one, so the positive weight ratio lies between 1/d and d. The bound also holds after averaging over unspecified pairings elsewhere. It does not assume vertex pairings independent.

Count possible exact once-around circuit strands using one labelled wire on each cycle edge. On a good occupation record, forcing the corresponding pair at each of the boundedly many cycle vertices has probability at least c beta^(-length). There are at least c beta^length possible strand choices, so the expected count N_gamma is bounded below by c. For two distinct such strands their wires must be disjoint; force two disjoint pairs per vertex in sequence and use the same comparison for the remaining choices. This bounds E[N_gamma(N_gamma−1)] and E N_gamma above by constants (each available degree is of order beta, and the number of strand choices is O(beta^length)). These estimates hold uniformly under all outside pairings and the fixed good occupation record. The second-moment inequality therefore gives
```
Pr(N_gamma>=1 | n, all pairings outside gamma vertices) >= p_*>0 .
```
A trial concerns an actual isolated once-around strand, not an occurrence of that geometrical path as part of a longer loop.

## Multiplicative absolute kernel loss and exact scope

Suppose the m separated test cycles satisfy |Tr Hol_R(γ)/d| <= 1−η for a common η∈[0,1]. In any wire sample the absolute product of all holonomy factors is at most the product of (1−η) over the good test cycles on which a once-around strand occurs. The indicator of such occurrence on a cycle is measurable in its own vertex pairings given counts. Conditional on the count record, take conditional expectations one cycle at a time; other factors are measurable outside that cycle's vertices and each good cycle has success probability at least p_*. This yields at most (1−p_* η)^(number of good cycles) for the conditional expectation. Averaging the exceptional counts gives
```
0 < Z_R/Z_0 <= exp(−c η m) + exp(−c beta m) .
```
For a single fixed short cycle the sharper form 1−c η follows directly by its good count probability and the same pairing bound. All statements concern the actual original full-coupling compact normal step at fixed endpoints, with a purely auxiliary untwisted wire measure used for comparison. These are not expansions in small beta. They do not assume transverse edge fields are simultaneously gauge-diagonal, nor infer an unweighted partition conclusion from a signed operator norm.

On the [actual typical endpoint condition](2026-12-03-actual-wilson-typical-covariant-floor.md), the good anchor pairs supply separated short loops whose imaginary left holonomy has length at least c/sqrt(beta). Choose one loop per good anchor (or a further fixed-density separated packing to disjoin the witness halos). Since |Re H_V|<=1, these have η>=c'/beta, independent of the other endpoint. Thus the comparison with the flat kernel can have an extensive absolute loss even on source-weightedly typical endpoints. What remains is the cancelling bulk normalization: both the diagonal and off-diagonal seam kernels can have extensive loss, and their ratio in the actual stationary or finite-period Gibbs operator does not follow from an upper bound against the common flat value. No source-weighted signed trace gap or native stress-trace inverse moment is claimed. The next useful comparison must retain a meaningful **relative** twisted-kernel loss or prove an actual physical source estimate using these witnesses. Internal independent review checked both the moment proof and the conditional pairing/cycle argument. [3,675 finite checks](verify-wilson-seam-loop-holonomy-penalty.mjs) support the label switches and trace algebra; classical wire expansions and reflection bounds are prior tools.
