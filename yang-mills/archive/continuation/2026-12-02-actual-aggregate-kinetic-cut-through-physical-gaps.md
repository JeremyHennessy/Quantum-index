# A joint gauge-invariant kinetic cutoff works at every blank step through actual physical gaps

2026-12-02 UTC, obligation C/D1. The [balanced aggregate cutoff](2026-12-02-actual-balanced-signed-trace-aggregate-kinetic-cut.md) preserved the full signed trace at two carefully chosen cuts. This extends the **same physical joint cutoff** to every unmarked step in both real gaps, controls its actual low physical spectrum, and avoids any assumption on the signs of the compressed kernel. Neither the large-period limit nor a genuine physical gap is proved.

## Uniform normalized Schatten price for the discarded part

On the invariant slice let R=C^(1/2)ΠM with T=R*R, using the original isotropic Wilson coefficients and the positive midpoint factorization. For the full transverse slice of k links define Q as the joint representation projector onto S=Σ n_e(n_e+2)/(β+n_e+1)>Lk with large fixed L. At one actual kinetic step the [true high-electric form bound](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md), applied to all k marked links, gives

    D=R*Q R,     0≤D≤ε T_+,     ε≤exp(−c k).

Here T_+ strengthens those temporal action factors by a fixed small fraction, has nonnegative position kernel, and satisfies T_+≤T **pointwise**, not necessarily in operator order. This distinction is essential. The retained transfer T'=R*(1−Q)R is positive semidefinite and T'≤T in form order, whether or not its position kernel is pointwise nonnegative.

At N actual periodic steps set Z_N=Tr T^N. By minmax for compact positive operators and positive cyclic kernel comparison,

    ||D||_(S_N) ≤ ε ||T_+||_(S_N) ≤ ε Z_N^(1/N),
    ||T'||_(S_N) ≤ Z_N^(1/N).

The second bound in the first line compares N unchanged real kernels with N copies of the strengthened positive majorant, always at the same period. No term was bounded by a normalized ratio of two temperatures, a global inverse of T, or an off-regulator operator norm inserted naively into a thermal trace. Any step-dependent choice satisfying the same bounds can also be used in the telescoping argument below.

## Entire physical gaps, preserving the original normalization and sources

Use disjoint source windows of lengths ℓ_j with even integer p_j=N/ℓ_j, and leave their complete source stencils and kinetic steps untouched. Blank steps outside the source windows may all be edited. For each signed window K_j, pointwise |K_j|≤||F_j||∞ T^(ℓ_j), hence ||K_j||_(S_{p_j})≤||F_j||∞ Z_N^(1/p_j) by the even cyclic absolute comparison used in the [soft partial-color deletion](2026-12-02-actual-all-energy-soft-color-deletion-through-slab.md). Unmarked factors each take exponent N. These exponents sum reciprocally to one: the windows and the individual blank steps exactly fill the original period.

Telescoping all q selected blank steps and applying Schatten Hölder yields

    |unnormalized changed signed trace − original| / Z_N
           ≤ q ε ∏_j ||F_j||∞.

Use the same proof with the same blank steps and unmarked versions of all windows to get |Z'_N/Z_N−1|≤q ε. For qε<1 this gives a common nonzero normalization and relative control of each mixed or marginal expectation in the operator expression. Subtracting the product of the recomputed means costs O(qε/(1−qε)^2) times the product of the source envelopes, by applying the same bound with one source set to identity at a time. The original polynomial envelope for each finite complete physically normalized trace packet pays an arbitrarily high mesh power since q≤N=O(a^−1) and k≈a^−3 on the compatible fixed physical page. All comparisons are before the ordered volume limits. This result does not claim all source placements or all p_j are admissible; in particular pointwise kernel domination for signed windows was not used at a non-even exponent.

Every edited blank step can be taken with **the same** full-cut projector, producing powers of a single compact finite-rank physical transfer on each gap. Its retained midpoint sector has the spanning-tree Gauss rank bound from the balanced result. This extension must not be confused with partial-color deletion, which removes constrained subthermal configurations; it removes only the collective very high kinetic tail and pays both gaps and their normalizations even if they have many steps. The approximate gap operator can have a signed position kernel, so no claim of a classical conditional density or a monotone stochastic coupling is made.

## What the compressed transfer can and cannot certify about physical energy

Let Λ=||T|| and Λ'=||T'||. From pointwise domination of T_+ and positivity, ||T_+||≤Λ: bound the corresponding quadratic form using the absolute value of the test vector. Therefore 0≤T−T'≤εΛ I in operator order. The ordinary minmax principle yields

    0≤λ_j(T)−λ_j(T')≤εΛ     (zeros pad the retained list),
    (1−ε)Λ≤Λ'≤Λ,
    |λ_j(T)/Λ − λ_j(T')/Λ'|≤2ε.

For a paired mode of bounded physical energy M, with the mesh time a and eigenvalue at least exp(−aM) on either side, the other eigenvalue is positive for small a; the logarithm gives a difference O_M(ε/a) in physical energies. The nonzero eigenvalues of R*(1−Q)R coincide with those of (1−Q)RR*(1−Q), so this is a finite Gauss-sector Ritz comparison actually covering unknown low levels instead of pruning them. In particular a genuinely missing physical gap cannot be repaired by this cutoff, and a future uniform lower bound for the *first excited level* in the full retained sector would have to establish that lower bound independently; the compression yields no such bound. The rank is not uniform in physical refinement.

## Verification and falsification

The [fixture](2026-12-02-verify-aggregate-kinetic-cut-through-gaps.mjs) checks 384 signed periodic telescopes with changing normalization and 7,680 finite form tests using different, generally noncommuting positive errors. Independent internal review verified the Loewner, pointwise-kernel and Schatten steps, spectral pairing, fixed-page source timing and centering. No numerical Wilson simulation or novelty certification is implied.

A light transverse Maxwell mode survives any reduction that proves this grade of true low-spectrum preservation. A neutral gapless/log-soft component or physical hidden state also cannot be excluded by the comparison. The proof makes no quiet-field assumption, changes no loop normalization, and does not dismiss neutral collective means as a cutoff artifact. Rare high-electric loss is paid in the original normalization only; the typical magnetic interaction of the retained singlets is still unbounded at physical separation. This exhausts further high-electric cutoff refinements as a route to opening D1: the next mechanism must control that retained dynamics or a source-specific cancellation.
