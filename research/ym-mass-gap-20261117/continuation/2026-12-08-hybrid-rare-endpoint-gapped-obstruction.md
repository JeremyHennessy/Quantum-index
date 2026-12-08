# Good thermal and vacuum tails do not control the hybrid endpoint, even with a uniform gap

December 8, 2026 UTC · Track A C/D1 · **falsification of a proposed inference, not a Wilson counterexample**. The [actual Wilson thermal-core comparison](2026-12-08-wilson-thermal-core-bridge-likelihood.md) leaves a hybrid second-endpoint tail. An attractive next proof was to combine local exponential tails in the original periodic state and the vacuum with positivity and a bounded heat trace. A three-state positive reversible transfer disproves that step, even with a uniformly gapped physical Hamiltonian, a bounded core likelihood, a fixed original physical period, and dimension three. The failure persists for physical periods growing slower than log(1/a).

## The transfer and the physical clock

For integer L≥8 put a=ε=2^(−L). Label the states A (unobserved precursor), B (high local price), and C (vacuum-dominated). On this **single** family take the positive-rate generator Q in the convention P=I−aQ, using the rates
```
A→B=1,          A→C=ε²,
B→A=ε²,         B→C=L,
C→A=ε⁶,         C→B=Lε².
```
The diagonal is the sum of the exit rates and off-diagonal entries of Q are minus the rates. Detailed balance holds with π proportional to (ε⁴,ε²,1). All entries of P are strictly positive: a is small enough for its diagonal as well as the nonzero rates. Let `S = diag(sqrt π)`, `T=S P S^(-1)`. It is real symmetric, entrywise positive, and its normalized vacuum is `sqrt π`. This is the usual reversible ground-state conjugation (compare the [symmetric-chain construction in Lemma 4](https://arxiv.org/pdf/1609.09160#page=20)); here it follows directly from the given rates.

The symmetrized Q has diagonals 1+ε²,L+ε²,Lε²+ε⁶ and off-diagonal magnitudes ε,Lε,ε⁴. Its off-diagonal operator norm is bounded by the maximum row sum, at most (L+1)ε+ε⁴<1/8. Its vacuum eigenvalue is 0 by the stochasticity and reversibility. The two other eigenvalues therefore lie above 7/8 and below L+1. In particular T is positive definite, its top eigenvalue is 1, and the physical transfer Hamiltonian `−a^(-1) log T` has gap ≥7/8 at every page. Also `1≤Tr T^N≤3` for every positive N. Thus even the global thermal trace is not a growing-dimension obstacle in this comparator.

Use half physical period τ≥1 with m=τ/a integer and original N=2m. The actual periodic one-slice law is `π_N(i)=P^N(i,i)/Z_N`; the diagonal similarity removes S. The equal-arc periodic joint law is `μ(i,j)=T^m(i,j)^2/Z_N`, with both marginals π_N. The actual hybrid is `ν(i,j)=π_N(i)P^m(i,j)`, not a product of hand-picked marginal distributions. Its symmetrization is ν_s. Measure X(i)=L·1_{i=B} at the two endpoints, using the same X everywhere.

## Original and vacuum tails are paid; the hybrid tail is not

Vacuum π(B)≤ε². Write d_i=P(i,i). For the periodic law, start the original chain from B and count returns at N. No exit costs d_B^N≤exp(−2τL). If the first exit is to A its probability is at most ε²/(L+ε²). If the first exit is to C, reaching B afterward requires leaving C in the remaining N steps, an event of probability ≤N a(Lε²+ε⁶), by a union bound on the exit from C. Since Z_N≥1,
```
π_N(B) ≤ exp(−2τL) + ε²/(L+ε²) + 2τ(Lε²+ε⁶)
       ≤ 4τ L ε²,   τ≥1.
```
In the opposite direction, `π_N(A)≥d_A^N/3` because not leaving A suffices for a return and Z_N≤3. For a path going from A to B in m steps, allow exactly one A→B move and restrict it to the last `ell=floor((2aL)^(-1))` steps. For each j=0,…,ell−1 the path has weight `a d_A^(m−1−j) d_B^j`; these events are disjoint. Since ell≥1/(4aL), d_A^m≥exp(−2τ(1+ε²)) and d_B^ell≥exp(−2), this gives
```
ν(Y=B) ≥ π_N(A) P^m(A,B)
       ≥ exp(−6τ(1+ε²)−2)/(12 L).
```
The logarithmic lower bounds used here follow from log(1−u)≥−2u for 0≤u≤1/2. They apply to the same actual P for the original period and the hybrid.

For fixed τ, and even for τ=o(L), the original and vacuum laws therefore have uniformly bounded E exp(θ X) for any fixed 0<θ<2 log 2, whereas the hybrid second endpoint has E exp(θ X)→∞ for **every** θ>0. At fixed τ even E X^p diverges for every p>1. The origin is concrete: a precursor thermally present with probability bounded below at fixed τ has extremely small vacuum probability. The hybrid can leave it once near the end of the half-period, visit B for only O(1/L) physical time and not pay for a return; the periodic observation requires that return. The first local mark X=0 cannot distinguish A from C. The distinction is not remedied by knowing their combined one-slice price distribution.

## The projected likelihood also fails, even though the core ratio is bounded

Let the observed event H be that **at least one** endpoint has X=L. This is exchange-invariant and measurable in the two local prices. We have μ(H)≤8τLε² and ν_s(H)=ν(H)≥ν(Y=B); μ(H^c)≥1/2, so the projected likelihood on the one-cell thermal core is at most 2. For the other cell, its contribution to the second likelihood moment is exactly
```
ν_s(H)^2/μ(H) ≥ c exp(−12τ(1+ε²))/(τ L³ ε²) .
```
This tends to infinity at fixed τ and at τ=o(L). Any richer observed sigma field containing H has at least as large a second likelihood moment by conditional Jensen. The obstruction is not the crude use of a global partition ratio, and adding global trace control does not cure it. Conversely, it does not assert that taking the period large *before* increasing L would fail or that the original Wilson construction exhibits this precursor.

The [earlier genuinely gapped thermal scattering control](2026-12-07-scalar-thermal-scattering-gapped-control.md) forbids dropping a soft-frequency cutoff at fixed period; this control is distinct and acts already at the **rare local price conversion** before any Bohr cutoff or stress interpretation. The actual Wilson core bound still stands. The direct next paths are a Wilson-specific conditional positive-time estimate ruling out this sort of hybrid feeding, or an independent full-source comparison in the original law avoiding that hybrid endpoint. Neither Maxwell nor hidden-state controls are bypassed, and the complete trace inverse-5/2 moment and mass gap remain unproved.

**Verification:** [Executed 300-bit outward-rounded dyadic matrix-power fixture](verify-hybrid-rare-endpoint-gapped-obstruction.mjs), 594 exact chain checks, 500 certified orbit/bound comparisons, and 100 rare-event checks for L=8,…,34. At τ=1, for L=8/16/24/32 the computed lower bound on the local squared-likelihood moment from the rare cell alone is approximately 1.43 / 2.08×10^4 / 5.81×10^8 / 2.10×10^13. The analytic inequalities establish the infinite family; numeric examples are for orientation. An initial diagnostic expression mixed fixed-point scales in reporting these numerical lower bounds; it was corrected before the successful run, and the final checks compare homogeneous units. Separate mathematical referee pending. No change to frozen manuscript or physical claim.
