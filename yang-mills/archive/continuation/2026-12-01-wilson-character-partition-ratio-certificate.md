# Actual Wilson partition ratios by character truncation: relative errors and retained rank

**December 1.** This extends the [positive character cutoff](2026-11-30-character-cutoff-transfer-spectrum.md) from operator-norm comparison to unmarked periodic and open partition ratios. It gives a certified form of approximation of the ratios, not their values or a useful direct matrix computation.

## Trace errors from positive kernels rather than dimension

At a fixed connected spatial regulator with E links, truncate each temporal face at twice-spin D, keeping the magnetic multipliers exact. Let the uniform pointwise relative one-link error be at most ε<1, so q_-=1−ε, q_+=1+ε and the truncated one-link kernel is positive pointwise. Multiplying E factors and applying the genuine vertex-gauge averaging gives physical kernel bounds q_-^E T(X,Y)≤T_D(X,Y)≤q_+^E T(X,Y). Both are actual integral kernels on the same physical spatial space. Closed path integration for Z_j=Tr(T^j) and open integration with the same positive endpoints O_j=⟨v,T^j v⟩ give

    q_-^(Ej) ≤ Z_D(j)/Z(j) ≤ q_+^(Ej),
    q_-^(Ej) ≤ O_D(j)/O(j) ≤ q_+^(Ej).

There is no general control of trace from the earlier operator-norm error alone. The relative bound here instead uses a finite product of positive path weights, including the periodic diagonal, and loses no explicit trace dimension factor. The retained nonnegative harmonic blocks also give T_D≤T in Loewner order; separating eigenvalue lists by min–max improves the upper Z_D/Z to 1. This upper does **not** automatically apply to O_D/O for powers j>1. A positive-entry finite PSD counterfixture: B=[[2,2],[2,5]], A=B+(1,−1)(1,−1)^T≥B, positive v=(2,1); then ||Av||²=113<117=||Bv||².

For purity P=Z_(2k)/Z_k² and mixed overlap A_mix=O_(2b+k)/(O_(2b) Z_k), put D subscripts on all truncated quantities and use the same endpoint weights. The enclosures are

    q_-^(2Ek) P_D ≤ P ≤ q_-^(−2Ek) P_D,
    (q_-/q_+)^(E(2b+k)) A_mix,D ≤ A_mix
       ≤ q_+^(2Eb) q_-^(−E(2b+k)) A_mix,D.

A conservative log bound for the mixed ratio is E(2b+k) log(q_+/q_-). Actual interval computation would still need certified truncated partitions. These bounds are for unmarked positive partition functions; subtracting two signed noisy observables is not a relative-likelihood approximation to their difference.

## A direct pilot-scale bound and dense rank obstacle

With [the Bessel series](https://dlmf.nist.gov/10.25), I_j(β)≤(β/2)^j/j! · exp(β²/[4(j+1)]). For a uniform one-link character truncation, positivity of c_j=I_j−I_(j+2) and |χ_j|≤j+1 give the safe bound ε≤exp(β)Σ_(j>D)(j+1)I_j(β). At J=D+1, freeze the exponential factor at J and sum the remaining majorant geometrically with ratio bounded by β(J+2)/(2(J+1)²) when less than one. At the tested L=4, β=2.5, E=192, with k=12 and b=7 transfer steps, D=16 yields ε about 3.23×10⁻¹¹ and conservative mixed log width below 3.22×10⁻⁷, passing a nominal ppm truncation budget. D=15 does not pass this particular upper-bound screen. The numerical values describe the analytical upper bound, never observed physical purity.

But the retained rank is already at least (D+1)^(V/2+L²): on all z-slices take edge-disjoint xy checkerboard elementary loops, V/2 of them on even L. In addition take the L² edge-disjoint straight z winding loops. Haar makes the separate loop holonomies independent, and their characters are orthonormal. Products formed by independently choosing a spin j=0,…,D on each loop lie in the retained gauge-invariant kinetic range, since each link is used in at most one loop and a spin-j character contributes that spin throughout the loop. Multiplication by the invertible magnetic M preserves rank. At L=4 and D=16 this is at least 17⁴⁸, approximately 10⁵⁹. This rules out a direct dense diagonalization, not efficient tensor compression or a different source-specific comparison.

[Arithmetic and order fixtures](2026-12-01-wilson-character-ratio-budget-fixtures.mjs) and separate internal review checked the path comparison, Loewner distinction and gauge-invariant rank. **Decision:** truncation precision is not the obstruction here; evaluating the massive retained transfer without a dense representation remains unsolved. Do not recommend an explicit character matrix or report a numeric boundary weight. Seek a source-specific compressed contraction or independent low-rank structure with certified discarded contribution.
